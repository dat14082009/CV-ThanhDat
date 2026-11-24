/**
 * ============================================================
 * AUTOMATED VERIFICATION TEST SUITE
 * Compliance: Rule 6 (Self-testing) & Rule 9 (Watermark verification)
 * ============================================================
 */

import fs from 'fs';
import path from 'path';

let passed = 0;
let failed = 0;

function assert(condition, testName) {
  if (condition) {
    console.log(`[PASS] ${testName}`);
    passed++;
  } else {
    console.error(`[FAIL] ${testName}`);
    failed++;
  }
}

// 1. Watermark Verification Test
console.log('--- TEST 1: Source File Watermark Compliance (Rule 9) ---');
const codeFiles = [
  'index.html',
  'assets/css/style.css',
  'assets/css/animations.css',
  'assets/js/app.js',
  'assets/js/i18n.js',
  'assets/js/motion.js',
  'assets/js/canvas.js',
  'scripts/pack.js',
  'tests/verify.js'
];

codeFiles.forEach((relPath) => {
  const fullPath = path.resolve(relPath);
  assert(fs.existsSync(fullPath), `File exists: ${relPath}`);

  if (fs.existsSync(fullPath)) {
    const content = fs.readFileSync(fullPath, 'utf8');
    const hasOwner = content.includes('Owner: Võ Thanh Đạt') || content.includes('Owner: Vo Thanh Dat');
    const hasAuthor = content.includes('Author: Claude (Anthropic)');

    assert(hasOwner && hasAuthor, `Watermark valid in ${relPath}`);
  }
});

// 2. Localization Parity Test
console.log('\n--- TEST 2: Localization Key Parity (Rule 4) ---');
const viPath = path.resolve('assets/data/vi.json');
const enPath = path.resolve('assets/data/en.json');

assert(fs.existsSync(viPath) && fs.existsSync(enPath), 'Both vi.json and en.json exist');

if (fs.existsSync(viPath) && fs.existsSync(enPath)) {
  const viData = JSON.parse(fs.readFileSync(viPath, 'utf8'));
  const enData = JSON.parse(fs.readFileSync(enPath, 'utf8'));

  function getAllKeys(obj, prefix = '') {
    let keys = [];
    for (const key of Object.keys(obj)) {
      const fullKey = prefix ? `${prefix}.${key}` : key;
      if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
        keys = keys.concat(getAllKeys(obj[key], fullKey));
      } else {
        keys.push(fullKey);
      }
    }
    return keys.sort();
  }

  const viKeys = getAllKeys(viData);
  const enKeys = getAllKeys(enData);

  assert(viKeys.length > 0, `Vi keys loaded (${viKeys.length} keys)`);
  assert(enKeys.length > 0, `En keys loaded (${enKeys.length} keys)`);

  const missingInEn = viKeys.filter((k) => !enKeys.includes(k));
  const missingInVi = enKeys.filter((k) => !viKeys.includes(k));

  assert(missingInEn.length === 0, `No missing keys in en.json (missing: ${missingInEn.join(', ')})`);
  assert(missingInVi.length === 0, `No missing keys in vi.json (missing: ${missingInVi.join(', ')})`);
}

// 3. Structure & No-Emoji Policy Verification (Rule 3)
console.log('\n--- TEST 3: Structural & Professional Style Standards (Rule 3) ---');
const emojiRegex = /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u;

codeFiles.forEach((relPath) => {
  const fullPath = path.resolve(relPath);
  if (fs.existsSync(fullPath)) {
    const content = fs.readFileSync(fullPath, 'utf8');
    const hasEmoji = emojiRegex.test(content);
    assert(!hasEmoji, `No emojis in ${relPath}`);
  }
});

console.log('\n============================================================');
console.log(`TOTAL TESTS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
console.log('============================================================');

if (failed > 0) {
  process.exit(1);
} else {
  console.log('[SUCCESS] All verification tests passed flawlessly.');
}

// ------------------------------------------------------------
// Owner: Võ Thanh Đạt
// Author: Claude (Anthropic)
// ------------------------------------------------------------
