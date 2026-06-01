import puppeteer from 'puppeteer-core';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlFile = path.join(__dirname, 'carousel.html');
const outDir = path.join(__dirname, 'slides');

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
// Clear stale slides before re-rendering
for (const f of fs.readdirSync(outDir).filter(f => f.match(/^slide-\d+\.png$/i))) {
  fs.unlinkSync(path.join(outDir, f));
}

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const browser = await puppeteer.launch({
  executablePath: chromePath,
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security', '--allow-file-access-from-files'],
});

const page = await browser.newPage();
await page.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 2 });

const url = 'file:///' + htmlFile.replace(/\\/g, '/');
await page.goto(url, { waitUntil: 'networkidle0', timeout: 15000 });

// Wait for Inter font to load
await page.evaluate(() => document.fonts.ready);
await new Promise(r => setTimeout(r, 1200));

const slides = await page.$$('.slide');
console.log(`Found ${slides.length} slides`);

for (let i = 0; i < slides.length; i++) {
  const outFile = path.join(outDir, `slide-${String(i + 1).padStart(2, '0')}.png`);
  await slides[i].screenshot({ path: outFile });
  console.log(`Saved slide-${String(i + 1).padStart(2, '0')}.png`);
}

await browser.close();
console.log('Done — slides saved to ./slides/');

// Auto-push to Zernio as draft (Instagram + LinkedIn)
// Skip if ZERNIO_PROFILE_ID not yet configured
import { execSync } from 'child_process';
import { createRequire } from 'module';

const projectRoot = path.resolve(__dirname, '../..');
const envRaw = fs.readFileSync(path.join(projectRoot, '.env'), 'utf8');
const profileId = envRaw.match(/^ZERNIO_PROFILE_ID=(.+)$/m)?.[1]?.trim();

if (!profileId) {
  console.log('\nSkipping Zernio push — run: node scripts/zernio/list-accounts.mjs then fill ZERNIO_PROFILE_ID in .env');
} else {
  console.log('\nPushing to Zernio...');
  try {
    execSync(
      `node "${path.join(projectRoot, 'scripts/zernio/push-carousel.mjs')}" "${outDir}"`,
      { stdio: 'inherit', cwd: projectRoot }
    );
  } catch (e) {
    console.error('Zernio push failed:', e.message);
  }
}
