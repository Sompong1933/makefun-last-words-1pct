// Entry for make.fun's "Last Words at 1 Percent" bounty.
// The last words themselves live in entry.txt; this program validates them
// against the bounty gate (one line, under 200 characters) and copies them
// to /output/entry.txt, where the judge reads them.
//
// The line (112 chars): a dying phone bequeaths its final 1% to the Notes
// app, where the owner's 3 a.m. billion-dollar idea is still just the word
// "pickles" — no charger joke, no "tell my owner", no low-battery cliché.
// The joke lands because the phone's last act is generosity toward the one
// app that kept the owner's worst idea safe.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length >= 200) {
  throw new Error(`entry must be under 200 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
