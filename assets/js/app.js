/**
 * ============================================================
 * APPLICATION ENTRY POINT (BOOTSTRAP)
 * Owner: Vo Thanh Dat
 * ============================================================
 */

import { I18nManager } from './i18n.js';
import { MotionManager } from './motion.js';
import { CanvasManager } from './canvas.js';

document.addEventListener('DOMContentLoaded', async () => {
  // 1. Initialize Localization
  const i18n = new I18nManager();
  await i18n.init();

  // 2. Initialize Kinetic Motion & Scroll
  const motion = new MotionManager();
  motion.init();

  // 3. Initialize Interactive Canvas
  const canvas = new CanvasManager('tech-canvas');
  canvas.init();

  console.log('[System] Portfolio application initialized successfully.');
});

// ------------------------------------------------------------
// Owner: Võ Thanh Đạt
// Author: Claude (Anthropic)
// ------------------------------------------------------------
