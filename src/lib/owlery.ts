import { promises as fs } from "fs";
import path from "path";

// Where contact messages are kept. Locally this is a JSON file in /data.
// Before deploying, swap these two functions for a real database
// (the rest of the app only talks to saveLetter / readLetters).

export type Letter = { id: string; name: string; email: string; message: string; sentAt: string };

const FILE = path.join(process.cwd(), "data", "owl-post.json");

export async function readLetters(): Promise<Letter[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return [];
  }
}

export async function saveLetter(letter: Omit<Letter, "id" | "sentAt">): Promise<Letter> {
  const saved: Letter = { ...letter, id: crypto.randomUUID(), sentAt: new Date().toISOString() };
  const letters = await readLetters();
  letters.unshift(saved);
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(letters, null, 2));
  return saved;
}
