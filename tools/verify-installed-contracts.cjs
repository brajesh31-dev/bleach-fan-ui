'use strict';
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),{spawnSync}=require('node:child_process');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||path.resolve(__dirname,'test-runtime/node_modules/playwright'));
const root=path.resolve(__dirname,'..'),audit=JSON.parse(fs.readFileSync(path.join(__dirname,'source-audit.json'))),catalog=require('../catalog.json');
const mode=process.env.BLEACH_MODE,archives=process.env.BLEACH_ARCHIVES;
assert(['individual','umbrella'].includes(mode));
assert.ok(archives);
assert.equal(audit.eligible.length+audit.held.length,catalog.components.length);
const work=fs.mkdtempSync(path.join(os.tmpdir(),'bleach-consumer-'));
const npmEnv={...process.env,npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',npm_config_update_notifier:'false',npm_config_cache:path.join(work,'cache')};
function install(name) {
 const dir=path.join(work,name);fs.mkdirSync(dir,{recursive:true});
 const archive=path.join(archives,'github','brajesh31-dev','archives','brajesh31-dev-'+name+'-'+audit.version+'.tgz');
 const r=spawnSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund','--no-package-lock',archive],{cwd:dir,env:npmEnv,encoding:'utf8'});
 assert.equal(r.status,0,r.stderr);return path.join(dir,'node_modules','@brajesh31-dev',name);
}
let umbrella;
if(mode==='umbrella') umbrella=install(audit.umbrellaBaseName);
let matches=0;
function consumer(entry) {
 const slug=entry.slug,c=catalog.components.find(x=>x.slug===slug);
 const runtime=mode==='umbrella'?path.join(umbrella,slug):install(entry.baseName);
 const script=path.join(runtime,c.script),style=path.join(runtime,c.style);
 const originals=[[script,path.join(root,slug,c.script)],[style,path.join(root,slug,c.style)],[path.join(runtime,'types/component.d.ts'),path.join(root,slug,c.types)]];
 for(const [installed,original] of originals){assert.deepEqual(fs.readFileSync(installed),fs.readFileSync(original));matches++;}
 // Fixture markup belongs to the existing source gallery and is used only in
 // a temporary consumer harness; no HTML or artwork is shipped in v0.1.1.
 let html=fs.readFileSync(path.join(root,slug,c.entry),'utf8').replace(/<figure[\s\S]*?<\/figure>/gi,'');
 html=html.replace('href="'+c.style+'"','href="'+pathToFileURL(style).href+'"').replace('src="'+c.script+'"','src="'+pathToFileURL(script).href+'"');
 assert(!/<img\b/i.test(html),'No decorative image may remain in installed package harness');
 assert(html.includes(pathToFileURL(script).href)&&html.includes(pathToFileURL(style).href),'Must use the installed runtime files');
 const dest=path.join(work,slug+'.html');fs.writeFileSync(dest,html);return dest;
}
(async()=>{let browser,cases=0;let failures=[];try{
 browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE}:{})});
 for(const entry of audit.eligible){
   const slug=entry.slug,c=catalog.components.find(x=>x.slug===slug);
   const {name,run}=require(path.join(root,slug,c.browserTest));assert.equal(name,slug);
   const file=consumer(entry);
   for(const width of [930,390,320]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:true});
    page.setDefaultTimeout(5000);const errors=[];page.on('pageerror',e=>errors.push(e.message));
    try {
     await page.goto(pathToFileURL(file).href);
     const download=async(button,filename)=>{const [dl]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:button}).click()]);assert.equal(dl.suggestedFilename(),filename);return fs.readFileSync(await dl.path(),'utf8');};
     await run(page,download); assert.deepEqual(errors,[]);cases++;console.log(mode,slug,width,'PASS');
    }catch(e){failures.push(slug+' '+width+': '+e.message);console.error(failures.at(-1));}
    finally{await page.close();}
   }
 }
 assert.equal(failures.length,0,failures.join('\n'));
 console.log(mode,cases,'installed browser cases;',matches,'exact installed JS/CSS/type matches');
}finally{await browser?.close();fs.rmSync(work,{recursive:true,force:true});}})().catch(e=>{console.error(e);process.exitCode=1});
