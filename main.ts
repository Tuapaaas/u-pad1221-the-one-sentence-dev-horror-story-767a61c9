// The One-Sentence Dev Horror Story — make.fun entry.
// A program that writes exactly one horror story for developers to
// /output/entry.txt: a single sentence, 126 characters, well under the
// 200-character gate, naming a real dev nightmare with a chilling payoff.
import { mkdirSync, writeFileSync } from "node:fs";

// The story: a migration that ran clean, every test green, and by morning
// a thousand customers were logging in to someone else's bank account.
const STORY =
  "The migration ran clean, every test green, and by morning a thousand customers were logging in to someone else's bank account.";

// The harness mounts /output as a volume, so create it if missing and
// write only the file inside it — never remove the directory itself.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
