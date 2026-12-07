/* Reproducible independent finite checks and exact counterexamples for research claims. */
(()=>{
'use strict';
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MASTER='https://docs.google.com/spreadsheets/d/1G6n0K36MF7uvAtsXb6rWCOPzeVVt-wCPWV820ExnIng/edit';
const GRAPH='https://docs.google.com/spreadsheets/d/1AsgefwEsSJtcmf5efzKubD3g-IG5UbsEPxbY-H0cFdU/edit#gid=701001505';
const verdicts={identity:{label:'EXACT IDENTITY · FINITE CHECK',color:'mint'},counterexample:{label:'CLAIM REFUTED BY COUNTEREXAMPLE',color:'red'},numerical:{label:'NUMERICAL ISSUE OBSERVED',color:'amber'},bounded:{label:'BOUNDED COMPUTATIONAL CHECK',color:'blue'},info:{label:'INFORMATION-THEORETIC IMPOSSIBILITY',color:'mint'},inconclusive:{label:'NO COUNTEREXAMPLE IN TESTED RANGE',color:'amber'}};
function F(n){let a=0n,b=1n;for(let i=0;i<n;i++)[a,b]=[b,a+b];return a}
function gcd(a,b){a=a<0n?-a:a;while(b){[a,b]=[b,a%b]}return a}
function frac(a,b){const d=gcd(a,b);return [a/d,b/d]}
function phimul([a,b],[c,d]){return [a*c+b*d,a*d+b*c+b*d]}
function phipow(n){let v=[1n,0n];for(let i=0;i<n;i++)v=phimul(v,[0n,1n]);return v}
function primeSmall(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
function powmod(a,e,m){a%=m;let z=1n;while(e){if(e&1n)z=z*a%m;a=a*a%m;e>>=1n}return z}
function fact(n){let r=1n;for(let i=2n;i<=n;i++)r*=i;return r}
function beta(n,k){return frac(fact(BigInt(n-1))*fact(BigInt(k-1)),fact(BigInt(n+k-1)))}
function betaNaive(n,k){let a=Array.from({length:k},(_,j)=>1/(n+j));for(let h=1;h<k;h++)for(let j=0;j<k-h;j++)a[j]=a[j+1]-a[j];return k%2===0?-a[0]:a[0]}
function claim(id,title,formula,kind,result,method,scope,source,detail){return {id,title,formula,kind,result,method,scope,source,detail}}
function checks(N,betaN,K){let z=[],errors=[];
 {
  let ok=true,bad='';for(let n=0;n<=N;n++)if(F(n+2)!==F(n+1)+F(n)){ok=false;bad='n='+n;break}
  z.push(claim('fib-recurrence','Fibonacci Recurrence','F(n+2)=F(n+1)+F(n)','identity',ok?`${N+1} exact integer cases passed`:'Mismatch at '+bad,'BigInt integer recurrence; identity follows immediately from defining recurrence.',`n=0…${N}; finite regression check does not replace the definition.`,MASTER));
 }
 {
  let s=0n,bad='';for(let n=0;n<=N;n++){s+=F(n);if(s!==F(n+2)-1n){bad=String(n);break}}
  z.push(claim('fib-sum','Fibonacci Summation Identity','Σ(i=0…n) F(i) = F(n+2)−1','identity',bad?'Mismatch at n='+bad:`${N+1} exact sums passed; Σ(i=0…${N})=${s}`,'BigInt exact summation; proof by induction using the Fibonacci recurrence.',`n=0…${N}.`,MASTER));
 }
 {
  let bad='',last='';for(let n=1;n<=N;n++){let r=F(n+1)*F(n-1)-F(n)*F(n),v=n%2?-1n:1n;if(r!==v){bad=String(n);break}last=r.toString()}
  z.push(claim('cassini','Cassini Identity','F(n+1)F(n−1)−F(n)² = (−1)ⁿ','identity',bad?'Mismatch at n='+bad:`${N} exact cases passed; final residual ${last}`,'Direct BigInt polynomial identity checks. General identity has a standard induction/matrix proof.',`n=1…${N}.`,MASTER));
 }
 {
  let fail='',last='';for(let n=1;n<=N;n++){let [a,b]=phipow(n+1),[c,d]=phipow(n),[e,f]=phipow(n-1);if(a-c!==e||b-d!==f){fail=String(n);break}last=`coefficients of φ^${n+1} are ${a}+${b}φ`}
  z.push(claim('phi-diff','Exact Golden-Ratio Difference','φⁿ⁺¹−φⁿ = φⁿ⁻¹ (n≥1)','identity',fail?'Mismatch at n='+fail:`${N} exact Z[φ] coefficient checks passed`,'Represents a+bφ symbolically as two BigInts; uses φ²=φ+1 without rounded floating point.',`n=1…${N}. ${last}`,MASTER));
 }
 {
  let set=new Set(Array.from({length:N+1},(_,i)=>F(i).toString())),witness=null,checks=0;
  for(let n=2;n<=N&&!witness;n++)for(let m=1;m<n;m++){let diff=F(n)-F(m);checks++;if(!set.has(diff.toString())){witness={n,m,diff:diff.toString()};break}}
  z.push(claim('arbitrary-fib-difference','Unrestricted Fibonacci-Difference Hypothesis','For all m<n, F(n)−F(m) is Fibonacci',witness?'counterexample':'inconclusive',witness?`F(${witness.n})−F(${witness.m})=${witness.diff}, not in Fibonacci set`:`No counterexample in ${checks} tested pairs`,'Exhaustive exact search over ordered pairs within the bounded index interval.',witness?'Universal statement is false. Consecutive-index differences remain exact.':`n≤${N}; increase the bound to search further.`,MASTER,witness));
 }
 {
  let pow=[1n,1n],bad='';for(let n=0;n<=N;n++){if(pow[0]*pow[1]!==10n**BigInt(n)){bad=String(n);break}pow=[pow[0]*2n,pow[1]*5n]}
  z.push(claim('binary-decimal','Decimal Complementary Powers','2ⁿ × 5ⁿ = 10ⁿ','identity',bad?'Mismatch at '+bad:`${N+1} exact power cases passed`,'BigInt integer arithmetic and identity (ab)ⁿ=aⁿbⁿ.',`n=0…${N}. Algebraic scaling does not establish any physical law.`,MASTER));
 }
 {
  let prevP2=0n,prevP1=1n,prevQ2=1n,prevQ1=0n,ok=true,witness='';for(let i=0;i<=N;i++){let a=i===0?1n:2n,p=a*prevP1+prevP2,q=a*prevQ1+prevQ2,res=p*p-2n*q*q;if(res!==1n&&res!==-1n){ok=false;witness=i+' '+res;break}if(i===N)witness=p+'/'+q+' ⇒ '+res;[prevP2,prevP1]=[prevP1,p];[prevQ2,prevQ1]=[prevQ1,q]}
  z.push(claim('sqrt2-pell','Square Root Of Two Convergents','p²−2q² = ±1 for convergents of √2','identity',ok?`${N+1} exact convergents passed; ${witness}`:`Mismatch: ${witness}`,'Generates [1;2,2,…] convergents using BigInt and checks their Pell residuals.',`Convergents 0…${N}. Special to √2; not every continued fraction has this residual property.`,MASTER));
 }
 {
  let lhs=8n*18n,rhs=9n*(9n+6n+1n);let ok=lhs===rhs;
  z.push(claim('egyptian-eight-ninths','Egyptian Fraction Identity','8/9 = 1/2 + 1/3 + 1/18','identity',ok?'8/9 = 16/18 (exact)':'Mismatch','Exact integer common-denominator check.','Arithmetic equality is exact; the interpretation as historical Egyptian π or an optimal circle approximation is an independent, unresolved question.',MASTER));
 }
 {
  const composite=341n,ferm=powmod(2n,composite-1n,composite),isComp=341%11===0;
  z.push(claim('fermat-prime','Fermat Base-2 Test Is Not Sufficient','2ⁿ⁻¹ ≡ 1 (mod n) does not imply n is prime','counterexample',`n=341=11×31: 2³⁴⁰ mod 341 = ${ferm.toString()}`,'Exact modular exponentiation using BigInt; independent compositeness witness by division.',`A single counterexample refutes the universal implication. Number-theoretic fact, not a new primality breakthrough.`,MASTER,{n:'341',factors:'11 × 31'}));
 }
 {
  let first=null,checked=0;for(let n=0;n<=Math.max(60,N);n++){checked++;const val=n*n+n+41;if(!primeSmall(val)){first={n,val};break}}
  z.push(claim('euler-prime-polynomial','Quadratic Prime Pattern Has A Counterexample','n²+n+41 is not prime for every n≥0','counterexample',first?`n=${first.n}: ${first.val} = 41²`:'No witness found','Finite integer search with exact trial division.','For n=0…39 values are prime; at n=40 the polynomial is composite.',MASTER,first));
 }
 {
  let a=2n**24n,b=2n**16n;
  z.push(claim('vesica-bit-budget','RGB To Two Bytes Cannot Be Globally One-To-One','2²⁴ possible RGB inputs > 2¹⁶ output codes','info',`${a.toString()} inputs, ${b.toString()} codes; at least ${String(a-b)} inputs cannot get unique codes`,'Pigeonhole principle / finite-cardinality proof, independent of the geometric encoding formula.','Lossless arbitrary-image encoding requires side information, conditional restrictions, or variable output size. This does not rule out ordinary compression on specific data.',MASTER));
 }
 {
  let negative=[],large=[],count=0,peak={k:0,rel:0},firstFailure=null;
  for(let k=1;k<=K;k++){
   let [p,q]=beta(betaN,k),real=Number(p)/Number(q),computed=betaNaive(betaN,k),rel=real>0?Math.abs(computed-real)/real:NaN;
   if(computed<0)negative.push(k);if(rel>1e-4)large.push(k);if(Number.isFinite(rel)&&rel>peak.rel)peak={k,rel};if((computed<0||rel>1e-4)&&!firstFailure)firstFailure={k,computed,exact:p.toString()+'/'+q.toString(),rel};count++;
  }
  let k0=Math.min(43,K),[pp,qq]=beta(betaN,k0);
  const kind=negative.length||large.length?'numerical':'bounded';
  z.push(claim('beta-difference','Beta-Function Finite-Difference Stability','B(n,k)=(n−1)!(k−1)!/(n+k−1)! > 0',kind,`${negative.length} negative floating results; ${large.length} relative errors >10⁻⁴`, 'Exact factorial rational BigInt versus deliberately unstable high-order IEEE-754 differences.','This is a finite numerical test, not a theorem about all algorithms. Reference: source Audit XI.',GRAPH,{n:betaN,kmax:K,firstFailure,peak,exactReference:`B(${betaN},${k0})=${pp}/${qq}`}));
 }
 return z;
}
let last=null;
function render(main){
 main.innerHTML=`<div class="page-head"><div><div class="eyebrow">INDEPENDENT VALIDATION / EXACT COMPUTATION</div><h1 class="page-title">Verification & Counterexample Bench</h1><p class="page-subtitle">Re-run transparent finite checks, compare algebraic identities, expose false generalizations, and export reproducible audit results without changing any original research workbook.</p></div><div class="page-actions"><a class="button secondary" href="#/labs/stability">Open Stability Calculator ↗</a></div></div>
 <div class="notice amber"><strong>Scientific distinction:</strong> A successful finite test is not a universal proof. Some identities listed here have known algebraic proofs; other claims are refuted by explicit counterexamples or exhibit bounded numerical instability. These checks do not validate the Harmonic Universe Theory as physics.</div>
 <section class="panel panel-padded"><div class="panel-label">REPRODUCIBLE EXPERIMENT SETTINGS</div><div class="bench-toolbar"><label>Maximum sequence index N<input type="number" id="bench-n" min="5" max="120" step="1" value="64"/></label><label>Beta parameter n<input type="number" id="bench-beta-n" min="1" max="30" step="1" value="7"/></label><label>Finite difference order K<input type="number" id="bench-k" min="5" max="100" step="1" value="80"/></label><button id="bench-run" class="button primary">Run Verification Suite</button><button id="bench-export" class="button secondary" disabled>Export Report JSON ↓</button></div><p class="muted-text">Exact integer and rational checks use JavaScript BigInt. Numerical cancellation tests intentionally use binary64; units, cutoff conditions, and error thresholds appear in each result.</p></section>
 <div id="bench-out" aria-live="polite"></div>`;
 const N=main.querySelector('#bench-n'),B=main.querySelector('#bench-beta-n'),K=main.querySelector('#bench-k'),out=main.querySelector('#bench-out');
 function run(){let n=Math.max(5,Math.min(120,Math.round(+N.value||64))),b=Math.max(1,Math.min(30,Math.round(+B.value||7))),k=Math.max(5,Math.min(100,Math.round(+K.value||80)));N.value=n;B.value=b;K.value=k;
  let checksDone=checks(n,b,k);last={schema:'research-atlas-verification-v2',generated:new Date().toISOString(),parameters:{n,betaN:b,maxK:k},summary:{total:checksDone.length,identity:checksDone.filter(t=>t.kind==='identity').length,counterexamples:checksDone.filter(t=>t.kind==='counterexample').length,numerical:checksDone.filter(t=>t.kind==='numerical').length},results:checksDone};
  let c=last.summary;
  out.innerHTML=`<div class="bench-stats"><div><span>Checks and arguments</span><strong>${c.total}</strong></div><div><span>Exact identities tested</span><strong>${c.identity}</strong></div><div><span>Counterexamples</span><strong>${c.counterexamples}</strong></div><div><span>Numerical issues seen</span><strong>${c.numerical}</strong></div></div>
  <div class="bench-items">${checksDone.map((v,i)=>`<article class="panel panel-padded bench-card"><div class="bench-row"><span class="bench-number">${String(i+1).padStart(2,'0')}</span><div><h3>${E(v.title)}</h3><code>${E(v.formula)}</code></div><span class="badge ${verdicts[v.kind].color}">${verdicts[v.kind].label}</span></div><div class="bench-witness">${E(v.result)}</div><div class="bench-remarks"><p><strong>Method:</strong> ${E(v.method)}</p><p><strong>Scope / limit:</strong> ${E(v.scope)}</p>${v.detail?`<details><summary>Exact reproducibility details</summary><pre>${E(JSON.stringify(v.detail,null,2))}</pre></details>`:''}</div><a target="_blank" rel="noopener noreferrer" class="text-link" href="${E(v.source)}">Source research register ↗</a></article>`).join('')}</div>`;
  main.querySelector('#bench-export').disabled=false;
 }
 main.querySelector('#bench-run').onclick=run;[N,B,K].forEach(el=>el.addEventListener('keydown',e=>{if(e.key==='Enter')run()}));
 main.querySelector('#bench-export').onclick=()=>{if(!last)return;let b=new Blob([JSON.stringify(last,null,2)],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download='research-atlas-verification-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),500)};
 run();
}
window.ResearchBench={render,checks,math:{F,phimul,phipow,beta,betaNaive,powmod}};
})();

