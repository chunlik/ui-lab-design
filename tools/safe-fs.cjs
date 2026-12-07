'use strict';
// Shared repo-side filesystem helpers: hashing plus symlink-refusing reads,
// writes and walks. Repo tools require this module; the standalone Skill
// bundle copies (tools/skill-template/knowledge.cjs, tools/knowledge-retrieval.cjs)
// intentionally do NOT require it, so they stay self-contained when copied
// into an external Skill bundle.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const blob=b=>crypto.createHash('sha1').update(`blob ${b.length}\0`).update(b).digest('hex');
const safe=p=>typeof p==='string'&&p.length>0&&p.split('/').every(s=>/^[a-zA-Z0-9_.-]+$/.test(s)&&s!=='.'&&s!=='..'&&s.toLowerCase()!=='.git');
function assertNoSymlinks(root,rel=''){
 if(!rel){assert(fs.lstatSync(root).isDirectory()&&!fs.lstatSync(root).isSymbolicLink(),'Not a real directory: '+root);return;}
 let cur=root;
 for(const part of rel.split('/').filter(Boolean)){cur=path.join(cur,part);if(!fs.existsSync(cur))return;assert(!fs.lstatSync(cur).isSymbolicLink(),'Symlink refused: '+cur);}
}
function walk(root,base='',opts={}){
 const skipGit=opts.skipGit??false,checkSafe=opts.checkSafe??true;
 const start=path.join(root,base);
 assert(fs.lstatSync(start).isDirectory()&&!fs.lstatSync(start).isSymbolicLink(),'Not a real directory: '+start);
 const out=[];
 (function visit(rel){
  for(const name of fs.readdirSync(path.join(root,rel)).sort()){
   const p=rel?`${rel}/${name}`:name,full=path.join(root,p),st=fs.lstatSync(full);
   assert(!st.isSymbolicLink(),'Symlink refused: '+p);
   if(st.isDirectory()){if(skipGit&&name==='.git')continue;if(checkSafe)assert(safe(p),'Unsafe path: '+p);visit(p);}
   else{assert(st.isFile(),'Not a regular file: '+p);if(checkSafe)assert(safe(p),'Unsafe path: '+p);out.push(p);}
  }
 })(base);
 return out.sort();
}
function ensureDir(root,rel=''){
 if(!rel){assert(fs.lstatSync(root).isDirectory()&&!fs.lstatSync(root).isSymbolicLink(),'Not a real directory: '+root);return root;}
 let cur=root;
 for(const part of rel.split('/').filter(Boolean)){
  cur=path.join(cur,part);
  if(!fs.existsSync(cur))fs.mkdirSync(cur);
  const st=fs.lstatSync(cur);
  assert(!st.isSymbolicLink(),'Symlink refused: '+cur);
  assert(st.isDirectory(),'Unsafe directory path: '+cur);
 }
 return cur;
}
function readSafe(root,rel){
 assert(safe(rel),'Unsafe path: '+rel);
 assertNoSymlinks(root,rel);
 const full=path.join(root,rel);
 assert(fs.lstatSync(full).isFile(),'Not a file: '+rel);
 return fs.readFileSync(full);
}
function writeSafe(root,rel,data,opts={}){
 if(opts.checkSafe!==false)assert(safe(rel),'Unsafe path: '+rel);
 assertNoSymlinks(root,rel);
 const dir=path.dirname(rel);
 ensureDir(root,dir==='.'?'':dir);
 assertNoSymlinks(root,rel);
 const dst=path.join(root,rel);
 if(fs.existsSync(dst)){
  const st=fs.lstatSync(dst);
  assert(!st.isSymbolicLink(),'Symlink refused: '+dst);
  assert(st.isFile(),'Refuse to overwrite non-file: '+dst);
 }
 fs.writeFileSync(dst,data,{flag:opts.flag||'w',encoding:opts.encoding});
 return dst;
}
module.exports={sha,blob,safe,walk,assertNoSymlinks,ensureDir,readSafe,writeSafe};
