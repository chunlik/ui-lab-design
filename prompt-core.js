(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.UILabPrompt=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const LABELS=['Problem','Apply / Avoid','Change','Preserve','Implementation','Acceptance','Reference'];
// Portable by default: no repository or baseline is baked in. Callers that
// want versioned remote links pass opts { repo, base } (base = 40-hex commit);
// omitting them yields clean local references (index.html calls build(row)).
function build(item,lang='request',mode='review',opts={}){
 if(!item||!/^[-a-z0-9]+$/.test(item.id)||!Number.isInteger(item.number)||!['Motion','Visual Design','Interaction'].includes(item.intent)||!/^[a-f0-9]{40}$/.test(item.specBlob)||LABELS.some(k=>typeof item.fields?.[k]!=='string'||!item.fields[k].trim()))throw Error('Missing or invalid pattern data');
 if(!['request','en','zh-Hant','zh-Hans'].includes(lang)||!['review','apply'].includes(mode))throw Error('Invalid prompt option');
 if(item.demoBlob!==undefined&&!/^[a-f0-9]{40}$/.test(item.demoBlob))throw Error('Invalid demo blob');
 if(!opts||typeof opts!=='object'||Array.isArray(opts))throw Error('Invalid prompt option');
 const repo=typeof opts.repo==='string'&&opts.repo.trim()?opts.repo.trim().replace(/\/+$/,''):undefined;
 const base=opts.base;
 if(opts.repo!==undefined&&!repo)throw Error('Invalid prompt option');
 if(base!==undefined&&!/^[a-f0-9]{40}$/.test(base))throw Error('Invalid prompt option');
 const slug=repo&&/^https?:\/\/github\.com\/([^/]+\/[^/]+?)(?:\.git)?$/.test(repo)?repo.match(/^https?:\/\/github\.com\/([^/]+\/[^/]+?)(?:\.git)?$/)[1]:null;
 const blobApi=b=>slug?`https://api.github.com/repos/${slug}/git/blobs/${b}`:null;
 const f=item.fields, p=`samples/${item.id}`, language={request:'Respond in my requested language; otherwise use English.',en:'Respond in English.','zh-Hant':'Respond in Traditional Chinese (Taiwan).','zh-Hans':'Respond in Simplified Chinese.'}[lang];
 const workflow=mode==='review'?'Inspect my actual UI and code. If the issue exists and this pattern fits, prepare one isolated Before/After comparison of my UI, with rationale and acceptance checks. Do not edit production before I approve unless I have already explicitly authorized this specific change. If unsuitable, explain why and stop.':'Inspect my actual UI and code first. If this pattern fits, apply only the explicitly authorized local change; otherwise explain why and stop. Do not treat this prompt as authorization for unrelated changes.';
 const demoApi=item.demoBlob?blobApi(item.demoBlob):null;
 const demoRef=item.demoBlob
   ?`${p}/index.html (open locally in a browser); source at ${demoApi?`${demoApi} (exact Git blob; once published and accessible)`:`exact Git blob ${item.demoBlob}`}`
   :(repo&&base?`${p}/index.html (open locally in a browser); source at ${repo}/blob/${base}/${p}/index.html`
   :(repo?`${p}/index.html (open locally in a browser); source at ${repo}/${p}/index.html`
   :`${p}/index.html (open locally in a browser)`));
 const specApi=blobApi(item.specBlob);
 const specRef=specApi?`${p}/README.md (expected Git blob ${item.specBlob}; exact blob API, once published and accessible: ${specApi})`:`${p}/README.md (expected Git blob ${item.specBlob})`;
 return [`UI-Lab #${String(item.number).padStart(2,'0')} — ${item.name}`,`Product intent: ${item.intent} (gallery kind: ${item.kind})`,'',workflow,'Ask a focused question only if the target or required context is genuinely missing.','',`Problem: ${f.Problem}`,`Apply / Avoid: ${f['Apply / Avoid']}`,`Change: ${f.Change}`,`Preserve: ${f.Preserve}`,`Implementation: ${f.Implementation}`,`Acceptance: ${f.Acceptance}`,'','References (not product requirements):',`- Demo: ${demoRef}`,`- Spec: ${specRef}`,`- ${f.Reference}`,'','Use the embedded brief first; read the detailed spec and current demo for exact parameters or unresolved details. If references are inaccessible, ask for the needed files rather than inventing values. Do not use archival parameters as current requirements. Preserve real data, behavior, design system and accessibility. Do not add demo loops, fake state or unnecessary dependencies.','Report actual checks and limitations; never claim unrun tests passed. Follow target-project Git rules; do not push or publish without authorization.',language].join('\n');
}
return Object.freeze({build,LABELS});
});
