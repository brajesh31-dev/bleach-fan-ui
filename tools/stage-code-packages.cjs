'use strict';
// Creates code-only registry/release archives without modifying the illustrated source.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),assert=require('node:assert/strict'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),out=path.resolve(process.argv[2]||'dist/code-only'),staged=path.join(out,'staged'),archives=path.join(out,'archives');
const cat=require('../catalog.json'),manifest=require('../package.json'),components=cat.components;
assert.notEqual(out,root);
if(fs.existsSync(out))assert.equal(fs.readdirSync(out).length,0,'Use an empty staging destination');else fs.mkdirSync(out,{recursive:true});
fs.mkdirSync(staged);fs.mkdirSync(archives);
function xml(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');}
// Neutral vector pattern is decorative software art, not a recreated character or fan image.
function fallback(relative){
 const comp=components.find(x=>relative.startsWith(x.slug+'/')),title=comp?.title||'Spirit Archive UI';
 const n=comp?components.indexOf(comp):components.length, palette=['#b5a1c9','#ddc0b7','#b9c1b3','#c6b5a0','#a9b9d5'];
 let motifs='';
 for(let i=0;i<5;i++){const x=i*240, hue=palette[(i+n)%palette.length];motifs+='<rect x="'+(x+12)+'" y="12" width="216" height="456" rx="18" fill="'+hue+'" opacity=".48"/><circle cx="'+(x+120)+'" cy="177" r="'+(41+((n+i)%4)*14)+'" fill="none" stroke="#292731" stroke-width="6"/><path d="M'+(x+32)+' 302 Q'+(x+120)+' 210 '+(x+208)+' 302 V378 H'+(x+32)+'Z" fill="#f8f3e9" stroke="#a93235" stroke-width="4"/><text x="'+(x+120)+'" y="411" text-anchor="middle" font-size="22" fill="#292731">'+(i+1)+'</text>';}
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="480" viewBox="0 0 1200 480" role="img" aria-label="'+xml(title)+' neutral geometric code-only decoration"><rect width="1200" height="480" fill="#f9f3e8"/>'+motifs+'<text x="600" y="450" text-anchor="middle" font-family="system-ui,sans-serif" font-size="25" fill="#292731">'+xml(title)+' / CODE-ONLY</text></svg>\n';
}
function copy(relative){
 const from=path.join(root,relative),target=path.join(staged,relative);assert.ok(fs.existsSync(from),'Missing allowlisted path '+relative);
 const stat=fs.lstatSync(from);assert.ok(!stat.isSymbolicLink(),'Symlink excluded '+relative);
 if(stat.isDirectory()){fs.mkdirSync(target,{recursive:true});for(const f of fs.readdirSync(from)){assert.ok(!['node_modules','.git','.env'].includes(f),'Unexpected bundled material');copy(path.join(relative,f));}return}
 if(relative.endsWith('.webp')){const svg=target.replace(/\.webp$/,'.svg');fs.mkdirSync(path.dirname(svg),{recursive:true});fs.writeFileSync(svg,fallback(relative));return}
 fs.mkdirSync(path.dirname(target),{recursive:true});
 if(/\.(html|css|js|cjs|json|md|ts)$/i.test(relative)){
   let content=fs.readFileSync(from,'utf8');
   content=content.replace(/\.webp\b/g,'.svg').replace(/Original fan-inspired illustration · Unofficial ivory ink and lavender spirit archive scene/g,'Neutral geometric decoration · Code-only edition').replace(/Original fan-inspired ([^"']+) illustration/g,'Neutral decorative $1 placeholder').replace(/original fan-inspired illustration/ig,'neutral code-only illustration');
   if(path.basename(relative)==='package.json'){
      const p=JSON.parse(content);assert.ok(p.name.startsWith('@brajesh31-dev/'));delete p.private;
      p.publishConfig={registry:'https://npm.pkg.github.com'};p.repository={...(p.repository||{}),type:'git',url:'https://github.com/brajesh31-dev/bleach-fan-ui.git'};
      // Root developer scripts depend on repository tools; only standalone runtime/examples are shipped.
      delete p.scripts;
      content=JSON.stringify(p,null,2)+'\n';
   }
   fs.writeFileSync(target,content);
 }else fs.copyFileSync(from,target);
}
for(const f of manifest.files)copy(f);copy('package.json');
const edition='# Code-only edition\n\nThis archive contains original software, neutral geometric SVG decoration and the source license notice. Anime fan illustrations and the underlying anime property are not licensed by this distribution. For the unofficial illustrated source see https://github.com/brajesh31-dev/bleach-fan-ui.\n';
for(const folder of ['.',...components.map(c=>c.slug)]){const file=path.join(staged,folder,'README.md');fs.writeFileSync(file,edition+'\n'+fs.readFileSync(file,'utf8'));}
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'bleach-code-pack-'));
const env={...process.env,npm_config_cache:path.join(tmp,'npm-cache'),npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',npm_config_update_notifier:'false'};
function run(cmd,args,cwd){return cp.execFileSync(cmd,args,{cwd,env,encoding:'utf8',stdio:['ignore','pipe','inherit']}).trim();}
let entries=[];
try{
 for(const folder of ['.',...components.map(c=>c.slug)]){
   const p=JSON.parse(fs.readFileSync(path.join(staged,folder,'package.json')));
   assert.equal(p.publishConfig.registry,'https://npm.pkg.github.com');
   const packed=JSON.parse(run('npm',['pack',path.join(staged,folder),'--pack-destination',archives,'--offline','--ignore-scripts','--no-audit','--no-fund','--json'],root))[0];
   const archive=path.join(archives,packed.filename),paths=run('tar',['-tzf',archive],root).split('\n');
   assert.ok(!paths.some(f=>/\.webp$/i.test(f)||/\.env(?:$|\.)|node_modules|\.git\//.test(f)),'Prohibited material in code-only archive');
   assert.ok(paths.includes('package/index.html')&&paths.includes('package/LICENSE'),'Runtime/license missing');
   const install=fs.mkdtempSync(path.join(tmp,'install-'));
   run('npm',['install','--offline','--ignore-scripts','--no-package-lock','--no-audit','--no-fund',archive],install);
   const installed=path.join(install,'node_modules',p.name);
   assert.ok(fs.existsSync(path.join(installed,'index.html')));
   if(folder==='.')for(const c of components)assert.ok(fs.existsSync(path.join(installed,c.slug,c.entry))&&fs.existsSync(path.join(installed,c.slug,c.art.replace(/\.webp$/,'.svg'))));
   else {const c=components.find(m=>m.slug===folder);assert.ok(fs.existsSync(path.join(installed,c.style))&&fs.existsSync(path.join(installed,c.script))&&fs.existsSync(path.join(installed,c.art.replace(/\.webp$/,'.svg'))));}
   const bytes=fs.readFileSync(archive),sha256=crypto.createHash('sha256').update(bytes).digest('hex'),integrity='sha512-'+crypto.createHash('sha512').update(bytes).digest('base64');
   assert.equal(integrity,packed.integrity);
   entries.push({name:p.name,version:p.version,filename:packed.filename,sha256,integrity});
   console.log('Code-only archive validated:',p.name+'@'+p.version);
 }
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
fs.writeFileSync(path.join(archives,'SHA256SUMS'),entries.map(x=>x.sha256+'  '+x.filename).join('\n')+'\n');
fs.writeFileSync(path.join(archives,'packages.json'),JSON.stringify(entries,null,2)+'\n');
console.log(entries.length+' clean, offline code-only packages validated.');
