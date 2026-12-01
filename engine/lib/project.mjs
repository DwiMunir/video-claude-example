// Project folder helpers. A project lives in projects/<slug>/ and is driven by project.json.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { ROOT } from './env.mjs';

export const projectDir = (slug) => {
  if (!slug) { console.error('✖ Pass a project slug (folder name under projects/).'); process.exit(2); }
  const dir = path.isAbsolute(slug) ? slug : path.join(ROOT, 'projects', slug);
  if (!existsSync(dir)) { console.error(`✖ Project not found: ${dir}`); process.exit(2); }
  return dir;
};

export const readJSON = (file, fallback) => {
  if (!existsSync(file)) {
    if (fallback !== undefined) return fallback;
    console.error(`✖ Missing file: ${file}`); process.exit(2);
  }
  return JSON.parse(readFileSync(file, 'utf8'));
};

export const writeJSON = (file, data) => {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
};

export const loadProject = (slug) => {
  const dir = projectDir(slug);
  const project = readJSON(path.join(dir, 'project.json'));
  return { dir, project };
};

// licenses.json — every external asset must be recorded here (QA fails otherwise)
export const recordLicense = (dir, entry) => {
  const file = path.join(dir, 'licenses.json');
  const list = readJSON(file, []);
  const i = list.findIndex((e) => e.file === entry.file);
  if (i >= 0) list[i] = { ...list[i], ...entry }; else list.push(entry);
  writeJSON(file, list);
};

export const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
