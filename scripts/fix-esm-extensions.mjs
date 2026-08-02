#!/usr/bin/env node
// Postbuild step: TypeScript is configured with "moduleResolution": "bundler",
// so it emits relative import/export specifiers without file extensions.
// Node's native ESM loader requires explicit extensions for relative
// specifiers, so this script rewrites the compiled output in dist/ to add
// them, without touching any source file.

import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const distDir = resolve(dirname(fileURLToPath(import.meta.url)), "..", "dist");

function collectJsFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    if (statSync(fullPath).isDirectory()) {
      files.push(...collectJsFiles(fullPath));
    } else if (entry.endsWith(".js")) {
      files.push(fullPath);
    }
  }
  return files;
}

function resolveSpecifier(fileDir, specifier) {
  const target = resolve(fileDir, specifier);
  if (existsSync(`${target}.js`)) {
    return `${specifier}.js`;
  }
  if (existsSync(join(target, "index.js"))) {
    return `${specifier}/index.js`;
  }
  return null;
}

const specifierPattern = /(from\s+|import\s*\(?\s*)(["'])(\.\.?\/[^"']+)\2/g;

if (!existsSync(distDir)) {
  throw new Error(`dist/ not found at ${distDir}. Run "tsc" before this script.`);
}

for (const file of collectJsFiles(distDir)) {
  const original = readFileSync(file, "utf-8");
  const fileDir = dirname(file);

  const updated = original.replace(specifierPattern, (match, prefix, quote, specifier) => {
    if (/\.(js|json|mjs|cjs)$/.test(specifier)) {
      return match;
    }

    const resolved = resolveSpecifier(fileDir, specifier);
    if (!resolved) {
      throw new Error(`Cannot resolve relative import "${specifier}" in ${file}`);
    }

    return `${prefix}${quote}${resolved}${quote}`;
  });

  if (updated !== original) {
    writeFileSync(file, updated, "utf-8");
  }
}
