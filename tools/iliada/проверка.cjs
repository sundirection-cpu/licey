// Проверка экрана «Илиады»: node проверка.cjs <адрес> <папка>  (через Офис/tools/brauzer.sh)
const { chromium, devices } = require('playwright');
(async () => { const [url, dir] = process.argv.slice(2), e = [];
const b = await chromium.launch({ executablePath: process.env.CHROME }); const c = await b.newContext({ ...devices['iPhone 13'] }), p = await c.newPage();
p.on('pageerror', x => e.push(x.message)); p.on('console', m => m.type() === 'error' && e.push(m.text()));
await p.goto(url); await p.waitForTimeout(800); await p.screenshot({ path: dir + '/0 старт.png' });
await p.click('nav.tabs button[data-tab="lit"]'); await p.waitForTimeout(400);
await p.locator('.card[data-i]').nth(1).click(); await p.waitForTimeout(600);
const il = p.locator('[data-il]').first(); console.log('кнопок', await p.locator('[data-il]').count());
await il.scrollIntoViewIfNeeded(); await p.screenshot({ path: dir + '/1 кнопка.png' });
await il.click(); await p.waitForSelector('.il-verse'); await p.waitForTimeout(500);
await p.screenshot({ path: dir + '/2 начало.png' });
await p.locator('.il-verse').first().scrollIntoViewIfNeeded(); await p.locator('.gw').nth(2).click(); await p.waitForTimeout(400);
await p.screenshot({ path: dir + '/3 слово.png' });
await p.locator('.il-part').nth(7).scrollIntoViewIfNeeded(); await p.locator('.il-part').nth(7).locator('.gw').nth(4).click(); await p.waitForTimeout(400);
await p.screenshot({ path: dir + '/4 середина.png' });
console.log('частей', await p.locator('.il-part').count(), 'слов', await p.locator('.gw').count(), 'ошибок', e.length, e.join('|'));
await p.click('#backBtn'); await p.waitForTimeout(400); console.log('назад:', await p.locator('h1.ch').first().textContent());
await b.close(); })();
