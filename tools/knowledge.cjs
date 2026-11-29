'use strict';
// Local knowledge access. Uses the existing authoritative projection check; no network or model.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {index}=require('./knowledge-retrieval.cjs');
const {check,blob}=require('./agent-briefs.cjs');
const ROOT=path.resolve(__dirname,'..');
function buildFromCheckedRows(root,registry,rows,taxonomy,aliases,{useAliases=true}={}){
 const refs=Object.create(null); const byId=new Map(rows.map(row=>[row.id,row]));
 for(const r of registry){
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.id),'Invalid sample ID');
  const row=byId.get(r.id);assert(row,'Missing checked row '+r.id);
  const dir=path.join(root,'samples',r.id);
  const specBlob=blob(fs.readFileSync(path.join(dir,'README.md'))),demoBlob=blob(fs.readFileSync(path.join(dir,'index.html')));
  assert.equal(specBlob,row.specBlob,'Stale spec: '+r.id);
  assert.equal(demoBlob,row.demoBlob,'Stale demo: '+r.id);
  refs[r.id]={specBlob,demoBlob};
 }
 return index(registry,rows,taxonomy,aliases,refs,{useAliases});
}
function loadKnowledge({useAliases=true}={}){
 const registry=require('../samples/registry.js'),taxonomy=require('../samples/taxonomy.js');
 const aliases=JSON.parse(fs.readFileSync(path.join(ROOT,'samples','symptoms.json'),'utf8'));
 // check() regenerates in memory using real raw bytes from the current snapshot.
 const rows=check(ROOT,registry);
 return buildFromCheckedRows(ROOT,registry,rows,taxonomy,aliases,{useAliases});
}
function parseArgs(args){
 if(args.length===1&&args[0]==='check')return {command:'check'};
 assert(args[0]==='query'&&args.length>=2,'Usage: node tools/knowledge.cjs check | query "problem" [--no-aliases] [--limit 1..5]');
 const query=args[1];assert(typeof query==='string'&&query.length<=500,'Query must be <=500 characters');
 let useAliases=true,limit=3;const seen=new Set();
 for(let i=2;i<args.length;i++){const flag=args[i];assert(!seen.has(flag),'Duplicate option: '+flag);seen.add(flag);
  if(flag==='--no-aliases')useAliases=false;
  else if(flag==='--limit'){assert(/^[1-5]$/.test(args[++i]||''),'Limit must be 1..5');limit=Number(args[i]);}
  else throw Error('Unknown option: '+flag);
 }
 return {command:'query',query,useAliases,limit};
}
if(require.main===module){try{const a=parseArgs(process.argv.slice(2));if(a.command==='check'){const full=loadKnowledge(),basic=loadKnowledge({useAliases:false});assert.equal(full.count,basic.count);console.log('KNOWLEDGE_OK '+full.count+' records');}else{const k=loadKnowledge({useAliases:a.useAliases});console.log(JSON.stringify(k.search(a.query,{limit:a.limit})));}}catch(e){console.error('KNOWLEDGE_BLOCKED: '+e.message);process.exitCode=1;}}
// buildFromCheckedRows is used only after projection validation, including source-reconstruction tests.
module.exports={loadKnowledge,parseArgs,buildFromCheckedRows};
