const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"butterfly-paper",run:async(page,downloadFile)=>{await page.locator('#spread').fill('90');assert.equal(await page.locator('#summary').textContent(),'90 DRAWING UNITS');await page.locator('#upper').fill('#aabbcc');assert.equal(await page.locator('#butterfly polygon').first().getAttribute('fill'),'#aabbcc');}};
