'use strict';
// Used only by the explicit manual publisher workflow; no local invocation is needed for development.
const path=require('node:path'),fs=require('node:fs'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
assert.equal(process.env.GITHUB_ACTIONS,'true','Registry publication is only allowed in the manual CI job.');
assert.equal(process.env.GITHUB_REF,'refs/heads/main');assert.ok(process.env.NODE_AUTH_TOKEN,'GitHub token missing');
const archives=path.resolve(process.argv[2]||'dist/code-only/archives');
const entries=JSON.parse(fs.readFileSync(path.join(archives,'packages.json')));
const registry='https://npm.pkg.github.com';
for(const item of entries){
  assert.ok(item.name.startsWith('@brajesh31-dev/'));assert.match(item.filename,/^[a-z\d-]+-\d+\.\d+\.\d+\.tgz$/);
  const f=path.join(archives,item.filename),actual='sha512-'+crypto.createHash('sha512').update(fs.readFileSync(f)).digest('base64');assert.equal(actual,item.integrity,'Artifact changed');
  const spec=item.name+'@'+item.version;
  const query=cp.spawnSync('npm',['view',spec,'dist.integrity','--json','--registry='+registry],{encoding:'utf8',env:process.env});
  if(query.status===0){
    let existing;try{existing=JSON.parse(query.stdout)}catch{throw new Error('Could not interpret registry integrity for '+spec);}
    if(existing===item.integrity){console.log('Already published (matching integrity):', spec);continue;}
    throw new Error('Existing version differs: '+spec+'. Never overwrite an existing version.');
  }
  const errorOutput=query.stdout+'\n'+query.stderr;
  if(!/E404\b|404 Not Found/i.test(errorOutput))throw new Error('Registry lookup failed for '+spec+'; inspect authentication/network without retrying a publish.');
  const result=cp.spawnSync('npm',['publish',f,'--registry='+registry,'--ignore-scripts'],{stdio:'inherit',env:process.env});
  if(result.status!==0)throw new Error('Publication failed for '+spec+'; inspect registry state before a retry.');
  const verified=cp.spawnSync('npm',['view',spec,'dist.integrity','--json','--registry='+registry],{encoding:'utf8',env:process.env});
  if(verified.status!==0||JSON.parse(verified.stdout)!==item.integrity)throw new Error('Publication needs registry verification for '+spec);
  console.log('Verified registry integrity:',spec);
}
