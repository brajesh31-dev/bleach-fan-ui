const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"reflection-journal",run:async(page,downloadFile)=>{await page.locator('#save').click();await page.locator('#search').fill('garden');assert.equal(await page.locator('#summary').textContent(),'0/1 REFLECTIONS');assert.equal(JSON.parse(await downloadFile('Export journal','reflection-journal.json'))[0].note,'Read a new folio.');}};
