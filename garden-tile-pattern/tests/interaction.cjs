const assert=require('node:assert/strict');
// Behavioral assertions for this component only. See tools/test-components.cjs for the shared runner.
module.exports={name:"garden-tile-pattern",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Tile 1 empty'}).press('Enter');assert.equal(await page.locator('#summary').textContent(),'2/16 TILES');assert.equal(await page.getByRole('button',{name:'Tile 13 ivory'}).count(),1);await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'0/16 TILES');}};
