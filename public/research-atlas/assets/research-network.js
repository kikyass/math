/* Source-link explorer: associations are historical index claims, not independent proofs. */
(()=>{
'use strict';
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const idx=n=>'M'+String(n).padStart(4,'0');
const MASTER_ASSOC='https://docs.google.com/spreadsheets/d/1G6n0K36MF7uvAtsXb6rWCOPzeVVt-wCPWV820ExnIng/edit#gid=900009301';
let cached=null;
function relatedIds(src){
 const text=String(src||''),out=[];
 for(const match of text.matchAll(/\bM\s*0*(\d{1,5})(?:\s*[–—-]\s*M?\s*0*(\d{1,5}))?\b/gi)){
   const a=+match[1],b=match[2]?+match[2]:a;
   if(a>0&&a<=4616&&b>=a&&b-a<=60){for(let n=a;n<=b;n++)out.push(idx(n))}
   else if(a>0&&a<=4616)out.push(idx(a));
 }
 return [...new Set(out)];
}
async function getGraph(){
 if(cached)return cached;
 const [d,a]=await Promise.all([window.ResearchAtlas.data('discoveries'),window.ResearchAtlas.data('associations')]);
 const byId=new Map(d.map(r=>[r.id,r])),relations=new Map(),edgeMap=new Map(),assoc=[];
 for(const arow of a){const ids=relatedIds(arow.raw?.['Discovery IDs']).filter(i=>byId.has(i));const obj={...arow,ids};assoc.push(obj);
  for(const id of ids){if(!relations.has(id))relations.set(id,[]);relations.get(id).push(obj)}
  for(let k=0;k<ids.length;k++)for(let l=k+1;l<ids.length;l++){const x=ids[k],y=ids[l];if(!edgeMap.has(x))edgeMap.set(x,new Set());if(!edgeMap.has(y))edgeMap.set(y,new Set());edgeMap.get(x).add(y);edgeMap.get(y).add(x)}
 }
 cached={byId,assoc,relations,edgeMap};return cached;
}
function drawGraph(g,root,depth){
 const neighbors=[...(g.edgeMap.get(root)||[])].sort((a,b)=>(g.edgeMap.get(b)?.size||0)-(g.edgeMap.get(a)?.size||0));
 const direct=neighbors.slice(0,24),directSet=new Set(direct),second=[];
 if(depth>=2){
  let seen=new Set([root,...direct]);
  for(const u of direct){for(const v of [...(g.edgeMap.get(u)||[])].sort()){if(!seen.has(v)){seen.add(v);second.push({v,parent:u})}if(second.length>=36)break}if(second.length>=36)break}
 }
 const pos=new Map([[root,{x:550,y:315}]]);const angle=(i,n)=>-Math.PI/2+2*Math.PI*i/Math.max(1,n);
 direct.forEach((d,i)=>{let a=angle(i,direct.length);pos.set(d,{x:550+181*Math.cos(a),y:315+181*Math.sin(a)})});
 second.forEach((v,i)=>{let a=angle(i,second.length);pos.set(v.v,{x:550+284*Math.cos(a),y:315+284*Math.sin(a)})});
 let s='<svg class="net-svg" viewBox="0 0 1100 630" role="img" aria-label="Discovery association neighborhood graph with central root, first-hop records and second-hop records">';
 for(const d of direct){let p=pos.get(d);s+=`<line x1="550" y1="315" x2="${p.x}" y2="${p.y}" stroke="#3c7283" stroke-width="1.4"/>`}
 for(const d of second){let p=pos.get(d.v),a=pos.get(d.parent);s+=`<line x1="${p.x}" y1="${p.y}" x2="${a.x}" y2="${a.y}" stroke="#53628b" stroke-opacity=".58" stroke-width="1.1"/>`}
 function node(id,tier){let p=pos.get(id),r=g.byId.get(id),col=tier===0?'#63e3c4':tier===1?'#8ebeff':'#b4a0e9',size=tier===0?38:tier===1?29:24;
  return `<g role="button" tabindex="0" data-node="${E(id)}" aria-label="Focus on ${E(id)}, ${E(r?.title||'discovery')}"><circle cx="${p.x}" cy="${p.y}" r="${size}" fill="#152638" stroke="${col}" stroke-width="${tier===0?3:1.7}"/><text x="${p.x}" y="${p.y+5}" font-size="${tier===2?12:14}" font-weight="700" fill="#edf6ff" text-anchor="middle">${E(id)}</text><title>${E(id)} · ${E((r?.title||'').slice(0,110))}</title></g>`}
 for(const d of second)s+=node(d.v,2);for(const d of direct)s+=node(d,1);s+=node(root,0);s+='</svg>';
 return {svg:s,direct,second,hiddenDirect:Math.max(0,neighbors.length-direct.length)};
}
function citation(r){let s=r.raw?.['Scientific status']||r.classification||'Unclassified',lbl=String(s).toLowerCase();let color=/exact|theorem|identity|established/.test(lbl)?'mint':/warning|incomplete|counterexample|error|failure|bug/.test(lbl)?'red':'amber';return `<span class="badge ${color}" title="Source-reported; not independently proven">${E(String(s).slice(0,65))}</span>`}
async function render(main,params){
 const g=await getGraph(),initial=params.get('id')||'M0230',depth=Math.max(1,Math.min(2,+(params.get('depth')||2)));
 let root=g.byId.has(initial)?initial:'M0230',r=g.byId.get(root),neighborhood=drawGraph(g,root,depth),refs=g.relations.get(root)||[];
 main.innerHTML=`<div class="page-head"><div><div class="eyebrow">CROSS-SHEET RESEARCH / SOURCE-LINKED ASSOCIATIONS</div><h1 class="page-title">Discovery Relationship Explorer</h1><p class="page-subtitle">Trace indexed connections between research records, jump to original source spreadsheets, and open a record's evidence and local review notes.</p></div><div class="page-actions"><a href="#/associations" class="button secondary">Open Association Ledger ↗</a></div></div>
 <div class="network-stats"><div><span>Indexed discoveries</span><strong>${g.byId.size.toLocaleString()}</strong></div><div><span>Association records</span><strong>${g.assoc.length.toLocaleString()}</strong></div><div><span>Referenced discovery IDs</span><strong>${g.relations.size.toLocaleString()}</strong></div><div><span>Unreferenced in this ledger</span><strong>${(g.byId.size-g.relations.size).toLocaleString()}</strong></div></div>
 <div class="notice">Connections are transcribed from the master index's <em>Cross-Sheet Connections</em> tab, including notation such as M834–M838 expanded to individual IDs. A connection is a research association, not a proof of scientific causation, discovery priority, or theorem equivalence.</div>
 <div class="network-tools"><label class="network-lookup-label" for="network-lookup">Discovery ID / title</label><input id="network-lookup" value="${E(root)}" placeholder="M0230, Fibonacci, Vesica…"/><button class="button primary" id="network-focus">Explore Network</button><label class="network-lookup-label" for="network-depth">Hops</label><select id="network-depth" class="select-control"><option value="1" ${depth===1?'selected':''}>1 hop</option><option value="2" ${depth===2?'selected':''}>2 hops</option></select><button id="network-export" class="button secondary">Export Connections CSV ↓</button></div>
 <div id="network-suggestions"></div>
 <div class="network-columns"><div class="panel panel-padded"><div class="panel-head"><div><span class="panel-label">RELATIONSHIP MAP · ${E(root)}</span><h2 class="network-title">${E(r.title)}</h2></div><button class="button small secondary" id="network-open">View Full Record ↗</button></div><p class="muted-text">${E(r.topic)} · ${E(r.investigation)} · ${neighborhood.direct.length} displayed direct neighbors${neighborhood.hiddenDirect?` (${neighborhood.hiddenDirect} more not drawn)`:''}${depth===2?` · ${neighborhood.second.length} second-hop records`:''}.</p><div id="network-svg">${neighborhood.svg}</div><div class="network-legend"><span><i style="background:#63e3c4"></i>Selected record</span><span><i style="background:#8ebeff"></i>Direct connection</span><span><i style="background:#b4a0e9"></i>Second-hop connection</span></div></div>
 <aside class="network-side"><section class="panel panel-padded"><div class="panel-label">SOURCE & EVIDENCE</div><h3>${E(root)} · Research Record</h3><p class="figure-evidence">${E(r.classification)}</p><div class="formula-block">${E(r.formula||r.title||'No formula indexed')}</div><p>${E((r.limits||'').slice(0,330))}</p><a class="button secondary" href="${E(r.sourceUrl||r.indexUrl)}" target="_blank" rel="noopener noreferrer">Original Source ↗</a></section><section class="panel panel-padded"><div class="panel-label">ASSOCIATION COVERAGE</div><strong class="network-big">${refs.length.toLocaleString()}</strong><p>Cross-sheet association entries explicitly reference this discovery ID, including ranged references. Some entries list several related IDs.</p><a class="text-link" target="_blank" rel="noopener noreferrer" href="${MASTER_ASSOC}">Original association tab ↗</a></section></aside></div>
 <div class="section-title">Indexed Association Evidence <span class="dim">/ ${refs.length} entries</span></div>
 <div class="panel panel-padded" id="network-associations">${refs.length?refs.slice(0,80).map(a=>`<article class="relation-card"><div class="relation-head"><strong>${E(a.id)}</strong>${citation(a)}</div><p>${E((a.raw?.['Shared relationship']||a.title||'No relationship description provided').slice(0,490))}</p><div class="relation-meta">${E(a.raw?.['Research opportunity']||'Source-linked research association')}</div><div class="relation-links">${a.ids.map(id=>`<button class="text-link" type="button" data-root="${E(id)}">${E(id)}</button>`).join('')}<button class="text-link" type="button" data-open-assoc="${E(a.id)}">View Source Row ↗</button></div></article>`).join(''):'<div class="empty-state"><strong>No explicit link in this ledger</strong>This record remains in the full discoveries index; no connection in the current extracted ledger does not rule out other relationships.</div>'}</div>`;
 const lookup=main.querySelector('#network-lookup'),suggest=main.querySelector('#network-suggestions'),dep=main.querySelector('#network-depth');
 function nav(id){location.hash='#/network?id='+encodeURIComponent(id)+'&depth='+dep.value;}
 function lookupRoot(){let s=lookup.value.trim(),match=s.match(/^M?0*(\d{1,4})$/i);if(match){let n=+match[1],id=idx(n);if(g.byId.has(id)){nav(id);return}}
  const m=s.match(/\bM\s*0*(\d{1,4})\b/i);if(m&&g.byId.has(idx(+m[1]))){nav(idx(+m[1]));return}
  let matches=[...g.byId.values()].filter(r=>(r.title+' '+r.topic+' '+r.id).toLowerCase().includes(s.toLowerCase())).slice(0,10);
  if(!s||!matches.length){suggest.innerHTML='<div class="notice amber">No matching indexed research record. Try M0230 or a topic term.</div>';return}
  suggest.innerHTML='<div class="network-match-list"><span class="mini-label">SELECT MATCHING RESEARCH RECORD</span>'+matches.map(r=>`<button class="network-match" data-root="${E(r.id)}"><strong>${E(r.id)}</strong><span>${E(r.title)}</span></button>`).join('')+'</div>';wireLinks(suggest)
 }
 function wireLinks(rootElement){rootElement.querySelectorAll('[data-root],[data-node]').forEach(el=>{let id=el.dataset.root||el.dataset.node;el.addEventListener('click',()=>nav(id));if(el.dataset.node)el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();nav(id)}})});
 rootElement.querySelectorAll('[data-open-assoc]').forEach(el=>el.onclick=()=>window.ResearchAtlas.openRecord(el.dataset.openAssoc));}
 main.querySelector('#network-focus').onclick=lookupRoot;lookup.onkeydown=e=>{if(e.key==='Enter')lookupRoot()};dep.onchange=()=>nav(root);main.querySelector('#network-open').onclick=()=>window.ResearchAtlas.openRecord(root);
 main.querySelector('#network-export').onclick=()=>{let lines=[['Association ID','Referenced discovery IDs','Source scientific status','Shared relationship','Research opportunity','Source URL'].map(s=>'"'+s+'"').join(',')];for(const a of refs){lines.push([a.id,a.ids.join('; '),a.raw?.['Scientific status'],a.raw?.['Shared relationship'],a.raw?.['Research opportunity'],MASTER_ASSOC].map(v=>'"'+String(v||'').replaceAll('"','""')+'"').join(','))}let b=new Blob([lines.join('\r\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(b),a=document.createElement('a');a.href=url;a.download=root+'-research-links.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),500)};
 wireLinks(main.querySelector('#network-associations'));wireLinks(main.querySelector('#network-svg'));
}
window.ResearchNetwork={render,relatedIds,getGraph};
})();

