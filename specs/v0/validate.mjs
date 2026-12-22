#!/usr/bin/env node
/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Apache-2.0
 */
/**
 * Validate themes, blueprints, and demo Vault /_OS/ JSON against specs/v0 schemas.
 */
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from "ajv-formats";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const specsDir = path.join(root, "specs/v0");

const schemaFiles = {
  manifest: "manifest.schema.json",
  blueprint: "vertical-blueprint.schema.json",
  rulePack: "rule-pack.schema.json",
  artifact: "artifact.schema.json",
  changeCard: "change-card.schema.json",
  theme: "theme.schema.json",
  jurisdictionPack: "jurisdiction-pack.schema.json",
  jurisdictionRegistry: "jurisdiction-registry.schema.json",
  routine: "routine.schema.json",
};

async function walk(dir) {
  const out = [];
  let entries = [];
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch (err) {
    if (err && err.code === "ENOENT") return out;
    throw err;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else out.push(full);
  }
  return out;
}

function classify(file) {
  const rel = path.relative(root, file).replaceAll("\\", "/");
  if (!rel.endsWith(".json")) return null;
  if (rel.startsWith("specs/")) return null;

  if (rel.startsWith("themes/") && rel.endsWith("/theme.json")) {
    return { kind: "theme", rel };
  }
  if (rel.startsWith("blueprints/") && rel.endsWith("/blueprint.json")) {
    return { kind: "blueprint", rel };
  }
  if (rel === "blueprints/jurisdictions/registry.json") {
    return { kind: "jurisdictionRegistry", rel };
  }
  if (rel.startsWith("blueprints/jurisdictions/") && rel.endsWith("/pack.json")) {
    return { kind: "jurisdictionPack", rel };
  }
  if (
    (rel.startsWith("blueprints/") || rel.includes("/_OS/")) &&
    (rel.endsWith("/rule-pack.json") || rel.includes("/rules/"))
  ) {
    return { kind: "rulePack", rel };
  }
  if (rel.includes("/_OS/") && rel.endsWith("manifest.json")) {
    return { kind: "manifest", rel };
  }
  if (rel.includes("/ui_versions/") && rel.endsWith("change-card.json")) {
    return { kind: "changeCard", rel };
  }
  if (
    (rel.startsWith("blueprints/") && rel.includes("/artifacts/")) ||
    rel.includes("/_OS/artifacts/")
  ) {
    return { kind: "artifact", rel };
  }
  if (rel.includes("/_OS/routines/") || (rel.startsWith("blueprints/") && rel.includes("/routines/"))) {
    return { kind: "routine", rel };
  }
  return { kind: "unknown", rel };
}

async function loadJson(file) {
  return JSON.parse(await readFile(file, "utf8"));
}

async function main() {
  const ajv = new Ajv2020({ allErrors: true, strict: true });
  addFormats(ajv);

  const validators = {};
  for (const [kind, file] of Object.entries(schemaFiles)) {
    const schema = await loadJson(path.join(specsDir, file));
    validators[kind] = ajv.compile(schema);
  }

  const files = [
    ...(await walk(path.join(root, "themes"))),
    ...(await walk(path.join(root, "blueprints"))),
    ...(await walk(path.join(root, "examples"))),
  ];

  const results = [];
  let failed = 0;

  for (const file of files) {
    const info = classify(file);
    if (!info) continue;
    if (info.kind === "unknown") {
      // Allow snapshot copies of non-schema files only if they are JSON we do not classify.
      const st = await stat(file);
      if (st.isFile() && file.endsWith(".json")) {
        results.push({ rel: info.rel, ok: false, errors: ["unclassified JSON file"] });
        failed += 1;
      }
      continue;
    }

    const data = await loadJson(file);
    const validate = validators[info.kind];
    const ok = validate(data);
    if (!ok) {
      failed += 1;
      results.push({
        rel: info.rel,
        ok: false,
        errors: (validate.errors ?? []).map((e) => `${e.instancePath || "/"} ${e.message}`),
      });
    } else {
      results.push({ rel: info.rel, ok: true, kind: info.kind });
    }
  }

  for (const row of results) {
    if (row.ok) console.log(`ok  ${row.kind.padEnd(10)} ${row.rel}`);
    else {
      console.error(`FAIL ${row.rel}`);
      for (const err of row.errors) console.error(`     ${err}`);
    }
  }

  console.log(`\n${results.length} files checked, ${failed} failed`);
  if (failed > 0 || results.length === 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
