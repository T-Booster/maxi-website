import "server-only";
import { createDecipheriv } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * The paid PDF. funfit.ai's repository is PUBLIC on GitHub, so the plan is committed only in
 * encrypted form and decrypted here, after a verified purchase, with a key that lives only in
 * Vercel (GELDI_PDF_KEY: base64 of 32 random bytes). Without the key the file is useless.
 *
 * File format: 12-byte IV | 16-byte AES-GCM auth tag | ciphertext (AES-256-GCM).
 * Make it with `node scripts/geldi-encrypt-pdf.mjs path/to/plan.pdf`. next.config.ts ships it
 * with the download function only.
 */
export const PLAN_FILE = path.join(process.cwd(), "private", "geldi", "plan.pdf.enc");

let cached: Buffer | null = null;

/** The decrypted PDF, or null while the file or the key is missing. Throws on a wrong key or a damaged file. */
export async function readPlanPdf(): Promise<Buffer | null> {
  if (cached) return cached;
  const key = Buffer.from(process.env.GELDI_PDF_KEY?.trim() ?? "", "base64");
  if (key.length !== 32) return null;

  let blob: Buffer;
  try {
    blob = await readFile(PLAN_FILE);
  } catch {
    return null;
  }

  const decipher = createDecipheriv("aes-256-gcm", key, blob.subarray(0, 12));
  decipher.setAuthTag(blob.subarray(12, 28));
  cached = Buffer.concat([decipher.update(blob.subarray(28)), decipher.final()]);
  return cached;
}
