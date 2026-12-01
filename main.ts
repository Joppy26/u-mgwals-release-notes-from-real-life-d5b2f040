import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "v2.4.1: Fixed chair silently converting to wardrobe. It now holds one jacket, zero people, and has been promoted to shelf. [BUG-1187]";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
