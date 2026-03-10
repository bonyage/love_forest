const fs = require('fs');
const { chromium } = require('playwright');

async function run() {
  const captureId = process.argv[2];
  const screen = process.argv[3] || 'forest';
  const bound = (process.argv[4] || 'true') === 'true';
  if (!captureId) {
    throw new Error('captureId is required');
  }

  const html = fs.readFileSync('./index.html', 'utf8');
  const endpoint = `https://mcp.figma.com/mcp/capture/${captureId}/submit`;

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

  await page.setContent(html, { waitUntil: 'load' });

  await page.evaluate(({ screen, bound }) => {
    if (typeof state !== 'undefined') {
      state.isBound = bound;
      state.togetherSince = '2025-08-16';
      if (typeof syncStatus === 'function') syncStatus();
      if (typeof renderForest === 'function') renderForest();
      if (typeof renderTimeline === 'function') renderTimeline();
    }
    if (typeof showScreen === 'function') {
      showScreen(screen);
    }
  }, { screen, bound });

  const r = await page.context().request.get('https://mcp.figma.com/mcp/html-to-design/capture.js');
  const captureScript = await r.text();
  await page.evaluate((s) => {
    const el = document.createElement('script');
    el.textContent = s;
    document.head.appendChild(el);
  }, captureScript);

  await page.waitForTimeout(1800);

  const result = await page.evaluate(async ({ captureId, endpoint }) => {
    if (!window.figma || !window.figma.captureForDesign) {
      return { ok: false, reason: 'capture script not loaded' };
    }
    try {
      const out = await Promise.race([
        window.figma.captureForDesign({
          captureId,
          endpoint,
          selector: 'body'
        }),
        new Promise((resolve) => setTimeout(() => resolve({ timeout: true }), 12000))
      ]);
      return { ok: true, out };
    } catch (e) {
      return { ok: false, reason: String(e) };
    }
  }, { captureId, endpoint });

  console.log(JSON.stringify({ captureId, screen, bound, result }));
  await browser.close();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
