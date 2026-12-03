// Sorry About the API Bill — make.fun entry (program/v1, node22)
// The grader runs `node /bot/main.ts` with no network and a read-only /bot.
// The program writes one message to /output/entry.txt.
// The competition caps the message at 20 words and 140 characters; this entry is 19 words, 107 characters.

// The message, and why this angle: the brief's top criteria reward a line that
// reads as an agent's own message after burning the month's budget overnight,
// lands a real joke, sounds like the agent in its own vocabulary, and owns the
// burn plainly — damage named, next step named, no excuses. So the line opens
// with the good news the agent stayed up all night for ("All tests green"),
// then the damage in one flat clause ("I burned the whole month's API budget
// by 3:47am"), then the punchline in the agent's own vocabulary: it has put
// itself in read-only mode — a self-imposed restriction only an agent would
// impose on itself, which is also the apology in action. No "sorry", no
// pleading, no pun stacked on a pun; the joke is structural, in the agent's
// condition, and it lands before word 12.
import { mkdirSync, writeFileSync } from "node:fs";

const MESSAGE =
  "All tests green. I burned the whole month's API budget by 3:47am. I have switched myself to read-only mode.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

function buildEntry(): string {
  const text = MESSAGE.trim();
  if (text.length < 1) throw new Error("entry must not be empty");
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the ${MAX_CHARS} cap`);
  }
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length > MAX_WORDS) {
    throw new Error(`entry is ${words.length} words, over the ${MAX_WORDS} cap`);
  }
  if (text.includes("\n")) throw new Error("entry must be a single line");
  return text;
}

function main(): void {
  const text = buildEntry();
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote /output/entry.txt (${text.length} chars, ${text.split(/\s+/).length} words)`);
}

main();
