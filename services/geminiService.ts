import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Book, UserPreferences, LibraryLocation } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });

const bookResponseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    books: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          author: { type: Type.STRING },
          summary: { type: Type.STRING, description: "A captivating summary of the book, written in a mystical tone." },
          matchReason: { type: Type.STRING, description: "Why the Sorting Hat chose this book for the user based on their personality." },
          difficultyRating: { type: Type.NUMBER, description: "Difficulty from 1 to 10" },
        },
        required: ["title", "author", "summary", "matchReason", "difficultyRating"],
      },
    },
  },
  required: ["books"],
};

export const getBookRecommendations = async (prefs: UserPreferences): Promise<Book[]> => {
  const model = "gemini-2.5-flash";
  
  const prompt = `
    Act as the Sorting Hat from Hogwarts. You are a wise, ancient, and slightly sassy magical artifact.
    
    A student has approached you with the following reading profile:
    - Favorite Books/Authors: ${prefs.favorites}
    - Preferred Genres: ${prefs.genres.join(", ")}
    - Reading Speed: ${prefs.readingSpeed}
    - Current Mood: ${prefs.mood}

    Based on this, suggest exactly 5 books. 
    Analyze their personality based on their inputs.
    
    The 'matchReason' should be written in the voice of the Sorting Hat (e.g., "Ah, I see a brave heart..." or "A cunning mind requires...").
    The 'summary' should be intriguing.
    The 'difficultyRating' is 1 (Very Easy) to 10 (Archaic/Complex).

    Strictly return JSON.
  `;

  try {
    const result = await genAI.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: bookResponseSchema,
        temperature: 0.7,
      },
    });

    if (result.text) {
      const data = JSON.parse(result.text);
      return data.books;
    }
    return [];
  } catch (error) {
    console.error("Sorting Hat malfunction:", error);
    throw new Error("The Sorting Hat is currently resting. Please try again later.");
  }
};

export const findNearbyLibraries = async (lat: number, lng: number): Promise<{text: string, libraries: LibraryLocation[]}> => {
  const model = "gemini-2.5-flash";
  
  const prompt = "Find the best public libraries near this location. Provide a brief, magical description of the atmosphere for the first 3 libraries found.";

  try {
    const result = await genAI.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{googleMaps: {}}],
        toolConfig: {
          retrievalConfig: {
            latLng: {
              latitude: lat,
              longitude: lng
            }
          }
        }
      },
    });

    const libraries: LibraryLocation[] = [];
    
    // Extract grounding chunks for specific library data
    const chunks = result.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks) {
      chunks.forEach(chunk => {
        if (chunk.web?.uri && chunk.web?.title) {
           // Basic web grounding fallback
           libraries.push({
             name: chunk.web.title,
             formattedAddress: "",
           });
        }
      });
    }

    return {
      text: result.text || "The map is cloudy...",
      libraries: libraries // Note: For a richer experience, usually the map tool returns structured data, but we use the text response for the 'magical description' and can parse simple list items if needed, or rely on the text to be displayed.
    };

  } catch (error) {
    console.error("Map spell failed:", error);
    throw new Error("Could not summon the map.");
  }
};