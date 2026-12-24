const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"scroll-case-sort",run:async(page,downloadFile)=>{await page.locator('#sort').selectOption('2');assert.match(await page.locator('#cases .card').first().textContent(),/Lotus/);await page.locator('#reverse').check();assert.match(await page.locator('#cases .card').first().textContent(),/Moon/);}};
