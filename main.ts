import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At midnight, the fridge pushed Marcus's cheesecake back an inch: 'First, tell Lena the dog she blamed for three years never touched her lasagna.'";

function checked(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0 || trimmed.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${trimmed.length}`);
  }
  return trimmed;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", checked(line), "utf8");
