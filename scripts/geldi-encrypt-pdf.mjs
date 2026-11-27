#!/usr/bin/env node
// Encrypts Geldi's paid PDF for the public funfit.ai repository (see src/geldi/lib/plan-file.ts).
//
//   node scripts/geldi-encrypt-pdf.mjs path/to/plan.pdf
//
// Uses GELDI_PDF_KEY from .env.local (base64, 32 bytes). If there is none yet, it creates one and
// appends it to .env.local (gitignored). The key is never printed: copy it from .env.local into
// Vercel → funfit.ai project → Environment Variables (Production and Preview) yourself.
// Writes private/geldi/plan.pdf.enc. Commit that file; never commit the plain PDF.
import { createCipheriv, randomBytes } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, appendFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const input = process.argv[2];
if (!input || !existsSync(input)) {
  console.error("Usage: node scripts/geldi-encrypt-pdf.mjs path/to/plan.pdf");
  process.exit(1);
}
const pdf = readFileSync(input);
if (pdf.subarray(0, 5).toString() !== "%PDF-") {
  console.error("That file is not a PDF.");
  process.exit(1);
}

const envFile = path.resolve(".env.local");
const env = existsSync(envFile) ? readFileSync(envFile, "utf8") : "";
let keyB64 = env.match(/^GELDI_PDF_KEY=(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, "");
if (!keyB64) {
  keyB64 = randomBytes(32).toString("base64");
  appendFileSync(envFile, `${env && !env.endsWith("\n") ? "\n" : ""}GELDI_PDF_KEY=${keyB64}\n`);
  console.log("Created a new GELDI_PDF_KEY in .env.local (not shown). Add the same value in Vercel.");
}
const key = Buffer.from(keyB64, "base64");
if (key.length !== 32) {
  console.error("GELDI_PDF_KEY in .env.local is not 32 bytes of base64.");
  process.exit(1);
}

const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const data = Buffer.concat([cipher.update(pdf), cipher.final()]);
const out = path.resolve("private/geldi/plan.pdf.enc");
mkdirSync(path.dirname(out), { recursive: true });
writeFileSync(out, Buffer.concat([iv, cipher.getAuthTag(), data]));
console.log(`Wrote ${path.relative(process.cwd(), out)} (${(pdf.length / 1e6).toFixed(2)} MB PDF, encrypted).`);
