
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, "data");
const dataFile = path.join(dataDir, "feedback.json");

async function ensureFile() {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(dataFile);
  } catch {
    await fs.writeFile(dataFile, "[]", "utf8");
  }
}

export async function getAllFeedback() {
  await ensureFile();
  const txt = await fs.readFile(dataFile, "utf8");
  return JSON.parse(txt);
}

export async function addFeedback(entry) {
  await ensureFile();
  const all = await getAllFeedback();
  const newItem = {
    id: Date.now(),
    ...entry,
    created_at: new Date().toISOString()
  };
  all.push(newItem);
  await fs.writeFile(dataFile, JSON.stringify(all, null, 2), "utf8");
  return newItem;
}
