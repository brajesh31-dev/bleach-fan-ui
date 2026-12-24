const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"scroll-index",run:async(page,downloadFile)=>{await page.locator('#section').selectOption('Garden');assert.equal(await page.locator('#summary').textContent(),'2 SCROLLS');await page.locator('#search').fill('A04');assert.equal(await page.locator('#summary').textContent(),'1 SCROLLS');}};
