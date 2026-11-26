// The Dog Reviews the Mailman — one funny one-line review a dog gives the mailman.
// The dog rates the mailman like a disappointed customer: daily teasing through
// the letterbox, smelling of every other dog on the street, never staying for a
// proper sniff — and still, the barking continues. Dog's voice, dog's priorities.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. He teases me through the letterbox every single day, smells of every dog on the street, and never once stays for a proper sniff. Will bark again.";

// Gate: the sealed scorer needs UTF-8 text of 1 to 200 characters, one line,
// not only whitespace. Fail loudly instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error(`entry violates the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
