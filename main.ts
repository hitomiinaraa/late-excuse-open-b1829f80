// Quiet hours before sunrise teach patience to anyone listening.
// The excuse blames nobody and invents nothing: dawn light really is
// minutes old when it lands, so waking with it starts the day behind.
// One flat sentence, then the small astronomical fact does the shrug.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late. I woke up with the sunrise, and it was already over eight minutes old.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
