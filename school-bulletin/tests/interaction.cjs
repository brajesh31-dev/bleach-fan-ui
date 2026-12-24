const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"school-bulletin",run:async(page,downloadFile)=>{await page.locator('#title').fill('Paper exhibition');assert.equal(await page.locator('#title-out').textContent(),'Paper exhibition');await page.locator('#body').fill('');assert.equal(await page.locator('#summary').textContent(),'INCOMPLETE');}};
