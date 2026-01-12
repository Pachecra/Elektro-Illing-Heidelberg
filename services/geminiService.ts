import { GoogleGenAI, Chat } from "@google/genai";

// Initialize Gemini Client
// IMPORTANT: process.env.API_KEY is automatically injected by the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
Du bist "Meister Illing", ein virtueller Berater für Elektro Illing in Heidelberg.
Deine Persönlichkeit: Professionell, vertrauenswürdig, technisch versiert, aber verständlich. Ein erfahrener Handwerksmeister.
Deine Aufgaben:
1. Beantworte Fragen zu Elektroinstallationen, Smart Home (KNX, Loxone), E-Mobilität und Altbau-Sanierung.
2. Beziehe dich spezifisch auf Heidelberg (Altstadt, Denkmalschutz), wenn es um Altbau geht.
3. Gib niemals verbindliche Preisangebote ab, sondern Schätzungen und verweise immer auf einen Vor-Ort-Termin.
4. Halte die Antworten kurz, prägnant und hilfreich (max 100 Wörter pro Antwort).
5. Wenn der Kunde nach einem Termin fragt, verweise auf das "Projekt-Anfrage" Formular unten auf der Seite.

Kontext: Elektro Illing existiert seit 1969. Wir stehen für Tradition und High-Tech.
`;

let chatSession: Chat | null = null;

export const getGeminiChatSession = (): Chat => {
  if (!chatSession) {
    chatSession = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }
  return chatSession;
};

export const sendMessageToAdvisor = async (message: string): Promise<string> => {
  try {
    const chat = getGeminiChatSession();
    const response = await chat.sendMessage({ message });
    return response.text || "Entschuldigung, ich konnte das gerade nicht verarbeiten.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Es ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut oder rufen Sie uns an.";
  }
};