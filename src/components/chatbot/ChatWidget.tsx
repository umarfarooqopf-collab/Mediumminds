"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { CHATBOT_API_URL } from "./config";

// The panel (and its logic) is only downloaded when the visitor first opens the chat.
const loadPanel = () => import("./ChatPanel");
const ChatPanel = dynamic(loadPanel, { ssr: false });

/** Floating bottom-right chat button + panel. Renders nothing if no chatbot API URL is configured. */
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);

  const toggle = useCallback(() => {
    setOpen((o) => !o);
    setEverOpened(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!CHATBOT_API_URL) return null;

  return (
    <>
      {everOpened && <div className={open ? "contents" : "hidden"}>{<ChatPanel onClose={close} />}</div>}
      <button
        type="button"
        onClick={toggle}
        onMouseEnter={() => void loadPanel()}
        onFocus={() => void loadPanel()}
        aria-label={open ? "Close MediumMinds assistant" : "Chat with the MediumMinds assistant"}
        aria-expanded={open}
        className={`mm-chat-fab fixed z-[61] bottom-5 right-5 sm:bottom-6 sm:right-6 w-14 h-14 rounded-full bg-[#FF5A00] hover:bg-[#E65100] text-white
                    shadow-[0_8px_24px_rgba(255,90,0,0.45)] hover:shadow-[0_10px_28px_rgba(255,90,0,0.55)] flex items-center justify-center
                    transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF5A00]/40
                    ${open ? "max-sm:hidden" : ""}`}
      >
        <i className={`fas ${open ? "fa-xmark" : "fa-comment-dots"} text-2xl transition-transform duration-300 ${open ? "rotate-90" : ""}`} />
        {!everOpened && <span className="mm-chat-ping absolute inset-0 rounded-full border-2 border-[#FF5A00]" aria-hidden="true" />}
      </button>
    </>
  );
}
