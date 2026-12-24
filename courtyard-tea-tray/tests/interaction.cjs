const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"courtyard-tea-tray",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Cup 1 empty'}).press('Enter');await page.locator('#color').selectOption('2');await page.getByRole('button',{name:'Cup 3 empty'}).click();assert.equal(await page.locator('#summary').textContent(),'2/6 CUPS');}};
