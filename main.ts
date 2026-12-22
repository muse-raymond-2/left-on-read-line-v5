import { mkdirSync, writeFileSync } from "node:fs";
const sentence = "After three days on read, she finally replied to my 'are you okay?' with a photo of my lost dog asleep on her porch, captioned: 'He found me first.'";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
