#!/usr/bin/env node
/**
 * Sincroniza PDFs públicos desde 00soportes:
 * - CV:  00soportes/CV/CVs/<año>/CV Pedro Bazo YYYY-MM-DD.pdf → public/cvpedrobazo.pdf
 * - Carta: 00soportes/CV/Carta de presentación/CP Pedro Bazo YYYY-MM-DD.pdf → public/cppedrobazo.pdf
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function fail(message) {
  console.error(`[sync-latest-pdfs] ERROR: ${message}`);
  process.exit(1);
}

function copyLatestDatedPdf({ label, dir, fileRe, patternHint, dest, nestedYearDirs }) {
  if (!fs.existsSync(dir)) {
    fail(`No existe la carpeta de ${label}: ${dir}`);
  }

  let searchDir = dir;
  if (nestedYearDirs) {
    const yearDirs = fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && /^\d{4}$/.test(d.name))
      .map((d) => d.name)
      .sort((a, b) => Number(b) - Number(a));

    if (yearDirs.length === 0) {
      fail(`No hay carpetas de año en ${dir}`);
    }
    searchDir = path.join(dir, yearDirs[0]);
  }

  const candidates = fs
    .readdirSync(searchDir)
    .map((name) => {
      const match = name.match(fileRe);
      if (!match) return null;
      return { name, date: match[1], fullPath: path.join(searchDir, name) };
    })
    .filter(Boolean)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

  if (candidates.length === 0) {
    fail(`No hay archivos "${patternHint}" en ${searchDir}`);
  }

  const latest = candidates[0];
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(latest.fullPath, dest);
  console.log(
    `[sync-latest-pdfs] OK (${label}): ${path.relative(ROOT, latest.fullPath)} → ${path.relative(ROOT, dest)}`
  );
}

copyLatestDatedPdf({
  label: 'CV',
  dir: path.join(ROOT, '00soportes', 'CV', 'CVs'),
  fileRe: /^CV Pedro Bazo (\d{4}-\d{2}-\d{2})\.pdf$/,
  patternHint: 'CV Pedro Bazo YYYY-MM-DD.pdf',
  dest: path.join(ROOT, 'public', 'cvpedrobazo.pdf'),
  nestedYearDirs: true,
});

copyLatestDatedPdf({
  label: 'Carta',
  dir: path.join(ROOT, '00soportes', 'CV', 'Carta de presentación'),
  fileRe: /^CP Pedro Bazo (\d{4}-\d{2}-\d{2})\.pdf$/,
  patternHint: 'CP Pedro Bazo YYYY-MM-DD.pdf',
  dest: path.join(ROOT, 'public', 'cppedrobazo.pdf'),
  nestedYearDirs: false,
});
