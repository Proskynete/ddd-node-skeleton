// Copies non-TS assets from src/ into dist/src/ (replaces the unmaintained `copy` CLI)
const fs = require('fs');
const path = require('path');
const { globSync } = require('glob');

for (const file of globSync('src/**/*.{json,yaml,html,png}')) {
  const target = path.join('dist', file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(file, target);
}
