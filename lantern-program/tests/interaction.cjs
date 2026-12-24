const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"lantern-program",run:async(page,downloadFile)=>{await page.locator('#activity').selectOption('Lantern display');await page.locator('#move').click();assert.match(await page.locator('#program .card').first().textContent(),/Lantern display/);}};
