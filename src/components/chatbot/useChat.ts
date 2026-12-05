"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CHATBOT_API_URL, MAX_MESSAGE_CHARS, REQUEST_TIMEOUT_MS, STORAGE_KEY } from "./config";

export interface ChatSource {
  n: number;
  title: string;
  url: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
  /** true for local error notices; these are never sent back to the API as history */
  error?: boolean;
}

const newId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

function loadSession(): ChatMessage[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as ChatMessage[]) : [];
    return Array.isArray(parsed) ? parsed.slice(-40) : [];
  } catch {
    return [];
  }
}

/** Conversation state for the current browser tab session (kept in sessionStorage). */
export function useChat() {
  // The panel is client-only (loaded with ssr:false), so sessionStorage is available on first render.
  const [messages, setMessages] = useState<ChatMessage[]>(loadSession);
  const [loading, setLoading] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch {
      /* storage full or disabled: history just won't persist */
    }
  }, [messages]);

  const send = useCallback(
    async (text: string) => {
      const message = text.trim().slice(0, MAX_MESSAGE_CHARS);
      if (!message || loading) return;

      const history = messages
        .filter((m) => !m.error)
        .slice(-10)
        .map(({ role, content }) => ({ role, content }));
      setMessages((prev) => [...prev, { id: newId(), role: "user", content: message }]);
      setLoading(true);

      const controller = new AbortController();
      abortRef.current = controller;
      const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

      try {
        const res = await fetch(`${CHATBOT_API_URL}/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message, history }),
          signal: controller.signal,
        });
        const data = (await res.json().catch(() => ({}))) as { answer?: string; sources?: ChatSource[]; error?: string };
        if (!res.ok || !data.answer) throw new Error(data.error || "The assistant could not answer right now. Please try again.");
        setMessages((prev) => [...prev, { id: newId(), role: "assistant", content: data.answer!, sources: data.sources ?? [] }]);
      } catch (e) {
        const msg =
          e instanceof DOMException && e.name === "AbortError"
            ? "The assistant took too long to respond. Please try again."
            : e instanceof Error && e.message !== "Failed to fetch"
              ? e.message
              : "Couldn't reach the assistant. Please check your connection and try again.";
        setMessages((prev) => [...prev, { id: newId(), role: "assistant", content: msg, error: true }]);
      } finally {
        clearTimeout(timer);
        setLoading(false);
      }
    },
    [loading, messages],
  );

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setMessages([]);
    setLoading(false);
  }, []);

  return { messages, loading, send, reset };
}
