/* Phase 5B candidate. Local lexical retrieval, not applicability or semantic judgement. */
(function(root){'use strict';
const STOP=new Set('a an the of to for in on at by from into with and or as is are be been being it its this that these those do does did can could would should will may might must have has had not no without very really too more less than every each all some any only when while where how why help please improve ui user users thing things interface design problem issue already'.split(' '));
const norm=v=>String(v??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
function stem(t){if(t.length>5&&t.endsWith('ies'))return t.slice(0,-3)+'y';if(t.length>5&&t.endsWith('ing'))return t.slice(0,-3);if(t.length>4&&t.endsWith('ed'))return t.slice(0,-2);if(t.length>3&&t.endsWith('s')&&!t.endsWith('ss'))return t.slice(0,-1);return t;}
function terms(v){const s=norm(v),a=[];for(const m of s.matchAll(/\p{Script=Han}+|[a-z0-9]+/gu)){const t=m[0];if(/\p{Script=Han}/u.test(t)){for(let i=0;i<t.length-1;i++)a.push(t.slice(i,i+2));}else if(!STOP.has(t)&&t.length>=2&&!/^\d+$/.test(t))a.push(stem(t));}return [...new Set(a)];}
const cmp=(a,b)=>a<b?-1:a>b?1:0;
function positiveApply(t){return String(t).split(/;\s*(?:avoid|do not|prefer|preserve)\b/i)[0];}
function index(reg,briefs,tax,aliases,refs,{useAliases=true}={}){
 if(!Array.isArray(reg)||!Array.isArray(briefs)||reg.length!==briefs.length||!Array.isArray(aliases.rows)||aliases.rows.length!==reg.length)throw Error('Index coverage mismatch');
 const unique=(arr,key)=>{let m=new Map;for(const x of arr){if(m.has(x[key]))throw Error('Duplicate '+key);m.set(x[key],x);}return m;};
 const bs=unique(briefs,'id'),as=unique(aliases.rows,'number'),rs=unique(reg,'number'),ids=unique(reg,'id');
 const docs=reg.map(r=>{const b=bs.get(r.id),a=as.get(r.number),f=b?.fields,ref=refs[r.id];if(!b||b.number!==r.number||!a||!f||!ref||ref.specBlob!==b.specBlob||b.demoBlob&&b.demoBlob!==ref.demoBlob||!/^[a-f0-9]{40}$/.test(ref.demoBlob)||!/^[a-f0-9]{40}$/.test(ref.specBlob)||!/^[-a-z0-9]+$/.test(r.id))throw Error('Bad join: '+r.id);
 const names=[r.id,r.nm,b.name,...r.nm.split(/\s+—\s+/)].map(norm).filter(Boolean);
 const vocabulary=[...a.en,...a['zh-Hant']];if(!vocabulary.length||vocabulary.some(x=>typeof x!=='string'||!x.trim()))throw Error('Invalid alias');const alias=useAliases?vocabulary:[];
 const fields=[['name',names.join(' '),4],['symptom alias',alias.join(' '),4.5],['Problem',f.Problem,4],['Apply (positive portion)',positiveApply(f['Apply / Avoid']),2.2],['Change',f.Change,1.7],['Registry description',r.ds,2.3],['Registry use',r.use,1],['Metadata',[r.topic,tax.TOPICS[r.topic]?.label,...r.tags,...r.tags.map(t=>tax.TAGS[t]?.label),...r.keywords].join(' '),0.8]].map(([name,text,weight])=>({name,text,weight,terms:new Set(terms(text))}));
 return {r,b,ref,names,alias,fields,terms:new Set(fields.flatMap(x=>[...x.terms]))};});
 const df=new Map;for(const d of docs)for(const t of d.terms)df.set(t,(df.get(t)||0)+1);
 const idf=t=>Math.log(1+(docs.length-(df.get(t)||0)+.5)/((df.get(t)||0)+.5));
 function search(query,{limit=3}={}){if(typeof query!=='string'||query.length>500||!Number.isInteger(limit)||limit<1||limit>5)throw Error('Query must be string <=500 characters; limit 1..5');
 const q=norm(query),qt=terms(query);const id=/^\s*#?\s*(\d+)\s*$/.exec(query);let scored=[];const response=(status,candidates)=>({query,status,scope:'retrieval_only',applicability:'NOT_ASSESSED',notice:'Inspect actual UI and read the full specification, including Apply / Avoid, before recommending or editing. No match is acceptable; a candidate is not approval. Scores are lexical, not probabilities.',candidates});
 if(!q)return response('NO_MATCH',[]);
 function result(d,score,matched){return {number:d.r.number,id:d.r.id,title:d.r.nm,intent:d.b.intent,score:Math.round(score*100)/100,matched,problem:d.b.fields.Problem,applyAvoid:d.b.fields['Apply / Avoid'],specPath:`samples/${d.r.id}/README.md`,demoPath:`samples/${d.r.id}/index.html`,specBlob:d.ref.specBlob,demoBlob:d.ref.demoBlob};}
 if(id){const d=docs.find(x=>x.r.number===Number(id[1]));return d?response('EXACT_LOOKUP',[result(d,100,[{field:'number',terms:[id[1]]}])]):response('NO_MATCH',[]);}
 const exact=docs.filter(d=>d.names.includes(q));if(exact.length)return response(exact.length===1?'EXACT_LOOKUP':'AMBIGUOUS',exact.slice(0,limit).map(d=>result(d,100,[{field:'name',terms:[q]}])));
 if(!qt.length)return response('NO_MATCH',[]);
 for(const d of docs){const hits=qt.filter(t=>d.terms.has(t));const strong=hits.filter(t=>(df.get(t)||0)<=docs.length*.3);const aliasesHit=d.alias.filter(a=>{const n=norm(a);return n===q||(n.length>=5&&(' '+q+' ').includes(' '+n+' '))||(n.length>=4&&/\p{Script=Han}/u.test(n)&&q.includes(n));});
 // At least two distinct overlapping terms including a discriminative one, unless an explicit alias matches. Avoid generic one-word guesses.
 if(!aliasesHit.length&&(hits.length<2||!strong.length||hits.length/qt.length<.32))continue;
 let score=0;const matched=[];for(const t of hits){const best=Math.max(...d.fields.filter(f=>f.terms.has(t)).map(f=>f.weight));score+=best*idf(t);}
 score*=.55+.45*hits.length/qt.length;
 if(aliasesHit.length)score+=20+Math.min(10,aliasesHit[0].length/3);
 if(!aliasesHit.length&&score<9)continue;
 if(aliasesHit.length)matched.push({field:'symptom alias phrase',terms:aliasesHit});
 for(const f of d.fields){const h=hits.filter(t=>f.terms.has(t));if(h.length)matched.push({field:f.name,terms:h.slice(0,8)});}
 scored.push(result(d,score,matched.slice(0,4)));}
 scored.sort((a,b)=>b.score-a.score||a.number-b.number);if(!scored.length)return response('NO_MATCH',[]);
 // Keep weak tails out. Ambiguous means multiple close-scoring lexical references, not confidence.
 scored=scored.filter(x=>x.score>=scored[0].score*.48);return response(scored.length>1&&scored[1].score>=scored[0].score*.8?'AMBIGUOUS':'CANDIDATES',scored.slice(0,limit));}
 const derivedIntents=[...new Set(docs.map(d=>d.b.intent).filter(Boolean))].sort(cmp);
 function listDimensions(){
  const tagCount=id=>docs.reduce((n,d)=>n+((d.r.tags||[]).includes(id)?1:0),0);
  const fromTags=group=>Object.keys(tax.TAGS).filter(id=>tax.TAGS[id]?.group===group).sort(cmp).map(id=>({id,label:tax.TAGS[id]?.label,count:tagCount(id)}));
  const topics=Object.keys(tax.TOPICS).sort(cmp).map(id=>({id,label:tax.TOPICS[id]?.label,order:tax.TOPICS[id]?.order,count:docs.reduce((n,d)=>n+(d.r.topic===id?1:0),0)}));
  const intents=derivedIntents.map(id=>({id,count:docs.reduce((n,d)=>n+(d.b.intent===id?1:0),0)}));
  return {components:fromTags('component'),behaviors:fromTags('behavior'),topics,intents};
 }
 function checklist(opts={}){
  if(!opts||typeof opts!=='object'||Array.isArray(opts))throw Error('Checklist options must be an object');
  const allowed=new Set(['component','components','tag','tags','topic','topics','intent','intents','limit']);
  for(const k of Object.keys(opts))if(!allowed.has(k))throw Error('Unknown checklist option: '+k);
  const limit=opts.limit===undefined?10:opts.limit;
  if(!Number.isInteger(limit)||limit<1||limit>25)throw Error('Limit must be an integer 1..25');
  const normMap=ids=>{const m=new Map;for(const id of ids)m.set(norm(id),id);return m;};
  const tagMap=normMap(Object.keys(tax.TAGS)),topicMap=normMap(Object.keys(tax.TOPICS)),intentMap=normMap(derivedIntents);
  const values=(...keys)=>{const out=[];for(const k of keys){const v=opts[k];if(v===undefined)continue;for(const x of(Array.isArray(v)?v:[v])){if(typeof x!=='string'||!x.trim())throw Error('Invalid checklist filter value for '+keys[0]);out.push(x.trim());}}return out;};
  const canon=(raw,map,kind)=>{const id=map.get(norm(raw));if(!id)throw Error('Unknown '+kind+': '+raw);return id;};
  const compRaw=values('component','components'),tagRaw=values('tag','tags'),topicRaw=values('topic','topics'),intentRaw=values('intent','intents');
  if(!compRaw.length&&!tagRaw.length&&!topicRaw.length&&!intentRaw.length)throw Error('Checklist requires at least one filter: component, tag, topic, or intent');
  const components=[...new Set(compRaw.map(v=>{const id=canon(v,tagMap,'component');if(tax.TAGS[id]?.group!=='component')throw Error('Unknown component: '+v+' is not a component tag');return id;}))].sort(cmp);
  const tags=[...new Set(tagRaw.map(v=>canon(v,tagMap,'tag')))].sort(cmp);
  const topics=[...new Set(topicRaw.map(v=>canon(v,topicMap,'topic')))].sort(cmp);
  const intents=[...new Set(intentRaw.map(v=>canon(v,intentMap,'intent')))].sort(cmp);
  const matchedCount=d=>{let n=0;const tagsOf=d.r.tags||[];
   if(components.length){const h=components.filter(id=>tagsOf.includes(id));if(!h.length)return -1;n+=h.length;}
   if(tags.length){const h=tags.filter(id=>tagsOf.includes(id));if(!h.length)return -1;n+=h.length;}
   if(topics.length){if(!topics.includes(d.r.topic))return -1;n+=1;}
   if(intents.length){if(!intents.includes(d.b.intent))return -1;n+=1;}
   return n;};
  const matched=docs.map(d=>({d,n:matchedCount(d)})).filter(x=>x.n>=0);
  matched.sort((a,b)=>b.n-a.n||a.d.r.number-b.d.r.number);
  const totalMatched=matched.length;
  const items=matched.slice(0,limit).map(({d})=>({number:d.r.number,id:d.r.id,title:d.r.nm,intent:d.b.intent,kind:d.b.kind||d.r.kind||'motion',topic:d.r.topic,tags:[...(d.r.tags||[])],problem:d.b.fields.Problem,applyAvoid:d.b.fields['Apply / Avoid'],acceptance:d.b.fields.Acceptance??'',specPath:`samples/${d.r.id}/README.md`,demoPath:`samples/${d.r.id}/index.html`,specBlob:d.ref.specBlob,demoBlob:d.ref.demoBlob}));
  return {scope:'checklist_discovery',applicability:'NOT_ASSESSED',filters:{components,tags,topics,intents},totalMatched,truncated:totalMatched>items.length,notice:'Checklist candidates are discovery-only prompts for inspecting the actual UI. Read full spec including Apply / Avoid before recommending or editing.',items};
 }
 return {search,count:docs.length,checklist,listDimensions};
}
const api={index,terms,norm};if(typeof module==='object'&&module.exports)module.exports=api;else root.UI_LAB_RETRIEVAL=api;
})(globalThis);
