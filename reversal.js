/* Diabetes Reversal programme page. Content and translations live in i18n/full-rev.js.
   Each piece of text sits in its own element so the site translator can swap it. */
(function(){
'use strict';
const R=window.REV,U=R&&R.ui,root=document.getElementById('rvRoot');
if(!R||!root)return;
const KEY='nha:reversal';
let S={who:'pre',len:6,mod:0,wt:'',ht:'',ticks:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
if(!S.ticks||typeof S.ticks!=='object')S.ticks={};
if(!R.mods[S.mod])S.mod=0;
if(S.len!==12)S.len=6;
if(S.who!=='dm')S.who='pre';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const h=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const el=(tag,s,cls)=>`<${tag}${cls?` class="${cls}"`:''}>${h(s)}</${tag}>`;

function pic(key){
  const p=R.img[key];if(!p)return '';
  const [f,cap,credit,fit]=p,local=f.startsWith('images/');
  const src=local?f:'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(f)+'?width=600';
  const cred=!credit?'':`<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g,'_'))}" target="_blank" rel="noopener" dir="ltr">${h(credit)}</a>`;
  return `<figure class="rv-fig"><div class="rv-img ${fit==='contain'?'rv-contain':''}"><img src="${src}" alt="${h(cap)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.closest('figure').remove()"></div><figcaption>${el('span',cap)}${cred}</figcaption></figure>`;
}

function howHTML(){
  return `<section class="rv-how" aria-labelledby="rvHowH"><h2 id="rvHowH">${h(U.howT)}</h2><ol>${R.ui.how.map((x,i)=>`<li><span class="rv-n" aria-hidden="true">${i+1}</span><span class="rv-ic" aria-hidden="true">${x[0]}</span>${el('h3',x[1])}${el('p',x[2])}</li>`).join('')}</ol></section>`;
}
function labHTML(){
  const L=R.lab;
  return `<div class="rv-tablewrap"><table class="rv-table"><thead><tr>${L.head.map(x=>el('th',x)).join('')}</tr></thead><tbody>${L.rows.map(r=>`<tr>${r.map((x,i)=>i?`<td dir="ltr">${h(x)}</td>`:el('th',x)).join('')}</tr>`).join('')}</tbody></table></div>${el('p',L.note,'rv-small')}`;
}
function modPanel(m,i){
  return `<div class="rv-panel ${i===S.mod?'on':''}" id="rvPanel${i}" role="tabpanel" aria-labelledby="rvTab${i}">
  <div class="rv-ph"><span aria-hidden="true">${m.icon}</span><div><p><span>${h(U.mod)}</span> <span>${i+1}</span></p>${el('h3',m.n)}${el('p',m.s,'rv-sub')}</div></div>
  <div class="rv-figs">${m.img.map(pic).join('')}</div>
  ${m.lab?labHTML():''}
  <div class="rv-blocks">${m.b.map(([t,items])=>`<div class="rv-block">${el('h4',t)}<ul>${items.map(x=>el('li',x)).join('')}</ul></div>`).join('')}</div>
  </div>`;
}
function monthsHTML(){
  return R.plan[S.len].map(m=>{
    const items=m.items.concat(S.who==='pre'?m.pre:m.dm);
    return `<article class="rv-month"><header><p><span>${h(R.month)}</span> <span dir="ltr">${m.label.length>1?m.label[0]+'–'+m.label[m.label.length-1]:m.label[0]}</span></p>${el('h4',m.title)}</header>${items.map((x,i)=>{
      /* track-specific line keeps its own tick */
      const id=m.label[0]+'.'+(i<m.items.length?i:S.who);
      return `<label><input type="checkbox" data-rvtick="${id}" ${S.ticks[id]?'checked':''}>${el('span',x)}</label>`;
    }).join('')}</article>`;
  }).join('');
}
function progress(){
  const b=[...root.querySelectorAll('[data-rvtick]')],n=b.filter(x=>x.checked).length;
  root.querySelector('#rvDone').textContent=n+' / '+b.length;
  root.querySelector('#rvBar').style.width=(b.length?100*n/b.length:0)+'%';
}
/* weight goal: pre-diabetes 5–7%; type 2 with BMI 27+ 10–15 kg, otherwise 5–10%; none below BMI 23 */
function calc(){
  const w=+S.wt,ht=+S.ht/100,bmiEl=root.querySelector('#rvBmi'),goalEl=root.querySelector('#rvGoal');
  const ok=w>=30&&w<=300&&ht>=1.2&&ht<=2.3,bmi=ok?w/(ht*ht):0;
  bmiEl.textContent=ok?bmi.toFixed(1):'—';
  let g='—';
  if(ok&&bmi>=23){
    const big=S.who==='dm'&&bmi>=27;
    const lo=big?w-15:w*(S.who==='dm'?0.90:0.93),hi=big?w-10:w*0.95;
    g=Math.round(lo)+' – '+Math.round(hi);
  }
  goalEl.textContent=g;
}
const seg=(attr,val,cur,label)=>`<button type="button" class="rv-seg ${val===cur?'on':''}" aria-pressed="${val===cur}" data-${attr}="${val}">${h(label)}</button>`;
function planBody(){
  root.querySelector('#rvWho').innerHTML=seg('rvwho','pre',S.who,U.pre)+seg('rvwho','dm',S.who,U.dm);
  root.querySelector('#rvLen').innerHTML=seg('rvlen',6,S.len,U.p6)+seg('rvlen',12,S.len,U.p12);
  root.querySelector('#rvMonths').innerHTML=monthsHTML();
  calc();progress();
}
function draw(){
  root.innerHTML=`
  <header class="rv-hero"><p class="rv-kick">${h(U.kick)}</p>${el('h1',U.h1)}${el('p',U.intro,'rv-lead')}${el('p',U.word,'rv-word')}</header>
  <section class="rv-stop">${el('h2',U.stopT)}<ul>${U.stop.map(x=>el('li',x)).join('')}</ul></section>
  ${howHTML()}
  <section>${el('h2',U.evT,'rv-h2')}<div class="rv-ev">${U.ev.map(([n,d,u])=>`<div><b dir="ltr">${n}</b>${el('p',d)}<a href="${u}" target="_blank" rel="noopener">${h(U.src)}</a></div>`).join('')}</div></section>
  <section>${el('h2',U.modT,'rv-h2')}
    <div class="rv-tabs" role="tablist">${R.mods.map((m,i)=>`<button type="button" role="tab" id="rvTab${i}" aria-controls="rvPanel${i}" aria-selected="${i===S.mod}" class="rv-tab ${i===S.mod?'on':''}" data-rvmod="${i}"><span class="rv-n">${i+1}</span><span aria-hidden="true">${m.icon}</span>${el('span',m.n)}</button>`).join('')}</div>
    ${R.mods.map(modPanel).join('')}
  </section>
  <section class="rv-plan" id="rvPlan">${el('h2',U.planT,'rv-h2')}
    <div class="rv-row">${el('b',U.who)}<div id="rvWho" class="rv-segs"></div><div id="rvLen" class="rv-segs"></div></div>
    <div class="rv-calc">
      <label>${el('span',U.wt)}<input type="number" inputmode="decimal" id="rvWt" min="30" max="300" value="${h(S.wt)}"></label>
      <label>${el('span',U.ht)}<input type="number" inputmode="decimal" id="rvHt" min="120" max="230" value="${h(S.ht)}"></label>
      <div>${el('span',U.bmi)}<b id="rvBmi" dir="ltr"></b></div>
      <div>${el('span',U.goalW)}<b id="rvGoal" dir="ltr"></b></div>
    </div>
    ${el('p',U.bmiN,'rv-small')}
    <div class="rv-prog"><div><i id="rvBar"></i></div><p><span id="rvDone" dir="ltr"></span> <span>${h(U.done)}</span></p></div>
    <div id="rvMonths" class="rv-months"></div>
    <div class="rv-row no-print"><button type="button" class="pill-btn" data-rvprint>${h(U.print)}</button><button type="button" class="pill-btn" data-rvreset>${h(U.reset)}</button></div>
    ${el('p',U.saved,'rv-small')}
  </section>
  ${el('p',U.foot,'rv-foot')}`;
  planBody();
}
root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.rvmod!==undefined){S.mod=+d.rvmod;save();
    root.querySelectorAll('.rv-tab').forEach((x,i)=>{x.classList.toggle('on',i===S.mod);x.setAttribute('aria-selected',i===S.mod)});
    root.querySelectorAll('.rv-panel').forEach((x,i)=>x.classList.toggle('on',i===S.mod))}
  else if(d.rvwho||d.rvlen){if(d.rvwho)S.who=d.rvwho;else S.len=+d.rvlen;save();planBody();
    const n=root.querySelector(d.rvwho?`[data-rvwho="${S.who}"]`:`[data-rvlen="${S.len}"]`);if(n)n.focus({preventScroll:true})}
  else if(d.rvprint!==undefined)window.print();
  else if(d.rvreset!==undefined){S.ticks={};save();planBody()}
});
root.addEventListener('input',e=>{if(e.target.id==='rvWt')S.wt=e.target.value;else if(e.target.id==='rvHt')S.ht=e.target.value;else return;save();calc()});
root.addEventListener('change',e=>{const k=e.target.dataset.rvtick;if(k===undefined)return;if(e.target.checked)S.ticks[k]=1;else delete S.ticks[k];save();progress()});

/* the large "how to reverse" column shown on Home, Condition Guide and Condition Library */
const banner=`<a class="rv-banner" href="#reversal"><span class="rv-bic" aria-hidden="true">🔁</span><span class="rv-btx">${el('strong',U.bannerT)}${el('span',U.bannerD)}</span><span class="rv-go">${h(U.go)}</span></a>`;
document.querySelectorAll('[data-rvbanner]').forEach(x=>x.innerHTML=banner);
draw();
})();
