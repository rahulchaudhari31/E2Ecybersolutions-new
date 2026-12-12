import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const source = path.join(root, "chatbot", "web");
const target = path.join(root, "public", "chatbot", "web");

if (!fs.existsSync(source)) {
  console.warn("[chatbot] chatbot/web not found; skipping asset sync.");
  process.exit(0);
}

fs.mkdirSync(target, { recursive: true });

for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  fs.copyFileSync(
    path.join(source, entry.name),
    path.join(target, entry.name)
  );
}

console.log("[chatbot] synced chatbot/web to public/chatbot/web");
