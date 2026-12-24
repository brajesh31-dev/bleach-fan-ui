const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"scroll-tags",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#add').click();assert.equal(await page.locator('#summary').textContent(),'1 TAGS');assert.deepEqual(JSON.parse(await downloadFile('Export tags','scroll-tags.json')),['Garden']);}};
