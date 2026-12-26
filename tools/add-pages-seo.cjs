'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const out = path.resolve(process.argv[2] || '_site');
const site = 'https://brajesh31-dev.github.io/bleach-fan-ui/';
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '../package.json')));
const controls = manifest.files.filter(x => fs.existsSync(path.join(__dirname,'..',x,'package.json')));
assert.equal(controls.length,25);
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const urls=[];
for (const slug of ['',...controls,...controls.map(s=>s+'/examples')]) {
  const file=path.join(out,slug,'index.html'), canonical=site+(slug?slug+'/':'');
  const original=fs.readFileSync(file,'utf8');
  assert(!/rel=["']canonical["']/i.test(original),'duplicate canonical metadata '+slug);
  const title=original.match(/<title>([^<]+)<\/title>/i)?.[1];
  const sourceDescription=original.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1];
  const description=sourceDescription||(!slug?'25 interactive archive, paper craft, garden, school and decorative design controls in an unofficial illustrated gallery.':'Interactive Bleach Fan UI developer example: '+slug.split('/')[0].replaceAll('-',' ')+'. Fictional local interface; no real bookings or external actions.');
  assert(title && description, 'missing source title/description '+slug);
  const metadata=[
    ...(!sourceDescription?['<meta name="description" content="'+esc(description)+'">']:[]),
    '<link rel="canonical" href="'+canonical+'">',
    '<meta property="og:type" content="website">',
    '<meta property="og:url" content="'+canonical+'">',
    '<meta property="og:title" content="'+esc(title)+'">',
    '<meta property="og:description" content="'+esc(description)+'">',
    '<meta name="twitter:card" content="summary">'
  ].join('\n');
  const updated=original.replace('</head>',metadata+'\n</head>');
  assert.notEqual(updated,original);
  assert.equal(updated.slice(updated.indexOf('<body')),original.slice(original.indexOf('<body')));
  fs.writeFileSync(file,updated);urls.push(canonical);
}
assert.equal(new Set(urls).size,51);
fs.writeFileSync(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'  <url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n');
fs.writeFileSync(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+site+'sitemap.xml\n');
fs.writeFileSync(path.join(out,'404.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page not found | Bleach Fan UI</title></head><body><main><h1>Page not found</h1><p><a href="'+site+'">Return to the gallery</a></p></main></body></html>\n');
console.log('51 canonical routes, sitemap, robots and noindex 404; original page bodies unchanged.');
