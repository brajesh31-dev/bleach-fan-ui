const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"courtyard-layout",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Space 1 empty'}).press('Enter');await page.locator('#pattern').selectOption('2');await page.getByRole('button',{name:'Space 2 empty'}).click();assert.equal(await page.locator('#summary').textContent(),'2/9 FILLED');await page.locator('#clear').click();assert.equal(await page.locator('#summary').textContent(),'0/9 FILLED');}};
