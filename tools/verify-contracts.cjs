'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),catalog=require('../catalog.json');
const entries=catalog.components;
assert.equal(entries.length,25);
assert.equal(new Set(entries.map(c=>c.slug)).size,entries.length);
assert.equal(new Set(entries.map(c=>c.package)).size,entries.length);
const photos=new Set();
for(const c of entries){
  const base=path.join(root,c.slug),m=JSON.parse(fs.readFileSync(path.join(base,'component.json')));
  assert.deepEqual(m,c);
  const bytes=fs.readFileSync(path.join(base,c.art));const digest=require('node:crypto').createHash('sha256').update(bytes).digest('hex');
  assert.ok(!photos.has(digest),'duplicate original component art '+c.slug);photos.add(digest);
}
assert.equal(photos.size,25);
const cases=entries.map(c=>path.join(root,c.slug,c.staticTest));
const result=spawnSync(process.execPath,['--test',...cases],{stdio:'inherit'});
if(result.status!==0)process.exit(result.status||1);
console.log('All '+cases.length+' component static contract tests passed.');
