const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"classroom-desk-map",run:async(page,downloadFile)=>{await page.locator('#assign').click();await page.locator('#desk').selectOption({value:'2'});await page.locator('#assign').click();assert.equal(await page.locator('#summary').textContent(),'1/6 OCCUPIED');assert.match(await page.locator('#desks .card').nth(2).textContent(),/Ichigo/);}};
