/**
 * ============================================================
 * RELEASE PACKAGING SCRIPT
 * Compliance: Rule 8 (<project-name>-<version>.zip naming)
 * ============================================================
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const zipName = `${pkg.name}-${pkg.version}.zip`;
const wipZipName = `${pkg.name}-${pkg.version}-wip.zip`;

// 1. Clean up any existing WIP or previous zip files
if (fs.existsSync(wipZipName)) {
  fs.unlinkSync(wipZipName);
  console.log(`[Pack] Removed obsolete WIP file: ${wipZipName}`);
}

if (fs.existsSync(zipName)) {
  fs.unlinkSync(zipName);
  console.log(`[Pack] Removed existing release file: ${zipName}`);
}

// 2. Package release using Windows built-in tar or powershell with SilentlyContinue
const filesToInclude = [
  'index.html',
  'assets',
  'tests',
  'package.json',
  'CHANGELOG.md',
  'SPECIFICATION.md'
];

console.log(`[Pack] Packaging release bundle: ${zipName}...`);

try {
  execSync(`tar -a -c -f ${zipName} ${filesToInclude.join(' ')}`, { stdio: 'inherit' });
} catch (e) {
  console.warn('[Pack] tar command failed, attempting PowerShell fallback...');
  const psCmd = `powershell -Command "$ProgressPreference = 'SilentlyContinue'; Compress-Archive -Path ${filesToInclude.join(', ')} -DestinationPath '${zipName}'"`;
  execSync(psCmd, { stdio: 'inherit' });
}

if (fs.existsSync(zipName)) {
  const stats = fs.statSync(zipName);
  console.log(`[SUCCESS] Created release archive ${zipName} (${stats.size} bytes).`);
} else {
  console.error(`[ERROR] Failed to create ${zipName}`);
  process.exit(1);
}

// ------------------------------------------------------------
// Owner: Võ Thanh Đạt
// Author: Claude (Anthropic)
// ------------------------------------------------------------
