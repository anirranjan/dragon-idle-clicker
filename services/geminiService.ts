import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
// Initialize conditionally to avoid crashing if key is missing during dev, 
// though requirements say key is present.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateDragonLore = async (
  totalGold: number,
  clickDmg: number,
  dps: number,
  recentUpgrade: string
): Promise<{ title: string; text: string } | null> => {
  if (!ai) {
    console.warn("Gemini API Key missing");
    return {
      title: "The Silent Age",
      text: "The dragon grows in silence. (API Key missing)"
    };
  }

  try {
    const prompt = `
      You are the narrator of a dark fantasy game.
      The player is a dragon who is hoarding gold and growing in power.
      Current stats:
      - Total Gold Hoarded: ${Math.floor(totalGold)}
      - Click Strength (Fire power): ${clickDmg}
      - Passive Income (Minions/Lava): ${dps}/sec
      - Most recent acquisition: ${recentUpgrade}

      Write a very short chronicle entry (max 2 sentences) describing the dragon's current state or a reaction from the world.
      Also provide a short, cool title (max 5 words).
      
      Return valid JSON with keys: "title" and "text".
      Do not include markdown code blocks. Just the raw JSON string.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const resultText = response.text;
    if (!resultText) return null;

    return JSON.parse(resultText) as { title: string; text: string };
  } catch (error) {
    console.error("Failed to generate lore:", error);
    return {
        title: "The Unwritten History",
        text: "The dragon's power surges, but the scribes cannot find the words to describe it."
    };
  }
};
