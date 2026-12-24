const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"lantern-colors",run:async(page,downloadFile)=>{await page.locator('#paper').fill('#ffcc88');assert.equal(await page.locator('#lantern ellipse').getAttribute('fill'),'#ffcc88');await page.locator('#label').fill('Iris');assert.equal(await page.locator('#lantern text').textContent(),'Iris');}};
