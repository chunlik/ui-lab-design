'use strict';
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process'),assert=require('node:assert/strict');
const {build}=require('./build-skill.cjs'),{walk,sha,blob,verify,load,compactResult,compactChecklist,WORKFLOWS,TEMPLATES}=require('./skill-template/knowledge.cjs');
const root=path.resolve(__dirname,'..');
const NOTICES=['LICENSE','ATTRIBUTION.md','THIRD_PARTY_NOTICES.md'];
function exercise(root,exporter=build){
 const parent=fs.mkdtempSync(path.join(os.tmpdir(),'ui-lab-skill-test-'));console.log('TEST_WORKSPACE='+parent);
 const a=path.join(parent,'ui-lab'),b=path.join(parent,'repeat');
 const first=exporter(root,a);exporter(root,b);
 const reg=require(path.join(root,'samples','registry.js'));
 const pagedPages=walk(a).filter(p=>p.startsWith('references/index/'));
 const bundleFixed=['SKILL.md','scripts/knowledge.cjs','scripts/knowledge-retrieval.cjs',...NOTICES,'references/samples/registry.js','references/samples/taxonomy.js','references/samples/agent-briefs.js','references/samples/symptoms.json'];
 const expectedManifestEntries=bundleFixed.length+reg.length*2+WORKFLOWS.length+TEMPLATES.length+pagedPages.length+1;
 const expectedFiles=expectedManifestEntries+1;
 assert.equal(first.files,expectedFiles);assert.deepEqual(walk(a),walk(b));assert.equal(walk(a).length,expectedFiles);
 for(const p of walk(a))assert.equal(sha(fs.readFileSync(path.join(a,p))),sha(fs.readFileSync(path.join(b,p))),p);
 assert.throws(()=>exporter(root,a));assert.throws(()=>exporter(root,path.join(root,'forbidden-output')));
 const full=load(a),basic=load(a,false);
 assert.equal(full.manifest.layout,'paged-v1');assert.equal(full.manifest.records,reg.length);assert.equal(full.manifest.files.length,expectedManifestEntries);
 for(const p of NOTICES)assert(fs.readFileSync(path.join(a,p)).equals(fs.readFileSync(path.join(root,p))),'notice mismatch: '+p);
 assert.equal(full.engine.count,reg.length);
 for(const r of full.reg)assert.equal(full.engine.search('#'+r.number).candidates[0].id,r.id);
 const cli=(...args)=>cp.spawnSync(process.execPath,[path.join(a,'scripts/knowledge.cjs'),...args],{cwd:parent,env:{...process.env,PATH:''},encoding:'utf8',timeout:30000,windowsHide:true});
 let cliPositive=0;let c=cli('check');assert.equal(c.status,0,c.stderr);assert.match(c.stdout,new RegExp('SKILL_KNOWLEDGE_OK '+reg.length));cliPositive++;
 const queries=['太多卡片','label disappears after typing','#66','a short dropdown already has obvious choices','quantum chromodynamics',''];
 for(const q of queries){for(const [engine,args] of [[full.engine,[]],[basic.engine,['--no-aliases']]]){c=cli('query',q,...args);assert.equal(c.status,0,c.stderr);assert.deepEqual(JSON.parse(c.stdout),engine.search(q));cliPositive++;}}
 for(const q of queries){c=cli('query',q,'--compact');assert.equal(c.status,0,c.stderr);const parsed=JSON.parse(c.stdout);assert.equal(parsed.format,'compact-v1');assert.deepEqual(parsed,compactResult(full.engine.search(q)));cliPositive++;}
 c=cli('query',queries[0],'--no-aliases','--compact');assert.equal(c.status,0,c.stderr);assert.deepEqual(JSON.parse(c.stdout),compactResult(basic.engine.search(queries[0])));cliPositive++;
 c=cli('read-spec','persistent-field-labels');assert.equal(c.status,0,c.stderr);assert.equal(c.stdout,fs.readFileSync(path.join(a,'references/samples/persistent-field-labels/README.md'),'utf8'));cliPositive++;
 assert(walk(a).includes('references/workflows/proactive-audit.md'),'missing proactive-audit workflow');
 c=cli('checklist','--list');assert.equal(c.status,0,c.stderr);{const parsed=JSON.parse(c.stdout);for(const k of ['components','behaviors','topics','intents'])assert(Array.isArray(parsed[k]),'checklist --list missing '+k);assert.deepEqual(parsed,full.engine.listDimensions());}cliPositive++;
 c=cli('checklist','--component','form','--limit','5');assert.equal(c.status,0,c.stderr);assert.deepEqual(JSON.parse(c.stdout),full.engine.checklist({component:['form'],limit:5}));cliPositive++;
 c=cli('checklist','--component','form','--compact');assert.equal(c.status,0,c.stderr);{const parsed=JSON.parse(c.stdout);assert.equal(parsed.format,'compact-v1');assert.equal(parsed.truncated,true);assert.deepEqual(parsed,compactChecklist(full.engine.checklist({component:['form']})));assert.equal(compactChecklist(full.engine.checklist({component:['form']})).truncated,true);}cliPositive++;
 let cliNegative=0;for(const args of [['query','x','--limit','6'],['read-spec','../x'],['query','x','--compact','--compact'],['checklist'],['checklist','--component','nonexistent'],['checklist','--list','--component','form'],['checklist','--component','form','--compact','--compact'],['checklist','--component','form,'],['checklist','--component','form','--limit','0'],['checklist','--component']]){c=cli(...args);assert.equal(c.status,1,args.join(' '));assert.equal(c.stdout,'');cliNegative++;}
 const negative=[];function test(name,mutate){const p=path.join(parent,'negative-'+name);fs.cpSync(a,p,{recursive:true,errorOnExist:true,force:false});mutate(p);assert.throws(()=>verify(p));negative.push(name);}
 test('tampered',p=>fs.appendFileSync(path.join(p,'references/samples/fade-transition/README.md'),'x'));
 test('missing-notice',p=>fs.unlinkSync(path.join(p,'LICENSE')));
 test('missing',p=>fs.unlinkSync(path.join(p,'references/samples/fade-transition/index.html')));
 test('missing-workflow',p=>fs.unlinkSync(path.join(p,'references/workflows/audit.md')));
 test('missing-proactive-audit',p=>fs.unlinkSync(path.join(p,'references/workflows/proactive-audit.md')));
 test('missing-template',p=>fs.unlinkSync(path.join(p,'templates/flow.html')));
 const indexPage=walk(a).find(p=>p.startsWith('references/index/'));assert(indexPage,'missing paged index page');
 test('missing-index-page',p=>fs.unlinkSync(path.join(p,indexPage)));
 test('extra',p=>fs.writeFileSync(path.join(p,'extra.txt'),'x'));
 for(const name of ['traversal','duplicate','wrong-blob'])test(name,p=>{const f=path.join(p,'manifest.json'),j=JSON.parse(fs.readFileSync(f));if(name==='traversal')j.files[0].path='../x';else if(name==='duplicate')j.files.push(j.files[0]);else j.files.find(x=>x.sourceBlob).sourceBlob='0'.repeat(40);fs.writeFileSync(f,JSON.stringify(j));});
 let symlink='NOT_RUN';const sp=path.join(parent,'negative-symlink');fs.cpSync(a,sp,{recursive:true,errorOnExist:true,force:false});try{fs.symlinkSync(a,path.join(sp,'escape'),'junction');}catch(e){symlink='NOT_RUN: '+e.code;}if(fs.existsSync(path.join(sp,'escape'))){assert.throws(()=>verify(sp));symlink='PASS';}
 const ep=path.join(parent,'negative-empty-demo');fs.cpSync(a,ep,{recursive:true,errorOnExist:true,force:false});
 {const bf=path.join(ep,'references/samples/agent-briefs.js');const resolved=require.resolve(bf);delete require.cache[resolved];const rowsEp=require(resolved);rowsEp[0].demoBlob='';const rendered='// GENERATED by node tools/agent-briefs.cjs generate; do not edit.\n(function(root){\n  const rows = '+JSON.stringify(rowsEp,null,2)+';\n  if (typeof module === "object" && module.exports) module.exports = rows;\n  else root.UI_LAB_AGENT_BRIEFS = rows;\n})(globalThis);\n';fs.writeFileSync(bf,rendered);const bytes=Buffer.from(rendered,'utf8');const mf=path.join(ep,'manifest.json'),j=JSON.parse(fs.readFileSync(mf,'utf8'));const entry=j.files.find(x=>x.path==='references/samples/agent-briefs.js');entry.bytes=bytes.length;entry.sha256=sha(bytes);entry.sourceBlob=blob(bytes);fs.writeFileSync(mf,JSON.stringify(j,null,2)+'\n');assert.throws(()=>load(ep),/Brief identity mismatch/);}
 assert(pagedPages.length>0,'missing paged index page');
 const indexLinks=[...fs.readFileSync(path.join(a,'references/INDEX.md'),'utf8').matchAll(/\]\((index\/[^)]+)\)/g)].map(x=>x[1]);
 assert.equal(indexLinks.length,pagedPages.length);for(const p of indexLinks)assert(fs.statSync(path.join(a,'references',p)).isFile(),'index link: '+p);
 const sampleLinks=[];for(const p of pagedPages){for(const m of fs.readFileSync(path.join(a,p),'utf8').matchAll(/\]\(\.\.\/samples\/([^)]+)\)/g))sampleLinks.push(m[1]);}
 assert.equal(sampleLinks.length,reg.length*2);for(const p of sampleLinks)assert(fs.statSync(path.join(a,'references/samples',p)).isFile(),'sample link: '+p);
 return {files:expectedFiles,records:reg.length,layout:'paged-v1',deterministic:true,exactLookups:reg.length,cliPositive,cliNegative,outputRejections:2,negative,symlink,manualLinks:reg.length*2,pagedIndexPages:pagedPages.length,workspace:parent,skill:first};
}
if(require.main===module){try{console.log('SKILL_TEST_OK '+JSON.stringify(exercise(root)));}catch(e){console.error('SKILL_TEST_BLOCKED: '+e.stack);process.exitCode=1;}}
module.exports={exercise};
