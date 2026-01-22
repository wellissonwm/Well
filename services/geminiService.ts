
import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini client using the API key from environment variables.
const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateAngleImage = async (
  base64Image: string,
  mimeType: string,
  angleLabel: string,
  angleDegrees: number,
  customPrompt: string
): Promise<string> => {
  const ai = getAIClient();
  
  // Define technical instructions for the model to ensure consistent orthographic views.
  const systemInstruction = `
    You are an expert 3D character and product designer. 
    Your task is to take the provided image and generate an ORTHOGONAL view from exactly ${angleDegrees} degrees (${angleLabel}).
    
    STRICT RULES:
    1. MAINTAIN 100% CONSISTENCY: Keep the same colors, textures, materials, and proportions of the object/character shown in the original image.
    2. ANGLE ACCURACY: The new image must be strictly a ${angleLabel} view.
    3. CLEAN BACKGROUND: Use a neutral, plain background similar to the original or a clean studio gray/white.
    4. NO ALTERATIONS: Unless specifically requested by the user, do not change any features of the subject.
    5. IMAGE ONLY: Return only the generated image.
  `;

  const prompt = customPrompt 
    ? `Generate the ${angleLabel} (${angleDegrees}°) view of this object. User instruction: ${customPrompt}`
    : `Generate a high-quality, professional ${angleLabel} (${angleDegrees}°) view of the object in the image. Ensure consistent textures and proportions.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        systemInstruction: systemInstruction,
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    // Iterate through candidates and parts to find the generated image data.
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }

    throw new Error('No image was returned from the API');
  } catch (error: any) {
    console.error("Gemini Error:", error);
    throw error;
  }
};
