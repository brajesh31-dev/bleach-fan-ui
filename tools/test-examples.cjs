'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||path.resolve(__dirname,'test-runtime/node_modules/playwright'));
const root=path.resolve(process.env.EXAMPLE_ROOT||path.join(__dirname,'..')),catalog=require(path.join(root,'catalog.json'));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{try{const p=new URL(req.url,'http://localhost').pathname,f=path.resolve(root,'.'+p);if(f!==root&&!f.startsWith(root+path.sep))return res.writeHead(404).end();const file=fs.statSync(f).isDirectory()?path.join(f,'index.html'):f;res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');res.end(fs.readFileSync(file));}catch{return res.writeHead(404).end();}});
(async()=>{await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}:{})});let count=0;try{
for(const m of catalog.components){if(process.env.TEST_ONLY&&!process.env.TEST_ONLY.split(',').includes(m.slug))continue;
 for(const width of [930,390,320]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
 try{
  await page.goto('http://127.0.0.1:'+server.address().port+'/'+m.slug+'/examples/');
  await page.waitForFunction(()=>!document.querySelector('#run').disabled);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.locator('#run').click();
  const expected=require(path.join(root,m.slug,m.exampleScenario)).expected;
  const result=await page.locator('#result').textContent();
  assert.equal(await page.locator('#result').getAttribute('data-pass'),'true',m.slug+' '+width+': '+result);
  assert.equal(result,'PASS: '+expected.text);
  assert.equal(await page.frameLocator('#component').locator('img').evaluate(async img=>{await img.decode();return img.naturalWidth>0;}),true);
  await page.locator('#reload').click();
  await page.waitForFunction(()=>!document.querySelector('#run').disabled);
  assert.deepEqual(errors,[]);
  count++;console.log(m.slug,'example PASS',width);
 }finally{await page.close();}
 }
}
}finally{await browser.close();server.close();}console.log(count+' real embedding example cases passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
