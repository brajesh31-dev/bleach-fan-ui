const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"origami-supply-count",run:async(page,downloadFile)=>{await page.locator('#reserve').click();assert.equal(await page.locator('#summary').textContent(),'12 AVAILABLE');await page.locator('#return').click();assert.equal(await page.locator('#return').isDisabled(),true);}};
