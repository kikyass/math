/* Source-data figure studio: renders audit workbook tables, not original Google Sheets chart art. */
(()=>{
'use strict';
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=['#63e3c4','#80afff','#c9a7ff','#efbb79','#f89191','#88dbfa'];
const fmt=n=>Number.isFinite(n)?(Math.abs(n)>=1e5||Math.abs(n)>0&&Math.abs(n)<1e-4?n.toExponential(3):Number(n.toPrecision(6)).toLocaleString('en-US',{maximumFractionDigits:6})):'—';
const norm=(v,mode)=>mode==='symlog'?Math.sign(v)*Math.log10(1+Math.abs(v)):mode==='log'?v>0?Math.log10(v):NaN:v;
function dl(name,contents,type){let b=new Blob([contents],{type});let u=URL.createObjectURL(b);let a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),500)}
function svgFor(f,selected,mode,limit){
 const W=950,H=430,L=82,R=28,T=33,B=57,available=f.rows.slice(0,limit);
 let datasets=f.series.map((name,k)=>({name,color:C[k%C.length],pts:available.map(row=>[row[0],row[k+1]]).filter(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&Number.isFinite(norm(y,mode)))})).filter((s,k)=>selected.has(f.series.indexOf(s.name)));
 let all=datasets.flatMap(d=>d.pts.map(([x,y])=>[x,norm(y,mode)]));
 if(!all.length)return {svg:`<div class="notice amber">No valid data in this scale. Use linear or a sign-preserving scale for zero or negative values.</div>`,count:0};
 let xs=all.map(a=>a[0]),ys=all.map(a=>a[1]);let xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys);
 if(xmin===xmax){xmin-=1;xmax+=1}if(ymin===ymax){ymin-=1;ymax+=1}
 const xpad=(xmax-xmin)*.025,ypad=(ymax-ymin)*.075;xmin-=xpad;xmax+=xpad;ymin-=ypad;ymax+=ypad;
 const sx=x=>L+(x-xmin)/(xmax-xmin)*(W-L-R),sy=y=>T+(1-(norm(y,mode)-ymin)/(ymax-ymin))*(H-T-B);
 let elements=`<svg id="figure-render" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Source-table plot: ${E(f.title)}" style="width:100%;height:auto;display:block"><rect width="${W}" height="${H}" fill="#112034" rx="12"/>`;
 for(let i=0;i<=5;i++){
  let ty=T+(H-T-B)*i/5,v=ymax+(ymin-ymax)*i/5;
  elements+=`<line x1="${L}" y1="${ty}" x2="${W-R}" y2="${ty}" stroke="#294057" stroke-width="1"/>`;
  elements+=`<text x="${L-13}" y="${ty+4}" font-size="12" text-anchor="end" fill="#9ab0c7">${E(fmt(mode==='linear'?v:mode==='log'?10**v:Math.sign(v)*(10**Math.abs(v)-1)))}</text>`;
 }
 for(let i=0;i<=6;i++){
  const px=L+(W-L-R)*i/6,v=xmin+(xmax-xmin)*i/6;
  elements+=`<text x="${px}" y="${H-27}" font-size="12" text-anchor="middle" fill="#9ab0c7">${E(fmt(v))}</text>`;
 }
 elements+=`<text x="${(L+W-R)/2}" y="${H-7}" text-anchor="middle" font-size="12" fill="#b3c5d7">${E(f.xLabel)}</text>`;
 elements+=`<text x="19" y="${(H-T-B)/2+T}" text-anchor="middle" font-size="12" fill="#b3c5d7" transform="rotate(-90 19 ${(H-T-B)/2+T})">${E(mode==='linear'?f.unit:mode==='log'?f.unit+' (log-spaced)':f.unit+' (signed-log spacing)')}</text>`;
 let pointsCount=0;
 for(const d of datasets){
  let path='',prev=false;
  for(const [x,y] of d.pts){const px=sx(x),py=sy(y);path+=(prev?' L':' M')+px.toFixed(2)+' '+py.toFixed(2);prev=true;}
  elements+=`<path d="${path}" fill="none" stroke="${d.color}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;
  if(d.pts.length<200)for(const [x,y] of d.pts){pointsCount++;elements+=`<circle cx="${sx(x)}" cy="${sy(y)}" r="3.7" fill="${d.color}"><title>${E(d.name)} — ${E(f.xLabel)}=${E(fmt(x))}, y=${E(fmt(y))}</title></circle>`}
  else pointsCount+=d.pts.length;
 }
 elements+=`</svg>`;
 return {svg:elements,count:pointsCount};
}
async function render(main,params){
 let figures=await window.ResearchAtlas.data('graph-series');let id=params.get('figure')||figures[0].id;
 if(!figures.some(f=>f.id===id))id=figures[0].id;
 let f=figures.find(f=>f.id===id);
 main.innerHTML=`<div class="page-head"><div><div class="eyebrow">GRAPH AUDIT / DIGITIZED SOURCE TABLES</div><h1 class="page-title">Figure Studio</h1><p class="page-subtitle">Explore ${figures.length} reproducible plots of numeric series extracted from the graph audit workbook. Adjust visible columns and axes; download the exact displayed source values.</p></div><div class="page-actions"><a class="button secondary" href="#/graphs">Original Chart Registry ↗</a></div></div>
 <div class="notice amber"><strong>Reconstruction boundary:</strong> These are newly plotted figures from the exported numerical audit tables. They are <strong>not</strong> pixel-for-pixel copies of native Google Sheets charts or complete original chart data. Original workbook cells and scientific labels remain unchanged.</div>
 <div class="figure-layout"><aside class="figure-list-panel"><label class="mini-label" for="figure-search">FIND SOURCE SERIES</label><input id="figure-search" type="search" placeholder="Search phi, beta, calculus…" class="figure-search"/><div id="figure-list" class="figure-picker"></div></aside>
 <section class="figure-detail"><div class="panel panel-padded"><div class="figure-topline"><div><div class="panel-label">AUDIT SOURCE SERIES · ${E(f.tab)}</div><h2 class="figure-title">${E(f.title)}</h2><p class="page-subtitle">${E(f.summary)}</p></div><span class="badge purple">${E(f.rows.length)} data rows</span></div>
 <div class="formula-block">${E(f.equation)}</div><p class="figure-evidence">Scientific status: ${E(f.evidence)}.</p>
 <div class="figure-controls"><label><span>Y-axis treatment</span><select id="figure-mode"><option value="linear">Linear · original values</option><option value="symlog">Signed log · display transform</option><option value="log">Log10 · positive values</option></select></label><label><span>Rows included <strong id="figure-row-label">${f.rows.length}</strong></span><input type="range" id="figure-limit" min="2" max="${Math.max(2,f.rows.length)}" value="${f.rows.length}"/></label></div>
 <div id="figure-series" class="figure-series"></div><div id="figure-plot" class="figure-plot"></div><div class="figure-data-wrap"><div class="mini-label">SOURCE NUMERICAL DATA · VISIBLE SERIES / FIRST 12 ROWS</div><div id="figure-data-preview" class="figure-data-preview"></div></div>
 <div class="figure-actions"><a class="button secondary" href="${E(f.sourceUrl)}" target="_blank" rel="noopener noreferrer">Open Exact Audit Tab ↗</a><button class="button secondary" id="figure-csv">Export CSV ↓</button><button class="button secondary" id="figure-svg">Export SVG ↓</button></div>
 <div class="figure-source"><strong>Provenance</strong><p>${E(f.sourceSpreadsheet)} · ${E(f.sourceRange)}. ${E(f.source_kind)}. All values are sourced from the read-only export; renderer computations only change presentation.</p></div></div></section></div>`;
 const list=main.querySelector('#figure-list'),search=main.querySelector('#figure-search'),series=main.querySelector('#figure-series'),plot=main.querySelector('#figure-plot'),mode=main.querySelector('#figure-mode'),limit=main.querySelector('#figure-limit');
 function drawList(){let term=search.value.trim().toLowerCase();list.innerHTML=figures.filter(x=>(x.title+' '+x.tab+' '+x.summary).toLowerCase().includes(term)).map(x=>`<a href="#/figures?figure=${encodeURIComponent(x.id)}" class="figure-option ${x.id===f.id?'selected':''}"><span class="mini-label">${E(x.tab)}</span><strong>${E(x.title)}</strong><span>${x.rows.length} rows · ${x.series.length} series</span></a>`).join('')||'<p class="muted-text">No matching figure.</p>'}
 let selected=new Set(f.primary||f.series.map((_,i)=>i));function repaint(){let n=Number(limit.value);main.querySelector('#figure-row-label').textContent=n;plot.innerHTML=svgFor(f,selected,mode.value,n).svg;series.querySelectorAll('input').forEach(x=>x.checked=selected.has(+x.value));let ix=[...selected].sort((a,b)=>a-b);main.querySelector('#figure-data-preview').innerHTML='<table><thead><tr><th>'+E(f.xLabel)+'</th>'+ix.map(i=>'<th>'+E(f.series[i])+'</th>').join('')+'</tr></thead><tbody>'+f.rows.slice(0,Math.min(n,12)).map(r=>'<tr><td>'+E(String(r[0]))+'</td>'+ix.map(i=>'<td>'+E(r[i+1]===null?'—':String(r[i+1]))+'</td>').join('')+'</tr>').join('')+'</tbody></table>'} 
 series.innerHTML=f.series.map((s,i)=>`<label class="series-toggle"><input type="checkbox" data-series="${i}" value="${i}" ${selected.has(i)?'checked':''}/><i style="background:${C[i%C.length]}"></i><span>${E(s)}</span></label>`).join('');
 series.querySelectorAll('input').forEach(el=>el.addEventListener('change',()=>{if(el.checked)selected.add(+el.value);else if(selected.size>1)selected.delete(+el.value);repaint()}));
 [mode,limit].forEach(el=>el.addEventListener('input',repaint));search.addEventListener('input',drawList);
 main.querySelector('#figure-csv').addEventListener('click',()=>{let cols=[...selected].sort((a,b)=>a-b);let csv=[['x',...cols.map(i=>f.series[i])].map(s=>'"'+String(s).replaceAll('"','""')+'"').join(',')];for(const row of f.rows.slice(0,+limit.value))csv.push([row[0],...cols.map(i=>row[i+1]??'')].join(','));dl(f.id+'-audit-data.csv',csv.join('\r\n'),'text/csv;charset=utf-8')});
 main.querySelector('#figure-svg').addEventListener('click',()=>{let svg=plot.querySelector('svg');if(svg)dl(f.id+'-research-figure.svg',svg.outerHTML,'image/svg+xml;charset=utf-8')});
 drawList();repaint();
}
window.ResearchFigures={render,svgFor};
})();

