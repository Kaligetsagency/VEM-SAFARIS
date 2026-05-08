import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function captureScreenshots() {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  const baseUrl = 'http://localhost:5173';
  const routes = [
    { name: 'home', path: '/' },
    { name: 'safaris', path: '/safaris' },
    { name: 'kilimanjaro', path: '/kilimanjaro' },
    { name: 'destinations', path: '/destinations' },
    { name: 'about', path: '/about' },
    { name: 'contact', path: '/contact' }
  ];

  const viewports = [
    { name: 'desktop', width: 1280, height: 800 },
    { name: 'mobile', width: 375, height: 667 }
  ];

  for (const route of routes) {
    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      console.log(`Navigating to ${baseUrl}${route.path} (${viewport.name})`);
      try {
        await page.goto(`${baseUrl}${route.path}`, { waitUntil: 'networkidle' });
        // Extra wait for animations/images
        await page.waitForTimeout(2000);

        const screenshotPath = path.join(__dirname, `screenshot_${route.name}_${viewport.name}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Saved screenshot: ${screenshotPath}`);
      } catch (err) {
        console.error(`Failed to capture ${route.name} ${viewport.name}: ${err.message}`);
      }
    }
  }

  await browser.close();
}

captureScreenshots().catch(console.error);
