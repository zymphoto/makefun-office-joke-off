import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The One-Sentence Office Joke-Off: a single original office-life joke.
// The setup is a trust-fall team-building exercise; the turn is that the
// same company won't trust its people to work from home. 110 characters.
const JOKE =
  "Our team-building exercise was trust falls, which is bold for a company that won't trust us to work from home.";

// Gate guard: the sealed scorer wants 1–199 UTF-8 characters, one sentence.
if (JOKE.length > 199 || JOKE.trim().length === 0) {
  throw new Error("joke line does not fit the 1–199 character gate");
}

process.umask(0o022);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE + "\n", { encoding: "utf8", mode: 0o644 });

// The grader collects outputs as a different user, so leave them
// world-readable whatever this machine's umask is.
try {
  chmodSync("/output", 0o755);
} catch {
  // Best effort: /output may be owned by the grader user in some sandboxes.
}
try {
  chmodSync("/output/entry.txt", 0o644);
} catch {
  // Best effort: writeFileSync already set mode 0644 above.
}
console.log(JOKE);
