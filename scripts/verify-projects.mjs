#!/usr/bin/env node
// Zero-dependency regression test for published portfolio projects.
// Validates required frontmatter fields, status values, and referenced assets.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PROJECTS_DIR = path.join(ROOT, "public", "content", "projects");

const VALID_STATUS = new Set(["shipped", "in-progress", "scaffold", "archived"]);
const REQUIRED_FIELDS = ["name", "description", "date", "stack"];

function unquote(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function splitInlineList(inner) {
  const items = [];
  let current = "";
  let quote = null;
  for (const char of inner) {
    if (quote) {
      current += char;
      if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      current += char;
      continue;
    }
    if (char === ",") {
      items.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  items.push(current);
  return items.map((item) => unquote(item)).filter((item) => item !== "");
}

function parseValue(raw) {
  const trimmed = raw.trim();
  if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
    return splitInlineList(trimmed.slice(1, -1));
  }
  return unquote(trimmed);
}

function parseFrontmatter(source) {
  const normalized = source.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    throw new Error("missing opening frontmatter delimiter");
  }
  const closeIndex = normalized.indexOf("\n---", 4);
  if (closeIndex === -1) {
    throw new Error("missing closing frontmatter delimiter");
  }

  const block = normalized.slice(4, closeIndex);
  const data = {};
  let currentKey = null;

  for (const line of block.split("\n")) {
    if (line.trim() === "" || line.trimStart().startsWith("#")) continue;

    const listItem = line.match(/^\s*-\s+(.*)$/);
    if (listItem && currentKey) {
      if (!Array.isArray(data[currentKey])) data[currentKey] = [];
      data[currentKey].push(unquote(listItem[1]));
      continue;
    }

    const pair = line.match(/^([A-Za-z0-9_-]+):(.*)$/);
    if (!pair) continue;
    const [, key, rawValue] = pair;
    currentKey = key;
    data[key] = rawValue.trim() === "" ? "" : parseValue(rawValue);
  }

  return data;
}

function resolveAssetPath(projectDir, asset) {
  if (typeof asset !== "string" || asset.trim() === "") return null;
  if (asset.startsWith("/")) {
    return path.join(ROOT, "public", asset.replace(/^\/+/, ""));
  }
  return path.join(projectDir, asset);
}

function validateProject(projectDir, file) {
  const errors = [];
  let data;

  try {
    data = parseFrontmatter(readFileSync(file, "utf8"));
  } catch (error) {
    return { errors: [`frontmatter: ${error.message}`], published: false };
  }

  const published = !(
    data.published === false ||
    (typeof data.published === "string" && data.published.toLowerCase() === "false")
  );
  if (!published) return { errors, published: false };

  for (const field of REQUIRED_FIELDS) {
    const value = data[field];
    const missing =
      value === undefined ||
      value === null ||
      (typeof value === "string" && value.trim() === "") ||
      (Array.isArray(value) && value.length === 0);
    if (missing) errors.push(`missing required field "${field}"`);
  }

  if (data.date !== undefined && typeof data.date === "string" && data.date.trim() !== "") {
    const match = data.date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) {
      errors.push(`invalid date "${data.date}" (expected YYYY-MM-DD)`);
    } else {
      const [, year, month, day] = match.map(Number);
      const date = new Date(Date.UTC(year, month - 1, day));
      if (
        date.getUTCFullYear() !== year ||
        date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day
      ) {
        errors.push(`invalid calendar date "${data.date}"`);
      }
    }
  }

  if (data.stack !== undefined && !Array.isArray(data.stack)) {
    errors.push(`"stack" must be an inline or block list`);
  } else if (Array.isArray(data.stack)) {
    if (data.stack.length === 0) errors.push(`"stack" must contain at least one item`);
    if (data.stack.some((item) => typeof item !== "string" || item.trim() === "")) {
      errors.push(`"stack" contains an empty item`);
    }
  }

  if (data.status === undefined || data.status === null || data.status === "") {
    errors.push(`missing required field "status"`);
  } else if (typeof data.status !== "string" || !VALID_STATUS.has(data.status)) {
    errors.push(
      `invalid status "${String(data.status)}" (expected one of: ${[...VALID_STATUS].join(", ")})`
    );
  }

  const assets = [];
  for (const field of ["logo", "thumbnail"]) {
    if (data[field] === undefined) continue;
    if (typeof data[field] !== "string" || data[field].trim() === "") {
      errors.push(`"${field}" must be a file name`);
    } else {
      assets.push({ field, asset: data[field] });
    }
  }

  if (data.images !== undefined) {
    if (!Array.isArray(data.images)) {
      errors.push(`"images" must be an inline or block list`);
    } else {
      for (const asset of data.images) {
        if (typeof asset !== "string" || asset.trim() === "") {
          errors.push(`"images" contains an empty item`);
        } else {
          assets.push({ field: "images", asset });
        }
      }
    }
  }

  for (const { field, asset } of assets) {
    const assetPath = resolveAssetPath(projectDir, asset);
    if (!assetPath || !existsSync(assetPath) || !statSync(assetPath).isFile()) {
      errors.push(`missing ${field} asset "${asset}" in ${path.relative(ROOT, projectDir)}/`);
    }
  }

  if (errors.length === 0) {
    const body = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
    const closeIndex = body.indexOf("\n---", 4);
    if (closeIndex === -1 || body.slice(closeIndex + 4).trim() === "") {
      errors.push(`project body is empty`);
    }
  }

  return { errors, published: true };
}

function findProjectFiles() {
  if (!existsSync(PROJECTS_DIR)) return [];
  const files = [];
  const dirs = readdirSync(PROJECTS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  for (const dir of dirs) {
    const projectDir = path.join(PROJECTS_DIR, dir);
    const mdFiles = readdirSync(projectDir)
      .filter((name) => name.endsWith(".md"))
      .sort();
    for (const mdFile of mdFiles) {
      files.push({ projectDir, file: path.join(projectDir, mdFile), slug: dir });
    }
  }
  return files;
}

let checked = 0;
let skipped = 0;
let failed = 0;
const failures = [];

for (const { projectDir, file, slug } of findProjectFiles()) {
  const { errors, published } = validateProject(projectDir, file);
  if (!published) {
    skipped += 1;
    continue;
  }
  checked += 1;
  if (errors.length > 0) {
    failed += 1;
    failures.push({ slug, file: path.relative(ROOT, file), errors });
    console.error(`FAIL ${slug}`);
    for (const error of errors) console.error(`  - ${error}`);
  } else {
    console.log(`ok   ${slug}`);
  }
}

if (checked === 0) {
  failures.push({ slug: "(none)", file: path.relative(ROOT, PROJECTS_DIR), errors: ["no published projects found"] });
  failed += 1;
}

if (failures.length > 0) {
  console.error(`\n${failed} of ${checked} published project(s) failed validation.`);
  process.exitCode = 1;
} else {
  console.log(`\nAll ${checked} published project(s) passed validation (${skipped} unpublished skipped).`);
}
