const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"ink-swatches",run:async(page,downloadFile)=>{await page.locator('#alpha').fill('35');assert.equal(await page.locator('#summary').textContent(),'35% OPACITY');assert.equal(await page.locator('#swatches .swatch').first().evaluate(e=>e.style.opacity),'0.35');}};
