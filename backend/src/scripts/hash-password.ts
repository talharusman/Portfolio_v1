/**
 * Prints a bcrypt hash for ADMIN_PASSWORD_HASH.
 *   npm run hash-password -- "your password"
 * (or run without an argument to be prompted; input is not echoed).
 */
import bcrypt from "bcryptjs";
import { createInterface } from "node:readline/promises";

async function readHidden(prompt: string) {
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  const output = rl as unknown as { _writeToOutput: (s: string) => void };
  output._writeToOutput = (s: string) => {
    if (s.includes(prompt)) process.stdout.write(prompt);
  };
  const answer = await rl.question(prompt);
  rl.close();
  process.stdout.write("\n");
  return answer;
}

const password = process.argv[2] ?? (await readHidden("Admin password: "));
if (password.length < 12) {
  console.error("Use at least 12 characters.");
  process.exit(1);
}
console.log(`ADMIN_PASSWORD_HASH='${await bcrypt.hash(password, 12)}'`);
