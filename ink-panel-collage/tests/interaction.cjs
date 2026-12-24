const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"ink-panel-collage",run:async(page,downloadFile)=>{await page.locator('#front').click();assert.equal(await page.locator('#collage .layer').last().getAttribute('data-kind'),'ink');await page.locator('#alpha').fill('50');assert.equal(await page.locator('#collage .layer').first().evaluate(e=>e.style.opacity),'0.5');}};
