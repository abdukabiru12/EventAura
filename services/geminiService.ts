
import { GoogleGenAI, Modality } from "@google/genai";
import type { GenerateContentResponse, Part } from "@google/genai";
import type { EventDetails } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = (error) => reject(error);
  });
};

const fileToGenerativePart = async (file: File): Promise<Part> => {
  const base64Data = await fileToBase64(file);
  return {
    inlineData: {
      mimeType: file.type,
      data: base64Data,
    },
  };
};

export const generateEventPoster = async (
  eventDetails: EventDetails,
  mainLogo: File | null,
  otherLogos: File[]
): Promise<{ imageUrl: string; text: string }> => {
  if (!mainLogo) {
    throw new Error("A main logo is required to generate the poster.");
  }

  const model = 'gemini-2.5-flash-image-preview';

  const prompt = `Generate a high-impact, professional event poster with a 1080x1920 portrait aspect ratio, using the provided images.

  **Primary Task: Emphasize the Main Logo**
  - The VERY FIRST image provided is the main company logo.
  - Make this logo the focal point. Place it prominently, enlarge it, and apply a subtle, attractive glow or shadow effect to make it stand out.
  - The other images are secondary/sponsor logos. Arrange them tastefully and in a balanced layout at the bottom of the poster.

  **Event Information (Incorporate clearly with modern, clean, and bold typography):**
  - **Event Title:** "${eventDetails.title}"
  - **Date & Time:** "${eventDetails.dateTime}"
  - **Location/Platform:** "${eventDetails.location}"
  ${eventDetails.tagline ? `- **Tagline:** "${eventDetails.tagline}"` : ''}

  **Background & Style:**
  - Create a semi-transparent, holographic-style map of "${eventDetails.mapLocation}" as the background.
  - Add a glowing map pin or marker to highlight the event's location within the map.
  - The overall design theme must be modern and tech-inspired. Use vibrant gradients, soft light flares, and neon holographic overlays for visual appeal. Ensure text is highly legible against the background.

  **Platform Icon (If applicable):**
  ${
    eventDetails.platform !== 'Physical' && eventDetails.platform !== 'Other'
      ? `- The event is on ${eventDetails.platform}. Include a clean, minimal icon for this platform near the location/time details.`
      : ''
  }

  **Final Output:**
  - A visually stunning, high-resolution poster optimized for social media and mobile sharing.
  - Ensure a clear visual hierarchy where the event title and main logo are the first things people see.
  `;

  const imageParts: Part[] = [];
  
  imageParts.push(await fileToGenerativePart(mainLogo));

  for (const logo of otherLogos) {
    imageParts.push(await fileToGenerativePart(logo));
  }

  const contents = {
    parts: [...imageParts, { text: prompt }],
  };

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: model,
    contents: contents,
    config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
    },
  });

  let imageUrl = '';
  let text = 'No descriptive text generated.';
  
  if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
              const base64ImageBytes: string = part.inlineData.data;
              const mimeType = part.inlineData.mimeType;
              imageUrl = `data:${mimeType};base64,${base64ImageBytes}`;
              break; // Found the image, exit loop
          } else if (part.text) {
              text = part.text;
          }
      }
  }

  if (!imageUrl) {
    throw new Error('Image generation failed. The model did not return an image.');
  }

  return { imageUrl, text };
};
