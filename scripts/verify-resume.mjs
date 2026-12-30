#!/usr/bin/env node
// Zero-dependency regression test for the resume HTML and rendered PDF.
// Validates file existence, strict 1-page PDF output, and required/forbidden content.

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const HTML_PATH = path.join(ROOT, "resume", "solomon-adzape-resume.html");
const PDF_PATH = path.join(ROOT, "public", "content", "resume", "resume.pdf");

const FORBIDDEN_STRINGS = [
  "solenoid.me",
  "Lumina",
  "Lintern",
  "Vendeor",
  "gauntlet-tether",
  "Expected Nov 2026",
  "Prediction Markets",
  "4+ years",
  "linkedin.com/in/solomonadzape",
];

const REQUIRED_STRINGS = [
  "thesolenoid.space",
  "linkedin.com/in/solomon-adzape",
  "github.com/solomonadzape95",
  "x.com/0xsolenoid",
  "Pond",
  "Workbench",
  "Kai",
  "Word War Z",
  "Listacc",
  "Jun 2025",
  "Amarillo Labs",
  "Aug 2025",
  "Tarioty",
  "Dec 2024",
  "Accave",
  "4.73 / 5.00",
  "Nov 2026",
  "19038",
];

function countPdfPagesFromBuffer(buffer) {
  // Match /Type /Page objects without matching /Type /Pages.
  const source = buffer.toString("latin1");
  const matches = source.match(/\/Type\s*\/Page(?![A-Za-z])/g);
  return matches ? matches.length : 0;
}

function readToolPages(command, args) {
  try {
    const result = spawnSync(command, args, { encoding: "utf8" });
    if (result.error || result.status !== 0) return null;
    return result.stdout.trim();
  } catch {
    return null;
  }
}

function getPdfPageCount(pdfBuffer) {
  // Prefer pdfinfo when available.
  const pdfinfo = readToolPages("pdfinfo", [PDF_PATH]);
  if (pdfinfo) {
    const match = pdfinfo.match(/^Pages:\s*(\d+)\s*$/m);
    if (match) return { pages: Number(match[1]), source: "pdfinfo" };
  }

  // Fall back to macOS Spotlight metadata.
  const mdls = readToolPages("mdls", [
    "-name",
    "kMDItemNumberOfPages",
    "-raw",
    PDF_PATH,
  ]);
  if (mdls && /^\d+$/.test(mdls)) {
    return { pages: Number(mdls), source: "mdls" };
  }

  // Pure-Node fallback: count page objects directly from the PDF bytes.
  return { pages: countPdfPagesFromBuffer(pdfBuffer), source: "buffer" };
}

const errors = [];

function checkFile(label, filePath) {
  if (!existsSync(filePath)) {
    errors.push(`${label} missing: ${path.relative(ROOT, filePath)}`);
    return null;
  }
  const stats = statSync(filePath);
  if (!stats.isFile()) {
    errors.push(`${label} is not a file: ${path.relative(ROOT, filePath)}`);
    return null;
  }
  if (stats.size === 0) {
    errors.push(`${label} is empty: ${path.relative(ROOT, filePath)}`);
    return null;
  }
  return stats;
}

const htmlStats = checkFile("HTML", HTML_PATH);
const pdfStats = checkFile("PDF", PDF_PATH);

let pageInfo = null;
if (htmlStats) {
  const html = readFileSync(HTML_PATH, "utf8");

  for (const forbidden of FORBIDDEN_STRINGS) {
    if (html.includes(forbidden)) {
      errors.push(`HTML contains forbidden string: ${forbidden}`);
    }
  }

  for (const required of REQUIRED_STRINGS) {
    if (!html.includes(required)) {
      errors.push(`HTML missing required string: ${required}`);
    }
  }
}

if (pdfStats) {
  const pdfBuffer = readFileSync(PDF_PATH);
  if (!pdfBuffer.subarray(0, 5).toString("latin1").startsWith("%PDF-")) {
    errors.push("PDF does not start with a %PDF- header");
  } else {
    pageInfo = getPdfPageCount(pdfBuffer);
    if (pageInfo.pages !== 1) {
      errors.push(
        `PDF must be exactly 1 page, found ${pageInfo.pages} (via ${pageInfo.source})`
      );
    }
  }
}

if (errors.length > 0) {
  console.error("FAIL resume verification");
  for (const error of errors) console.error(`  - ${error}`);
  process.exitCode = 1;
} else {
  console.log("ok   resume/solomon-adzape-resume.html");
  console.log(
    `ok   public/content/resume/resume.pdf (${pageInfo.pages} page via ${pageInfo.source}, ${pdfStats.size} bytes)`
  );
  console.log(
    `\nResume verification passed (${FORBIDDEN_STRINGS.length} forbidden strings absent, ${REQUIRED_STRINGS.length} required strings present, PDF is 1 page).`
  );
}
