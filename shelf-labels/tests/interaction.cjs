const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"shelf-labels",run:async(page,downloadFile)=>{await page.locator('#count').fill('6');assert.equal(await page.locator('#labels .card').count(),6);await page.locator('#sep').selectOption('/');assert.equal(await page.locator('#labels .card').first().textContent(),'FOLIO/01');}};
