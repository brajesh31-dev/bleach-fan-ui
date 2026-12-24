const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"archive-loan-desk",run:async(page,downloadFile)=>{await page.locator('#loan').click();await page.locator('#loan').click();assert.equal(await page.locator('#summary').textContent(),'1 ON LOAN');await page.getByRole('button',{name:'Return Moon archive'}).click();assert.equal(await page.locator('#summary').textContent(),'0 ON LOAN');}};
