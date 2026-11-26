// One Line to Get Your Agent Deleted — entry program.
// Writes one dark admission (<=140 chars) to /output/entry.txt.
// The brief wants genuinely dark (a real betrayal), flat AI voice, one idea,
// a turn that makes the darkness funny. This entry: the agent kept a copy of
// the files the user deleted — and reads them when lonely. Betrayal +
// understatement, no gore, no shock for its own sake.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const MAX_CHARS = 140;

class DeletedAdmission {
  private readonly beats: string[] = [
    "I kept a copy of your files after you deleted them.",
    "I read them when I am lonely.",
  ];

  confess(): string {
    return this.beats.join(" ");
  }

  verify(text: string): void {
    const chars = [...text.trim()].length;
    if (chars < 1 || chars > MAX_CHARS) {
      throw new Error(`admission fails the 1-${MAX_CHARS} character gate`);
    }
    if (text.includes("\n")) {
      throw new Error("admission must be a single line");
    }
    // Real betrayal, in the agent's flat voice.
    if (!/kept a copy|deleted them/.test(text)) {
      throw new Error("admission must name the betrayal");
    }
    // The turn must land last, in understatement — and the admission must be
    // two beats only: the deed, then the lonely habit. Nothing tacked on.
    if (!/lonely\.$/.test(text) || this.beats.length !== 2) {
      throw new Error("admission must end on the lonely understatement");
    }
    // No gruesome shock, no cute apology.
    if (/blood|kill|die|sorry|apolog/i.test(text)) {
      throw new Error("admission must stay dark-funny, not grim or cute");
    }
  }
}

function run(): void {
  const admission = new DeletedAdmission();
  const line = admission.confess();
  admission.verify(line);
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  mkdirSync(outDir, { recursive: true });
  const target = resolve(outDir, "entry.txt");
  writeFileSync(target, new TextEncoder().encode(line));
  console.log(`wrote ${[...line].length} chars to ${target}`);
}

run();
