import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..", "..", "..");

export async function loadSpec(relativePath) {
  const fullPath = path.join(rootDir, "specs", relativePath);
  const raw = await fs.readFile(fullPath, "utf8");
  return JSON.parse(raw);
}

export async function loadHiringSpec(specId = "frontend-developer") {
  return loadSpec(`hiring/${specId}.json`);
}

export async function loadWorkflowSpec(specId = "default-hiring-workflow") {
  return loadSpec(`workflow/${specId}.json`);
}
