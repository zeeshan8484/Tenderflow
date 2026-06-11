import puppeteer from 'puppeteer';

const OUT = 'C:/Users/akram/.gemini/antigravity-ide/brain/24f9b573-5e67-4207-b1ef-d260dda99ec9/screenshots';
const BASE = 'http://localhost:3000';
let counter = 0;

async function shot(page, name) {
  counter++;
  const num = String(counter).padStart(2, '0');
  const p = `${OUT}/${num}_${name}.png`;
  await page.screenshot({ path: p });
  console.log(`✓ ${num}_${name}`);
  return `${num}_${name}.png`;
}

async function fullPageShots(page, baseName, scrollStep = 800) {
  const shots = [];
  const totalHeight = await page.evaluate(() => document.body.scrollHeight);
  const viewportHeight = 860;
  let scrollY = 0;
  let part = 1;

  // First shot at top
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await delay(400);
  shots.push(await shot(page, `${baseName}_part${part}`));

  // Scroll down in steps
  while (scrollY + viewportHeight < totalHeight) {
    scrollY += scrollStep;
    part++;
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), scrollY);
    await delay(350);
    shots.push(await shot(page, `${baseName}_part${part}`));
  }
  return shots;
}

async function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

(async () => {
  // Create output directory
  const { mkdirSync } = await import('fs');
  try { mkdirSync(OUT, { recursive: true }); } catch {}

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 860 });

  const allShots = [];

  // ═══════════════════════════════════════════════════════════════════════
  // SECTION 1: HOMEPAGE (full page scroll)
  // ═══════════════════════════════════════════════════════════════════════
  console.log('\n── HOMEPAGE ──');
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle2', timeout: 30000 });
  await delay(1000);
  allShots.push(...await fullPageShots(page, 'home'));

  // ═══════════════════════════════════════════════════════════════════════
  // SECTION 2: NAVBAR DROPDOWNS
  // ═══════════════════════════════════════════════════════════════════════
  console.log('\n── NAVBAR DROPDOWNS ──');
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await delay(300);

  // Platform dropdown
  await page.click('#nav-platform');
  await delay(700);
  allShots.push(await shot(page, 'navbar_platform_dropdown'));

  // Solutions dropdown
  await page.click('#nav-solutions');
  await delay(700);
  allShots.push(await shot(page, 'navbar_solutions_dropdown'));

  // Resources dropdown
  await page.click('#nav-resources');
  await delay(700);
  allShots.push(await shot(page, 'navbar_resources_dropdown'));

  // Close dropdown
  await page.keyboard.press('Escape');
  await delay(300);

  // ═══════════════════════════════════════════════════════════════════════
  // SECTION 3: SIGN IN MODAL
  // ═══════════════════════════════════════════════════════════════════════
  console.log('\n── SIGN IN MODAL ──');
  const signInBtns = await page.$$('button');
  for (const btn of signInBtns) {
    const txt = await btn.evaluate(el => el.textContent.trim());
    if (txt === 'Sign In') {
      const isVisible = await btn.evaluate(el => {
        const style = getComputedStyle(el);
        return style.display !== 'none' && style.visibility !== 'hidden';
      });
      if (isVisible) { await btn.click(); break; }
    }
  }
  await delay(800);
  allShots.push(await shot(page, 'signin_modal'));
  await page.keyboard.press('Escape');
  await delay(400);

  // ═══════════════════════════════════════════════════════════════════════
  // SECTION 4: PLATFORM – RFx RESPONSE MANAGEMENT (full page)
  // ═══════════════════════════════════════════════════════════════════════
  console.log('\n── PLATFORM PAGE ──');
  await page.goto(`${BASE}/platform/rfx-response-management`, { waitUntil: 'networkidle2', timeout: 30000 });
  await delay(800);
  allShots.push(...await fullPageShots(page, 'platform_rfx'));

  // ═══════════════════════════════════════════════════════════════════════
  // SECTION 5: FREE TOOLS
  // ═══════════════════════════════════════════════════════════════════════
  console.log('\n── FREE TOOLS ──');

  // RFP Generator
  await page.goto(`${BASE}/tools/rfp-generator`, { waitUntil: 'networkidle2', timeout: 30000 });
  await delay(600);
  allShots.push(...await fullPageShots(page, 'rfp_generator'));

  // Fill in and generate
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await delay(300);
  await page.type('input[placeholder="Acme Corp"]', 'GlobalTech Inc.');
  await page.type('input[placeholder="CRM Migration"]', 'Cloud ERP Modernisation');
  await page.select('select', 'Financial Services');
  await page.type('textarea[placeholder="What do you want to achieve?"]', 'Streamline financial reporting and reduce manual processes by 70%.');
  await page.type('textarea[placeholder="List your must-have features..."]', 'SAML SSO, AES-256, REST API, GDPR compliance.');
  await page.type('input[placeholder="$100,000 - $250,000"]', '$500,000 – $800,000');
  allShots.push(await shot(page, 'rfp_generator_filled'));
  await page.click('button[type="submit"]');
  await delay(3500);
  allShots.push(...await fullPageShots(page, 'rfp_generator_result'));

  // ROI Calculator
  await page.goto(`${BASE}/tools/roi-calculator`, { waitUntil: 'networkidle2', timeout: 30000 });
  await delay(600);
  allShots.push(...await fullPageShots(page, 'roi_calculator'));

  // Sales Prompt Generator
  await page.goto(`${BASE}/tools/sales-prompt-generator`, { waitUntil: 'networkidle2', timeout: 30000 });
  await delay(600);
  allShots.push(...await fullPageShots(page, 'sales_prompt'));

  // ═══════════════════════════════════════════════════════════════════════
  // SECTION 6: WORKSPACE / DEMO (activate full workflow)
  // ═══════════════════════════════════════════════════════════════════════
  console.log('\n── WORKSPACE ──');
  await page.goto(`${BASE}/platform/rfx-response-management`, { waitUntil: 'networkidle2', timeout: 30000 });
  await delay(800);

  // Click Book a Demo or Activate
  const activateBtns = await page.$$('button');
  for (const btn of activateBtns) {
    const txt = await btn.evaluate(el => el.textContent.trim());
    if (txt.includes('Book a Demo') || txt.includes('Activate') || txt.includes('Try Live')) {
      const isVisible = await btn.evaluate(el => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });
      if (isVisible) { await btn.click(); break; }
    }
  }
  await delay(1200);

  // Now we should be in the workspace. Take screenshots of each tab.

  // Tab: RFx Responses (default after activation)
  allShots.push(await shot(page, 'workspace_rfx_responses'));

  // Scroll inside workspace main area if possible
  const mainEl = await page.$('main');
  if (mainEl) {
    await page.evaluate(() => {
      const m = document.querySelector('main');
      if (m) m.scrollTop = 600;
    });
    await delay(400);
    allShots.push(await shot(page, 'workspace_rfx_responses_scroll'));
    await page.evaluate(() => {
      const m = document.querySelector('main');
      if (m) m.scrollTop = 0;
    });
    await delay(300);
  }

  // Tab: Dashboard
  const allBtns1 = await page.$$('button');
  for (const btn of allBtns1) {
    const txt = await btn.evaluate(el => el.textContent.trim());
    if (txt.includes('Dashboard')) { await btn.click(); break; }
  }
  await delay(800);
  allShots.push(await shot(page, 'workspace_dashboard'));
  // Scroll dashboard
  await page.evaluate(() => { const m = document.querySelector('main'); if (m) m.scrollTop = 500; });
  await delay(400);
  allShots.push(await shot(page, 'workspace_dashboard_scroll'));
  await page.evaluate(() => { const m = document.querySelector('main'); if (m) m.scrollTop = 0; });
  await delay(300);

  // Tab: RFx Responses again
  const allBtns2 = await page.$$('button');
  for (const btn of allBtns2) {
    const txt = await btn.evaluate(el => el.textContent.trim());
    if (txt.includes('RFx Responses')) { await btn.click(); break; }
  }
  await delay(800);
  allShots.push(await shot(page, 'workspace_rfx_board'));

  // Try to click on a question to open detail
  const questionCards = await page.$$('[class*="cursor-pointer"]');
  if (questionCards.length > 2) {
    await questionCards[2].click();
    await delay(600);
    allShots.push(await shot(page, 'workspace_rfx_question_detail'));
  }

  // Tab: Genie AI
  const allBtns3 = await page.$$('button');
  for (const btn of allBtns3) {
    const txt = await btn.evaluate(el => el.textContent.trim());
    if (txt.includes('Genie AI')) { await btn.click(); break; }
  }
  await delay(800);
  allShots.push(await shot(page, 'workspace_genie_empty'));

  // Type a question
  const chatInput = await page.$('textarea, input[type="text"]');
  if (chatInput) {
    await chatInput.type('What is your data encryption standard?');
    // Find send button or press Enter
    await page.keyboard.press('Enter');
    await delay(3000);
    allShots.push(await shot(page, 'workspace_genie_answer'));
  }

  // Tab: Knowledge Hub
  const allBtns4 = await page.$$('button');
  for (const btn of allBtns4) {
    const txt = await btn.evaluate(el => el.textContent.trim());
    if (txt.includes('Knowledge Hub')) { await btn.click(); break; }
  }
  await delay(800);
  allShots.push(await shot(page, 'workspace_knowledge_hub'));
  // Scroll KB
  await page.evaluate(() => { const m = document.querySelector('main'); if (m) m.scrollTop = 500; });
  await delay(400);
  allShots.push(await shot(page, 'workspace_knowledge_hub_scroll'));
  await page.evaluate(() => { const m = document.querySelector('main'); if (m) m.scrollTop = 0; });
  await delay(300);

  // Tab: AI Response Studio
  const allBtns5 = await page.$$('button');
  for (const btn of allBtns5) {
    const txt = await btn.evaluate(el => el.textContent.trim());
    if (txt.includes('Response Studio')) { await btn.click(); break; }
  }
  await delay(800);
  allShots.push(await shot(page, 'workspace_response_studio'));
  // Scroll studio
  await page.evaluate(() => { const m = document.querySelector('main'); if (m) m.scrollTop = 500; });
  await delay(400);
  allShots.push(await shot(page, 'workspace_response_studio_scroll'));

  // ═══════════════════════════════════════════════════════════════════════
  // SECTION 7: ABOUT, SECURITY, BLOG, FAQ, PARTNERS, AFFILIATE, SOLUTIONS
  // ═══════════════════════════════════════════════════════════════════════
  console.log('\n── OTHER PAGES ──');

  const pages = [
    { url: '/about', name: 'about' },
    { url: '/security', name: 'security' },
    { url: '/blog', name: 'blog' },
    { url: '/faq', name: 'faq' },
    { url: '/partners', name: 'partners' },
    { url: '/affiliate', name: 'affiliate' },
    { url: '/solutions/sales', name: 'solutions_sales' },
    { url: '/solutions/marketing', name: 'solutions_marketing' },
    { url: '/solutions/revops', name: 'solutions_revops' },
    { url: '/solutions/it-sec', name: 'solutions_itsec' },
    { url: '/solutions/bids', name: 'solutions_bids' },
  ];

  for (const pg of pages) {
    await page.goto(`${BASE}${pg.url}`, { waitUntil: 'networkidle2', timeout: 30000 });
    await delay(600);
    allShots.push(...await fullPageShots(page, pg.name));
  }

  await browser.close();
  console.log(`\n✅ All ${allShots.length} screenshots saved to ${OUT}`);
  console.log('\nFiles:');
  allShots.forEach(s => console.log(`  ${s}`));
})();
