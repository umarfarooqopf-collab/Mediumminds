// Chatbot settings. The API URL is public (it is the Cloudflare Worker endpoint, not a secret);
// all AI keys/bindings live only inside the Worker. If the URL is not set, the widget is not shown.
export const CHATBOT_API_URL = (process.env.NEXT_PUBLIC_CHATBOT_API_URL || "https://mediumminds-chatbot.mediumminds.workers.dev").replace(/\/+$/, "");

export const CHATBOT_BRAND = {
  orange: "#FF5A00",
  orangeHover: "#E65100",
  black: "#0A0A0A",
};

export const MAX_MESSAGE_CHARS = 600;
export const STORAGE_KEY = "mm-chatbot-session-v1";
export const REQUEST_TIMEOUT_MS = 30_000;

export const WELCOME_MESSAGE =
  "Hi! 👋 I'm the MediumMinds assistant. Ask me about our services, divisions, projects, team or careers. I answer using the information published on our website and link to the pages I used. You can write in any language.";

/** Starter prompts shown before the first question. They are only questions; answers come from the indexed site. */
export const SUGGESTED_QUESTIONS = [
  "What services does MediumMinds offer?",
  "Which projects has MediumMinds worked on?",
  "What are the MediumMinds divisions?",
  "How can I contact MediumMinds?",
];
