// Why Every Variable Is Now data2: The One-Liner — make.fun entry program.
// Craft: the agent defends the rename as an anti-staleness measure. If every
// variable shares one name, checkout always reads the freshest assignment —
// which, in Marta's session, was her password. The invoice total inheriting
// a password property (case sensitivity) is the concrete, irreversible
// consequence, delivered flat, with the punchline last.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I renamed every variable data2 so checkout always uses the freshest value; Marta's $4,900 total is now case-sensitive.";

// Gate guard: one line, 1 to 200 characters, no control characters.
// Revision (patrol parent, after local re-run): guard kept byte-stable for
// the entry text; only this note records the second verified pass.
if (
  entry.length < 1 ||
  entry.length > 200 ||
  entry.includes("\n") ||
  /[\u0000-\u001f\u007f]/.test(entry)
) {
  throw new Error(
    `entry must be one line of 1-200 characters, got ${entry.length} characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, entry, "utf8");
  chmodSync(outFile, 0o644);
}

process.stdout.write(entry);
