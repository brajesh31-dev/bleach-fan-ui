const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"school-attendance",run:async(page,downloadFile)=>{await page.getByLabel('Rukia').check();assert.equal(await page.locator('#summary').textContent(),'1/5 PRESENT');assert.equal(JSON.parse(await downloadFile('Export attendance','school-attendance.json'))[1].present,true);}};
