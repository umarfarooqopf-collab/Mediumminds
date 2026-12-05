// Thin wrappers around Workers AI that tolerate the response shapes different models use.
import type { Env } from "./env.ts";
import { cleanModelOutput } from "./text.ts";

type AnyObj = Record<string, unknown>;

/** Embeds texts with the configured model; returns one vector per input, in order. */
export async function embed(env: Env, texts: string[]): Promise<number[][]> {
  const out: number[][] = [];
  // keep requests modest in size
  for (let i = 0; i < texts.length; i += 50) {
    const batch = texts.slice(i, i + 50);
    const isGemma = env.EMBED_MODEL.includes("embeddinggemma");
    const res = (await env.AI.run(env.EMBED_MODEL as keyof AiModels, (isGemma ? { input: batch } : { text: batch }) as never)) as unknown as AnyObj;
    const data = res.data as unknown[];
    if (!Array.isArray(data) || data.length !== batch.length) throw new Error("Unexpected embedding response");
    for (const d of data) {
      // OpenAI style {embedding:[...]} or bge style [...]
      const v = Array.isArray(d) ? d : (d as AnyObj).embedding;
      if (!Array.isArray(v)) throw new Error("Unexpected embedding item");
      out.push(v as number[]);
    }
  }
  return out;
}

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

/** Runs the chat model and returns the final answer text (reasoning stripped). */
export async function generate(env: Env, messages: ChatMessage[], maxTokens = 450): Promise<string> {
  const res = (await env.AI.run(env.CHAT_MODEL as keyof AiModels, {
    messages,
    max_completion_tokens: maxTokens,
    max_tokens: maxTokens,
    temperature: 0.2,
    // Gemma 4 / Qwen-style chat templates: skip "thinking" to save tokens and latency
    chat_template_kwargs: { enable_thinking: false },
  } as never)) as unknown as AnyObj;

  let text = "";
  const choices = res.choices as AnyObj[] | undefined;
  if (Array.isArray(choices) && choices.length) {
    const msg = choices[0].message as AnyObj | undefined;
    text = String(msg?.content ?? choices[0].text ?? "");
  } else if (typeof res.response === "string") {
    text = res.response;
  }
  text = cleanModelOutput(text);
  if (!text) throw new Error("Empty model response");
  return text;
}
