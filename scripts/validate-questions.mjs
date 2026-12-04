import { CATEGORIES } from '../js/config.js';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = path.resolve(import.meta.dirname, '..');

let totalFiles = 0;
let totalQuestions = 0;
let errors = 0;

for (const cat of CATEGORIES) {
  if (!Array.isArray(cat.icons) || cat.icons.length < 50) {
    console.error(`[ERROR] Category "${cat.id}" has fewer than 50 icons.`);
    errors += 1;
  }

  for (const sub of cat.subtopics) {
    totalFiles += 1;
    const fileUrl = pathToFileURL(path.join(rootDir, sub.file)).href;
    let mod;
    try {
      mod = await import(fileUrl);
    } catch (err) {
      console.error(`[ERROR] Failed to import ${sub.file}:`, err.message);
      errors += 1;
      continue;
    }

    const list = mod.default;
    if (!Array.isArray(list) || list.length === 0) {
      console.error(`[ERROR] ${sub.file} does not export a non-empty array.`);
      errors += 1;
      continue;
    }

    const seen = new Set();
    list.forEach((item, idx) => {
      totalQuestions += 1;
      const loc = `${sub.file}#${idx + 1}`;

      if (!item || typeof item.question !== 'string' || item.question.trim().length < 5) {
        console.error(`[ERROR] ${loc}: Invalid question text.`);
        errors += 1;
      } else if (seen.has(item.question.trim())) {
        console.error(`[ERROR] ${loc}: Duplicate question "${item.question}".`);
        errors += 1;
      } else {
        seen.add(item.question.trim());
      }

      if (!Array.isArray(item.options) || item.options.length !== 4) {
        console.error(`[ERROR] ${loc}: Expected 4 options.`);
        errors += 1;
      } else {
        const optSet = new Set(item.options.map((o) => String(o).trim()));
        if (optSet.size !== 4 || item.options.some((o) => !String(o).trim())) {
          console.error(`[ERROR] ${loc}: Options must be 4 unique non-empty strings.`);
          errors += 1;
        }
      }

      if (!Number.isInteger(item.correct) || item.correct < 0 || item.correct > 3) {
        console.error(`[ERROR] ${loc}: Invalid correct index (${item.correct}).`);
        errors += 1;
      }

      const fullText = `${item.question} ${(item.options || []).join(' ')} ${item.explanation || ''}`;
      if (fullText.includes('לא, ') || fullText.includes('??')) {
        console.error(`[ERROR] ${loc}: Suspicious drafting text found.`);
        errors += 1;
      }
    });
  }
}

console.log(`Checked ${CATEGORIES.length} categories, ${totalFiles} files, ${totalQuestions} questions.`);
if (errors > 0) {
  console.error(`Validation failed with ${errors} error(s).`);
  process.exit(1);
}
console.log('All question files passed validation!');
