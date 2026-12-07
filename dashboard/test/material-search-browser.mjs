import assert from 'node:assert/strict';
import {dirname, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const {chromium} = await import('playwright').catch(() =>
  import(pathToFileURL(resolve(dirname(process.execPath), '../node_modules/playwright/index.mjs'))));
const browser = await chromium.launch({channel: 'chrome', headless: true});
try {
  const page = await browser.newPage({viewport: {width: 1440, height: 960}, reducedMotion:'reduce'});
  const base = process.env.SORAINE_TEST_URL || 'http://127.0.0.1:4335/';
  await page.goto(base, {waitUntil:'networkidle'});
  await page.getByRole('button', {name:'Search materials'}).click();
  const dialog = page.locator('#material-search-dialog');
  await dialog.getByLabel('Material or question').fill('Ultem Moon MOC');
  await dialog.getByRole('button', {name:'Search', exact:false}).filter({hasText:/^Search/}).click();
  const record = dialog.locator('details.ms-evidence');
  await record.first().waitFor();
  assert.equal(await record.count(),1);
  await record.locator('summary').click();
  assert.match(await record.innerText(), /MOC\*/);
  assert.match(await record.innerText(), /19\.9/);
  assert.match(await record.innerText(), /PDF page 6/);
  const citation = record.getByRole('link');
  assert.equal(await citation.getAttribute('href'),'https://ntrs.nasa.gov/citations/20130010991');
  const navigation = page.context().waitForEvent('request', req =>
    req.isNavigationRequest() && req.url() === 'https://ntrs.nasa.gov/citations/20130010991');
  await Promise.all([navigation, citation.click()]);
  await page.keyboard.press('Escape');
  await page.getByRole('button',{name:'Compare Ultem on Moon and Mars'}).click();
  await page.locator('.limit-chart').waitFor();
  if (process.env.SORAINE_SCREENSHOT) await page.screenshot({path:process.env.SORAINE_SCREENSHOT});
  console.log('Ultem Moon MOC: one record, 19.9 molar % oxygen, page 6, NASA citation navigation requested.');
} finally { await browser.close(); }
