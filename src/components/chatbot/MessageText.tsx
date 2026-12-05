"use client";

import { Fragment, type ReactNode } from "react";
import type { ChatSource } from "./useChat";

// Renders model text safely as React nodes (no HTML injection): paragraphs, bullet/numbered lists,
// **bold**, http(s) links, e-mail addresses and [n] citation markers linked to their source page.
const INLINE = /(\*\*[^*]+\*\*|\[\d{1,2}\]|https?:\/\/[^\s)<>\]]+|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi;

function isSafeHttpUrl(s: string) {
  try {
    const u = new URL(s);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

function inline(text: string, sources: ChatSource[], keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(INLINE)) {
    const tok = m[0];
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    const key = `${keyBase}-${i++}`;
    if (tok.startsWith("**")) {
      out.push(<strong key={key}>{tok.slice(2, -2)}</strong>);
    } else if (/^\[\d{1,2}\]$/.test(tok)) {
      const src = sources.find((s) => s.n === Number(tok.slice(1, -1)));
      out.push(
        src && isSafeHttpUrl(src.url) ? (
          <a key={key} href={src.url} target="_blank" rel="noopener noreferrer" title={src.title}
            aria-label={`Source ${tok.slice(1, -1)}: ${src.title}`}
            className="inline-flex items-center justify-center align-super text-[10px] leading-none font-bold min-w-4 h-4 px-1 mx-0.5 rounded-full bg-[#FF5A00]/15 text-[#FF5A00] hover:bg-[#FF5A00] hover:text-white transition-colors"
          >
            {tok.slice(1, -1)}
          </a>
        ) : null,
      );
    } else if (/^https?:/i.test(tok)) {
      const url = tok.replace(/[.,;:!?]+$/, "");
      const trail = tok.slice(url.length);
      out.push(
        isSafeHttpUrl(url) ? (
          <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="underline break-all text-[#FF5A00]">
            {url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
          </a>
        ) : (
          url
        ),
        trail,
      );
    } else {
      out.push(
        <a key={key} href={`mailto:${tok}`} className="underline text-[#FF5A00]">
          {tok}
        </a>,
      );
    }
    last = at + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const LIST_ITEM = /^\s*([-*•]|\d+[.)])\s+/;

/** Groups consecutive lines into paragraph and list runs (models often write "Intro:\n- a\n- b"). */
function runs(lines: string[]): { list: boolean; lines: string[] }[] {
  const out: { list: boolean; lines: string[] }[] = [];
  for (const l of lines) {
    const list = LIST_ITEM.test(l);
    const last = out[out.length - 1];
    if (last && last.list === list) last.lines.push(l);
    else out.push({ list, lines: [l] });
  }
  return out;
}

export default function MessageText({ text, sources = [] }: { text: string; sources?: ChatSource[] }) {
  const lines = text.replace(/\r/g, "").split(/\n{2,}/).flatMap((block, bi) => [...(bi > 0 ? [""] : []), ...block.split("\n").filter((l) => l.trim())]);
  // "" marks a paragraph break between blocks
  const groups: { list: boolean; lines: string[] }[] = [];
  let current: string[] = [];
  const flush = () => {
    if (current.length) groups.push(...runs(current));
    current = [];
  };
  for (const l of lines) {
    if (l === "") flush();
    else current.push(l);
  }
  flush();

  return (
    <>
      {groups.map((g, gi) => {
        if (g.list) {
          const ordered = /^\s*\d/.test(g.lines[0]);
          const Tag = ordered ? "ol" : "ul";
          return (
            <Tag key={gi} className={`${ordered ? "list-decimal" : "list-disc"} pl-5 space-y-1 my-1`}>
              {g.lines.map((l, li) => (
                <li key={li}>{inline(l.replace(LIST_ITEM, ""), sources, `${gi}-${li}`)}</li>
              ))}
            </Tag>
          );
        }
        return (
          <p key={gi} className="my-1 first:mt-0 last:mb-0">
            {g.lines.map((l, li) => (
              <Fragment key={li}>
                {li > 0 && <br />}
                {inline(l, sources, `${gi}-${li}`)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </>
  );
}
