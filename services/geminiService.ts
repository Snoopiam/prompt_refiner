import { GoogleGenAI, Type } from "@google/genai";
import { RefinementMode, RefinedResponse } from "../types";
import { SYSTEM_INSTRUCTION, MODE_CONFIGS } from "../constants";

// Initialize Gemini Client
// Note: In a real environment, ensure process.env.API_KEY is set.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const refinePrompt = async (
  inputPrompt: string,
  mode: RefinementMode
): Promise<RefinedResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const modeInstruction = MODE_CONFIGS[mode];
  const fullSystemInstruction = `${SYSTEM_INSTRUCTION}\n\nCurrent Mode: ${mode}\nMode Guidance: ${modeInstruction}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview", // Using the Thinking Model
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Please refine the following prompt:\n\n${inputPrompt}`
            }
          ]
        }
      ],
      config: {
        systemInstruction: fullSystemInstruction,
        thinkingConfig: {
          thinkingBudget: 32768, // Maximize reasoning for "Deep Reasoning" value
        },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            refined_prompt: {
              type: Type.STRING,
              description: "The fully optimized, ready-to-use prompt."
            },
            reasoning_summary: {
              type: Type.STRING,
              description: "A concise explanation of why changes were made, written for the user to learn."
            },
            key_improvements: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A list of 3-5 specific improvements (e.g., 'Added JSON schema constraint')."
            }
          },
          required: ["refined_prompt", "reasoning_summary", "key_improvements"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response generated from the model.");
    }

    // Parse the JSON response
    const data = JSON.parse(text) as RefinedResponse;
    return data;

  } catch (error) {
    console.error("Error refining prompt:", error);
    throw error;
  }
};