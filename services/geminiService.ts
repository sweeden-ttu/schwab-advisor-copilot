import { GoogleGenAI } from "@google/genai";
import { Client, ChatMessage } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper to sanitize text
const cleanText = (text: string) => text.replace(/\*/g, '').trim();

export const generateClientInsights = async (client: Client): Promise<string> => {
  if (!apiKey) return "API Key missing. Please configure process.env.API_KEY.";

  try {
    const portfolioSummary = JSON.stringify(client.portfolio.holdings.map(h => ({
      symbol: h.symbol,
      allocation: h.allocation,
      sector: h.sector
    })));

    const prompt = `
      You are an expert financial advisor assistant (Schwab Copilot).
      Analyze the following client portfolio for ${client.name} (${client.persona}).
      Goals: ${client.goals.join(', ')}.
      Portfolio Holdings Summary: ${portfolioSummary}

      Task: Provide 3 strategic talking points for the advisor to discuss with the client.
      Focus on:
      1. Alignment with their goals.
      2. Potential risks based on current general market conditions (assume volatile tech, high interest rates).
      3. A specific opportunity or rebalancing suggestion.

      Format the output as Markdown. Be concise, professional, and actionable.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are a professional senior financial analyst at Charles Schwab.",
        temperature: 0.7,
      }
    });

    return response.text || "Unable to generate insights at this time.";
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Error generating insights. Please try again later.";
  }
};

export const generateMeetingBriefing = async (client: Client): Promise<string> => {
  if (!apiKey) return "API Key missing.";

  try {
    const portfolioData = JSON.stringify(client.portfolio);
    const prompt = `
      Generate a comprehensive pre-meeting briefing document for client: ${client.name}.
      Client Persona: ${client.persona}.
      Goals: ${client.goals.join(', ')}.
      Total Value: $${client.portfolio.totalValue.toLocaleString()}.
      
      Portfolio Data: ${portfolioData}

      The briefing should have the following sections:
      1. **Executive Summary**: High-level view of account performance.
      2. **Goal Progress**: Are they on track?
      3. **Market Context**: How recent major market themes (Inflation, AI boom, Bond Yields) affect their specific holdings.
      4. **Action Plan**: Recommended steps for the meeting.

      Use professional formatting with Markdown headers and bullet points.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.5,
      }
    });

    return response.text || "Unable to generate briefing.";
  } catch (error) {
    console.error("Gemini Briefing Error:", error);
    return "Error generating briefing.";
  }
};

export const chatWithMarketData = async (history: ChatMessage[], newMessage: string): Promise<ChatMessage> => {
  if (!apiKey) {
    return {
      id: Date.now().toString(),
      role: 'model',
      text: "API Key is missing. Please check your configuration.",
      timestamp: new Date()
    };
  }

  try {
    // Construct a simple history string or use chat session. For simplicity in this demo function, we use generateContent with tools.
    // In a full app, we would maintain a Chat session object.
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: newMessage,
      config: {
        tools: [{ googleSearch: {} }], // Enable Grounding
        systemInstruction: "You are a financial market research assistant. Provide up-to-date market information, analyst consensus, and economic data using Google Search. Be precise and cite sources if available.",
      }
    });

    const text = response.text || "I couldn't find an answer to that.";
    
    // Extract grounding metadata if available to show sources
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const sources: Array<{title: string, url: string}> = [];
    
    if (groundingChunks) {
      groundingChunks.forEach((chunk: any) => {
        if (chunk.web) {
          sources.push({
            title: chunk.web.title || "Source",
            url: chunk.web.uri || "#"
          });
        }
      });
    }

    // De-duplicate sources
    const uniqueSources = sources.filter((v,i,a)=>a.findIndex(v2=>(v2.url===v.url))===i).slice(0, 3);

    return {
      id: Date.now().toString(),
      role: 'model',
      text: text,
      timestamp: new Date(),
      sources: uniqueSources
    };

  } catch (error) {
    console.error("Market Research Error:", error);
    return {
      id: Date.now().toString(),
      role: 'model',
      text: "I encountered an error accessing market data. Please try again.",
      timestamp: new Date()
    };
  }
};
