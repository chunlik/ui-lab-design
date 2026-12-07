'use strict';
// Deterministic, private/local export (paged-v1). Authoritative corpus stays in samples/ and tools/.
// All corpus, template and adapter inputs must match committed HEAD blobs; the built bundle
// carries layout:'paged-v1' with renderPages topic pages, workflows, templates and root notices.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict');
const {sha,blob,safe,verify,load,renderPages,WORKFLOWS,TEMPLATES,workflowPath,templatePath}=require('./skill-template/knowledge.cjs');
const ROOT=path.resolve(__dirname,'..');
const NOTICES=['LICENSE','ATTRIBUTION.md','THIRD_PARTY_NOTICES.md'];
const FIXED=[...NOTICES,'samples/registry.js','samples/taxonomy.js','samples/agent-briefs.js','samples/symptoms.json','tools/knowledge-retrieval.cjs'];
const TEMPLATE_ADAPTER=['tools/skill-template/SKILL.md','tools/skill-template/knowledge.cjs','tools/build-skill.cjs'];
const git=(root,...args)=>cp.execFileSync('git',['--no-optional-locks',...args],{cwd:root,encoding:'utf8',maxBuffer:32*1024*1024,stdio:['ignore','pipe','pipe']}).trimEnd();
function raw(root,p){assert(safe(p),'Unsafe path: '+p);let f=root;for(const part of p.split('/')){f=path.join(f,part);assert(!fs.lstatSync(f).isSymbolicLink(),'Source symlink: '+p);}assert(fs.lstatSync(f).isFile(),'Not a file: '+p);return fs.readFileSync(f);}
function destination(root,out){const absolute=path.resolve(out),parent=fs.realpathSync(path.dirname(absolute));assert(fs.statSync(parent).isDirectory(),'Parent must exist');const target=path.join(parent,path.basename(absolute)),rel=path.relative(fs.realpathSync(root),target);assert(rel==='..'||rel.startsWith('..'+path.sep)||path.isAbsolute(rel),'Output must be outside source checkout');assert(!fs.existsSync(target),'Refuse overwrite: '+target);return target;}
function sourcePaths(reg){assert(Array.isArray(reg)&&reg.length===102,'This release supports exactly 102 registered samples');const ids=new Set();for(const r of reg){assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.id)&&!ids.has(r.id),'Invalid or duplicate sample ID');ids.add(r.id);}return [...FIXED,...WORKFLOWS,...TEMPLATES,...reg.flatMap(r=>[`samples/${r.id}/README.md`,`samples/${r.id}/index.html`])].sort();}
function bundlePath(p){
 if(p==='tools/knowledge-retrieval.cjs')return 'scripts/knowledge-retrieval.cjs';
 if(NOTICES.includes(p))return p;
 if(WORKFLOWS.includes(p))return workflowPath(p);
 if(TEMPLATES.includes(p))return templatePath(p);
 return 'references/'+p;
}
function collect(root){
 const head=git(root,'rev-parse','HEAD'),tree=git(root,'rev-parse','HEAD^{tree}');
 assert(/^[a-f0-9]{40}$/.test(head)&&/^[a-f0-9]{40}$/.test(tree),'Invalid Git identity');
 const committed=new Map(git(root,'ls-tree','-rz','HEAD').split('\0').filter(Boolean).map(s=>{const m=/^(\d+) blob ([a-f0-9]{40})\t([\s\S]+)$/.exec(s);assert(m,'Unsupported source tree entry');return [m[3],{mode:m[1],blob:m[2]}];}));
 // All executable corpus inputs must be checked before loading; projection performs existing full-history validation.
 for(const p of [...FIXED,...WORKFLOWS,...TEMPLATES,...TEMPLATE_ADAPTER,'tools/knowledge.cjs','tools/agent-briefs.cjs','prompt-core.js']){const r=committed.get(p);assert(r&&r.mode==='100644'&&blob(raw(root,p))===r.blob,'Uncommitted corpus: '+p);}
 const reg=require(path.join(root,'samples/registry.js')),paths=sourcePaths(reg),sources=Object.create(null);
 for(const p of paths){const r=committed.get(p),b=raw(root,p);assert(r&&r.mode==='100644'&&blob(b)===r.blob,'Uncommitted corpus: '+p);sources[p]={bytes:b,blob:r.blob};}
 const before=git(root,'rev-parse','HEAD');assert.equal(before,head);
 const check=cp.spawnSync(process.execPath,[path.join(root,'tools/knowledge.cjs'),'check'],{cwd:root,encoding:'utf8',timeout:120000,windowsHide:true});
 assert.equal(check.status,0,check.stderr||check.error?.message);assert.match(check.stdout,/KNOWLEDGE_OK 102 records/);
 assert.equal(git(root,'rev-parse','HEAD'),head);for(const p of paths)assert.equal(blob(raw(root,p)),sources[p].blob,'Corpus changed: '+p);
 return {head,tree,sources};
}
// Pure emission from already checked bytes; also used for exact-source fixture tests. No CLI bypass.
function emit(root,out,corpus){
 const target=destination(root,out),{head,tree,sources}=corpus;
 const reg=require(path.join(root,'samples/registry.js')),rows=require(path.join(root,'samples/agent-briefs.js')),tax=require(path.join(root,'samples/taxonomy.js'));
 assert.deepEqual(Object.keys(sources).sort(),sourcePaths(reg));assert.equal(rows.length,102);
 for(const [p,r] of Object.entries(sources))assert.equal(blob(r.bytes),r.blob,p);
 fs.mkdirSync(target);const entries=[];
 function put(rel,b,source){assert(safe(rel));const dst=path.join(target,rel);fs.mkdirSync(path.dirname(dst),{recursive:true});fs.writeFileSync(dst,b,{flag:'wx'});entries.push({path:rel,bytes:b.length,sha256:sha(b),...(source?{sourcePath:source,sourceBlob:sources[source].blob}:{})});}
 put('SKILL.md',raw(root,'tools/skill-template/SKILL.md'));put('scripts/knowledge.cjs',raw(root,'tools/skill-template/knowledge.cjs'));
 for(const p of Object.keys(sources).sort())put(bundlePath(p),sources[p].bytes,p);
 for(const [rel,b] of renderPages(reg,rows,tax,head))put(rel,b);
 entries.sort((a,b)=>a.path===b.path?0:a.path>b.path?1:-1);
 fs.writeFileSync(path.join(target,'manifest.json'),JSON.stringify({schema:1,layout:'paged-v1',skill:'ui-lab',sourceCommit:head,sourceTree:tree,records:reg.length,files:entries},null,2)+'\n',{flag:'wx'});
 const m=verify(target).m;assert.equal(load(target).engine.count,102);
 return {output:target,files:m.files.length+1,records:m.records,sourceCommit:head,sourceTree:tree,manifestSha256:sha(fs.readFileSync(path.join(target,'manifest.json')))};
}
function build(root,out){destination(root,out);return emit(root,out,collect(root));}
if(require.main===module){try{const args=process.argv.slice(2);assert(args.length===1&&args[0].trim(),'Usage: node tools/build-skill.cjs <new external output directory>');console.log('SKILL_BUILT '+JSON.stringify(build(ROOT,args[0])));}catch(e){console.error('SKILL_BUILD_BLOCKED: '+e.message);process.exitCode=1;}}
module.exports={build,emit,collect,sourcePaths,destination,bundlePath};
