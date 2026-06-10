import puppeteer from 'puppeteer';
import path from 'path';

const OUT = 'C:/Users/akram/.gemini/antigravity-ide/brain/24f9b573-5e67-4207-b1ef-d260dda99ec9';
const BASE = 'http://localhost:3000';

async function shot(page, name) {
  const p = `${OUT}/${name}.png`;
  await page.screenshot({ path: p });
  console.log(`✓ ${name}`);
  return p;
}

async function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 860 });

  // ─── 1. Homepage Hero ────────────────────────────────────────────
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle2' });
  await delay(800);
  await shot(page, '01_home_hero');

  // ─── 2. Homepage – Stats/Features ───────────────────────────────
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: 'instant' }));
  await delay(400);
  await shot(page, '02_home_stats_features');

  // ─── 3. Homepage – How It Works ─────────────────────────────────
  await page.evaluate(() => window.scrollTo({ top: 2000, behavior: 'instant' }));
  await delay(400);
  await shot(page, '03_home_howitworks');

  // ─── 4. Homepage – Testimonials & Pricing ───────────────────────
  await page.evaluate(() => window.scrollTo({ top: 3400, behavior: 'instant' }));
  await delay(400);
  await shot(page, '04_home_testimonials_pricing');

  // ─── 5. Homepage – Demo Section & Footer ────────────────────────
  await page.evaluate(() => window.scrollTo({ top: 99999, behavior: 'instant' }));
  await delay(400);
  await shot(page, '05_home_demo_footer');

  // ─── 6. Navbar – Platform dropdown ──────────────────────────────
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await delay(300);
  await page.click('#nav-platform');
  await delay(600);
  await shot(page, '06_navbar_platform_dropdown');

  // ─── 7. Navbar – Solutions dropdown ─────────────────────────────
  await page.click('#nav-solutions');
  await delay(600);
  await shot(page, '07_navbar_solutions_dropdown');

  // ─── 8. Navbar – Resources dropdown ─────────────────────────────
  await page.click('#nav-resources');
  await delay(600);
  await shot(page, '08_navbar_resources_dropdown');

  // ─── 9. Sign In modal ───────────────────────────────────────────
  await page.keyboard.press('Escape');
  await delay(300);
  // Find the Sign In button (not inside mobile menu)
  const signInBtns = await page.$$('button');
  for (const btn of signInBtns) {
    const txt = await btn.evaluate(el => el.textContent.trim());
    if (txt === 'Sign In') { await btn.click(); break; }
  }
  await delay(700);
  await shot(page, '09_signin_modal');
  await page.keyboard.press('Escape');
  await delay(300);

  // ─── 10. Free RFP Generator ─────────────────────────────────────
  await page.goto(`${BASE}/tools/rfp-generator`, { waitUntil: 'networkidle2' });
  await delay(600);
  await shot(page, '10_rfp_generator_empty');

  // Fill in the form
  await page.type('input[placeholder="Acme Corp"]', 'GlobalTech Inc.');
  await page.type('input[placeholder="CRM Migration"]', 'Cloud ERP Modernisation');
  await page.select('select', 'Financial Services');
  await page.type('textarea[placeholder="What do you want to achieve?"]', 'Streamline financial reporting and reduce manual processes by 70%.');
  await page.type('textarea[placeholder="List your must-have features..."]', 'SAML SSO, AES-256 encryption, REST API, GDPR compliance.');
  await page.type('input[placeholder="$100,000 - $250,000"]', '$500,000 – $800,000');
  await page.click('button[type="submit"]');
  await delay(3200);
  await shot(page, '11_rfp_generator_result');

  // ─── 11. ROI Calculator ─────────────────────────────────────────
  await page.goto(`${BASE}/tools/roi-calculator`, { waitUntil: 'networkidle2' });
  await delay(600);
  await shot(page, '12_roi_calculator');

  // ─── 12. Sales Prompt Generator ─────────────────────────────────
  await page.goto(`${BASE}/tools/sales-prompt-generator`, { waitUntil: 'networkidle2' });
  await delay(600);
  await shot(page, '13_sales_prompt_generator');

  // ─── 13. Platform / RFx Response Management landing ─────────────
  await page.goto(`${BASE}/platform/rfx-response-management`, { waitUntil: 'networkidle2' });
  await delay(800);
  await shot(page, '14_platform_rfx_landing');

  // ─── 14. Activate Full Workflow Demo ────────────────────────────
  // Click "Book a Demo" / "Activate Full Workflow"
  const bookBtns = await page.$$('button');
  for (const btn of bookBtns) {
    const txt = await btn.evaluate(el => el.textContent.trim());
    if (txt.includes('Book a Demo') || txt.includes('Activate')) { await btn.click(); break; }
  }
  await delay(1000);
  await shot(page, '15_workspace_rfx_responses');

  // ─── 15. Workspace – Dashboard ──────────────────────────────────
  const dashBtns = await page.$$('button');
  for (const btn of dashBtns) {
    const txt = await btn.evaluate(el => el.textContent.trim());
    if (txt.includes('Dashboard')) { await btn.click(); break; }
  }
  await delay(600);
  await shot(page, '16_workspace_dashboard');

  // ─── 16. Workspace – RFx Responses ──────────────────────────────
  const rfxBtns = await page.$$('button');
  for (const btn of rfxBtns) {
    const txt = await btn.evaluate(el => el.textContent.trim());
    if (txt.includes('RFx Responses')) { await btn.click(); break; }
  }
  await delay(600);
  await shot(page, '17_workspace_rfx');

  // ─── 17. Workspace – Genie Chat ─────────────────────────────────
  const genieBtns = await page.$$('button');
  for (const btn of genieBtns) {
    const txt = await btn.evaluate(el => el.textContent.trim());
    if (txt.includes('Genie AI')) { await btn.click(); break; }
  }
  await delay(600);
  // Type a question
  const input = await page.$('textarea, input[placeholder*="question"], input[placeholder*="Ask"]');
  if (input) {
    await input.type('What is your data encryption standard?');
    await page.keyboard.press('Enter');
    await delay(2500);
  }
  await shot(page, '18_workspace_genie_chat');

  // ─── 18. Workspace – Knowledge Hub ──────────────────────────────
  const kbBtns = await page.$$('button');
  for (const btn of kbBtns) {
    const txt = await btn.evaluate(el => el.textContent.trim());
    if (txt.includes('Knowledge Hub')) { await btn.click(); break; }
  }
  await delay(600);
  await shot(page, '19_workspace_knowledge_hub');

  // ─── 19. Workspace – AI Response Studio ─────────────────────────
  const studioBtns = await page.$$('button');
  for (const btn of studioBtns) {
    const txt = await btn.evaluate(el => el.textContent.trim());
    if (txt.includes('Response Studio')) { await btn.click(); break; }
  }
  await delay(600);
  await shot(page, '20_workspace_response_studio');

  // ─── 20. About Page ─────────────────────────────────────────────
  await page.goto(`${BASE}/about`, { waitUntil: 'networkidle2' });
  await delay(600);
  await shot(page, '21_about_page');

  // ─── 21. Security Page ──────────────────────────────────────────
  await page.goto(`${BASE}/security`, { waitUntil: 'networkidle2' });
  await delay(600);
  await shot(page, '22_security_page');

  // ─── 22. Blog Page ──────────────────────────────────────────────
  await page.goto(`${BASE}/blog`, { waitUntil: 'networkidle2' });
  await delay(600);
  await shot(page, '23_blog_page');

  // ─── 23. FAQ Page ───────────────────────────────────────────────
  await page.goto(`${BASE}/faq`, { waitUntil: 'networkidle2' });
  await delay(600);
  await shot(page, '24_faq_page');

  await browser.close();
  console.log('\n✅ All screenshots saved!');
})();
