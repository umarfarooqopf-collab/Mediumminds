"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import MessageText from "./MessageText";
import { useChat } from "./useChat";
import { MAX_MESSAGE_CHARS, SUGGESTED_QUESTIONS, WELCOME_MESSAGE } from "./config";

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 mm-chat-in" aria-live="polite" aria-label="Assistant is typing">
      <Avatar />
      <div className="rounded-2xl rounded-bl-md bg-gray-100 dark:bg-[#1f1f22] px-4 py-3 flex gap-1.5">
        {[0, 150, 300].map((d) => (
          <span key={d} className="w-2 h-2 rounded-full bg-[#FF5A00] animate-bounce" style={{ animationDelay: `${d}ms` }} />
        ))}
      </div>
    </div>
  );
}

function Avatar() {
  return (
    <div className="w-7 h-7 shrink-0 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center text-xs ring-2 ring-[#FF5A00]/40" aria-hidden="true">
      <i className="fas fa-robot" />
    </div>
  );
}

export default function ChatPanel({ onClose }: { onClose: () => void }) {
  const { messages, loading, send, reset } = useChat();
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // keep the newest message in view
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  // auto-grow the textarea up to ~4 lines
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  }, [input]);

  const submit = (text: string) => {
    if (!text.trim() || loading) return;
    void send(text);
    setInput("");
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    submit(input);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit(input);
    }
  };

  const showSuggestions = !messages.some((m) => m.role === "user");
  const remaining = MAX_MESSAGE_CHARS - input.length;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="MediumMinds assistant chat"
      className="mm-chat-panel fixed z-[60] flex flex-col overflow-hidden bg-white dark:bg-[#111113] text-gray-900 dark:text-gray-100 shadow-[0_20px_60px_rgba(0,0,0,0.25)] border border-black/5 dark:border-white/10
                 inset-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-[390px] sm:h-[min(620px,calc(100dvh-8rem))] sm:rounded-2xl"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-[#0A0A0A] text-white border-b-2 border-[#FF5A00]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logos/darklogo.png" alt="MediumMinds" className="h-8 w-auto object-contain" />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm leading-tight">MediumMinds Assistant</p>
          <p className="text-[11px] text-white/60 leading-tight flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" /> Answers from mediumminds.com
          </p>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={reset}
            className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
            aria-label="Start a new conversation"
            title="New conversation"
          >
            <i className="fas fa-rotate-right text-sm" />
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors"
          aria-label="Close chat"
        >
          <i className="fas fa-xmark text-lg" />
        </button>
      </div>

      {/* Messages */}
      <div ref={listRef} className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 space-y-4" aria-live="polite">
        <div className="flex items-end gap-2">
          <Avatar />
          <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-gray-100 dark:bg-[#1f1f22] px-4 py-2.5 text-sm leading-relaxed">{WELCOME_MESSAGE}</div>
        </div>

        {showSuggestions && (
          <div className="pl-9 flex flex-wrap gap-2">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => submit(q)}
                disabled={loading}
                className="text-left text-xs font-medium px-3 py-1.5 rounded-full border border-[#FF5A00]/40 text-[#FF5A00] hover:bg-[#FF5A00] hover:text-white transition-colors disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {messages.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="flex justify-end mm-chat-in">
              <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#FF5A00] text-white px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words">
                {m.content}
              </div>
            </div>
          ) : (
            <div key={m.id} className="flex items-end gap-2 mm-chat-in">
              <Avatar />
              <div className="max-w-[85%] min-w-0">
                <div
                  className={`rounded-2xl rounded-bl-md px-4 py-2.5 text-sm leading-relaxed break-words ${
                    m.error ? "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300 border border-red-200 dark:border-red-900" : "bg-gray-100 dark:bg-[#1f1f22]"
                  }`}
                >
                  <MessageText text={m.content} sources={m.sources} />
                </div>
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {m.sources.map((s) => (
                      <a
                        key={s.n}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 max-w-full text-[11px] px-2 py-1 rounded-md border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 hover:border-[#FF5A00] hover:text-[#FF5A00] transition-colors"
                        title={s.url}
                      >
                        <span className="font-bold text-[#FF5A00]">{s.n}</span>
                        <span className="truncate">{s.title}</span>
                        <i className="fas fa-arrow-up-right-from-square text-[9px] opacity-70" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ),
        )}

        {loading && <TypingIndicator />}
      </div>

      {/* Composer */}
      <form onSubmit={onSubmit} className="border-t border-gray-200 dark:border-white/10 p-3 bg-white dark:bg-[#111113]">
        <div className="flex items-end gap-2 rounded-2xl border border-gray-300 dark:border-white/15 focus-within:border-[#FF5A00] focus-within:ring-2 focus-within:ring-[#FF5A00]/20 px-3 py-2 transition-shadow">
          <label htmlFor="mm-chat-input" className="sr-only">
            Ask a question about MediumMinds
          </label>
          <textarea
            id="mm-chat-input"
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, MAX_MESSAGE_CHARS))}
            onKeyDown={onKeyDown}
            rows={1}
            maxLength={MAX_MESSAGE_CHARS}
            placeholder="Ask about our services, projects…"
            className="flex-1 resize-none bg-transparent text-sm leading-6 outline-none placeholder:text-gray-400 max-h-28"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="w-9 h-9 shrink-0 rounded-full bg-[#FF5A00] hover:bg-[#E65100] text-white flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
            aria-label="Send message"
          >
            <i className="fas fa-paper-plane text-sm" />
          </button>
        </div>
        <div className="flex justify-between mt-1.5 px-1 text-[10px] text-gray-400">
          <span>AI answers are based on our website and may contain mistakes.</span>
          {remaining < 100 && <span className={remaining < 20 ? "text-red-500" : ""}>{remaining}</span>}
        </div>
      </form>
    </div>
  );
}
