
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, "..", "data");
const dataFile = path.join(dataDir, "feedback.json");

const run = async () => {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(dataFile, "[]", "utf8");
  console.log("Daten zurückgesetzt: data/feedback.json -> []");
};

run();
