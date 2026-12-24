const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"calligraphy-card",run:async(page,downloadFile)=>{await page.locator('#phrase').fill('Garden');assert.equal(await page.locator('#ink').textContent(),'Garden');await page.locator('#dir').selectOption('horizontal');assert.equal(await page.locator('#card').getAttribute('data-dir'),'horizontal');}};
