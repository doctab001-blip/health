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
if(!S.meal||typeof S.meal!=='object')S.meal={};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const h=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const el=(tag,s,cls)=>`<${tag}${cls?` class="${cls}"`:''}>${h(s)}</${tag}>`;

function pic(key){
  const p=R.img[key];if(!p)return '';
  const [f,cap,credit,fit]=p,src=f.startsWith('images/')?f:'images/diabetes/'+key+'.webp';
  const cred=!credit?'':`<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g,'_'))}" target="_blank" rel="noopener" dir="ltr">${h(credit)}</a>`;
  return `<figure class="rv-fig"><div class="rv-img ${fit==='contain'?'rv-contain':''}"><img src="${src}" alt="${h(cap)}" loading="lazy" decoding="async"></div><figcaption>${el('span',cap)}${cred}</figcaption></figure>`;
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

const head=(id,title)=>`<h2 class="rv-h2" id="${id}H">${h(title)}</h2>`;
const flow=(list,cls)=>`<ol class="rv-flow ${cls||''}">${list.map(([i,x])=>`<li><span class="rv-emo" aria-hidden="true">${i}</span>${el('span',x)}</li>`).join('')}</ol>`;
function jumpHTML(){return `<nav class="rv-jump no-print" aria-label="Reverse Diabetes">${R.jump.map(([id,l])=>`<button type="button" data-rvjump="${id}">${h(l)}</button>`).join('')}</nav>`}
function understandHTML(){
  const D=R.und;
  return `<section id="rvUnd" class="rv-und">${head('rvUnd',D.h)}
  <h3 class="rv-h3">${h(D.oneT)}</h3><div class="rv-big">${D.one.map(([i,x])=>`<div><span aria-hidden="true">${i}</span>${el('p',x)}</div>`).join('')}</div>
  <h3 class="rv-h3">${h(D.whoT)}</h3><div class="rv-players">${D.who.map(([k,n,d])=>`<article>${pic(k)}${el('h4',n)}${el('p',d)}</article>`).join('')}</div>
  <div class="rv-two"><div class="rv-good"><h3 class="rv-h3">${h(D.okT)}</h3>${flow(D.ok,'num')}</div><div class="rv-bad"><h3 class="rv-h3">${h(D.badT)}</h3>${flow(D.bad,'num')}</div></div>
  <div class="rv-case"><span aria-hidden="true">🧳</span><div>${el('h3',D.caseT)}${el('p',D.caseD)}</div></div>
  <h3 class="rv-h3">${h(D.stT)}</h3><ol class="rv-stages">${D.st.map(([n,d,tag])=>`<li>${el('h4',n)}${el('p',d)}${el('b',tag)}</li>`).join('')}</ol>
  <h3 class="rv-h3">${h(D.hurtT)}</h3><div class="rv-hurt">${pic('complications')}<ul>${D.hurt.map(([i,x])=>`<li><span aria-hidden="true">${i}</span>${el('span',x)}</li>`).join('')}</ul></div>
  <h3 class="rv-h3">${h(D.signT)}</h3><div class="rv-chips">${D.signs.map(x=>el('span',x)).join('')}</div>${el('p',D.signN,'rv-small')}
  </section>`;
}
function workHTML(){
  const W=R.work;
  return `<section id="rvWork" class="rv-work">${head('rvWork',W.h)}${el('p',W.idea,'rv-idea')}
  ${flow(W.chain,'chain')}
  <h3 class="rv-h3">${h(W.tlT)}</h3><ol class="rv-time">${W.tl.map(([w,d])=>`<li>${el('b',w)}${el('p',d)}</li>`).join('')}</ol>
  ${el('p',W.tlN,'rv-small')}<p class="rv-small"><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8247294" target="_blank" rel="noopener">${h(R.more.study)}</a></p>
  <div class="rv-move">${pic('muscle')}<div>${el('h3',W.movT)}${el('p',W.movD)}</div></div>
  </section>`;
}
function foodHTML(){
  const F=R.food;
  return `<section id="rvFood">${head('rvFood',F.h)}${el('p',F.sub)}
  <div class="rv-lights">${F.cols.map(([c,k,title,items])=>`<article class="rv-l-${c}">${el('h3',title)}${pic(k)}<ul>${items.map(x=>el('li',x)).join('')}</ul></article>`).join('')}</div>
  <div class="rv-figs">${['drinks','thali','khichdi'].map(pic).join('')}</div>
  <h3 class="rv-h3">${h(F.hand)}</h3><div class="rv-big rv-hands">${F.hands.map(([i,x])=>`<div><span aria-hidden="true">${i}</span>${el('p',x)}</div>`).join('')}</div>
  <button type="button" class="rv-go no-print" data-rvjump="rvMeal">${h(R.meal.go)}</button>
  </section>`;
}
function dayHTML(){
  const D=R.day,F=R.food,week=[D.str,D.walk,D.str,D.hiit,D.str,D.walk,D.easy];
  return `<section id="rvDay">${head('rvDay',D.h)}
  <ol class="rv-slots">${D.slots.map(([i,n,d])=>`<li><span aria-hidden="true">${i}</span>${el('h4',n)}${el('p',d)}</li>`).join('')}</ol>
  <h3 class="rv-h3">${h(D.weekT)}</h3><ul class="rv-ex">${week.map((x,i)=>`<li class="${x===D.str?'s':x===D.easy?'e':''}">${el('b',F.week[i][0])}${el('span',x)}</li>`).join('')}</ul>${el('p',D.weekN,'rv-small')}
  </section>`;
}
function testsHTML(){
  const T=R.tests;
  return `<section id="rvLab">${head('rvLab',T.h)}
  <div class="rv-move">${pic('meter')}<div>${el('h3',T.a1cT)}${el('p',T.a1cD)}</div></div>
  <div class="rv-checker no-print"><h3>${h(T.chk)}</h3><div class="rv-calc">
    <label>${el('span',T.a1c)}<input type="number" inputmode="decimal" step="0.1" id="rvA1c" min="3" max="20"></label>
    <div>${el('span',T.avg)}<b id="rvAvg" dir="ltr">—</b><em id="rvA1cZ" aria-live="polite"></em></div>
    <label>${el('span',T.fpg)}<input type="number" inputmode="numeric" id="rvFpg" min="20" max="600"></label>
    <div><em id="rvFpgZ" aria-live="polite"></em></div>
  </div>${el('p',T.chkN,'rv-small')}</div>
  <h3 class="rv-h3">${h(T.calT)}</h3><div class="rv-tablewrap"><table class="rv-table"><thead><tr>${T.head.map(x=>el('th',x)).join('')}</tr></thead><tbody>${T.cal.map(([a,b])=>`<tr>${el('th',a)}${el('td',b)}</tr>`).join('')}</tbody></table></div>
  </section>`;
}
function faqHTML(){
  const F=R.faq;
  return `<section id="rvFaq">${head('rvFaq',F.h)}${F.q.map(([q,a])=>`<details class="rv-det"><summary>${h(q)}</summary>${el('p',a)}</details>`).join('')}
  <h3 class="rv-h3">${h(F.wT)}</h3><dl class="rv-words">${F.words.map(([w,d])=>`<div>${el('dt',w)}${el('dd',d)}</div>`).join('')}</dl></section>`;
}
function checkNumbers(){
  const a=+root.querySelector('#rvA1c').value,f=+root.querySelector('#rvFpg').value,T=R.tests;
  const set=(id,zone,text)=>{const n=root.querySelector(id);if(n.dataset.k===text)return;n.dataset.k=text;n.textContent=text;n.className=zone};
  const okA=a>=3&&a<=20,za=a>=6.5?2:a>=5.7?1:0;
  root.querySelector('#rvAvg').textContent=okA?Math.round(28.7*a-46.7):'—';
  set('#rvA1cZ',okA?'z'+za:'',okA?T.z[za]:'');
  const okF=f>=20&&f<=600,zf=f>=126?2:f>=100?1:0;
  set('#rvFpgZ',okF?(f<70?'z2':'z'+zf):'',okF?(f<70?T.low:T.z[zf]):'');
}

/* ---------- meal planner ---------- */
function mealTarget(){
  const m=S.meal,w=+S.wt,ht=+S.ht,age=+m.age;
  if(age&&age<18)return {msg:R.meal.young};
  if(!(m.cui&&m.diet&&m.sex&&age>=18&&age<=90&&w>=35&&w<=250&&ht>=130&&ht<=220))return {msg:R.meal.wait,wait:1};
  const bmi=w/Math.pow(ht/100,2);if(bmi<18.5)return {msg:R.meal.thin};
  const use=(10*w+6.25*ht-5*age+(m.sex==='m'?5:-161))*(+m.act||1.2),lose=bmi>=23,floor=m.sex==='m'?1500:1200;
  const kcal=Math.round((lose?Math.max(floor,Math.min(use-500,2600)):Math.min(use,3000))/50)*50;
  return {kcal,use:Math.round(use/50)*50,lose};
}
const parseMeal=str=>str.split(', ').map(x=>{const [k,q]=x.split(' ');return [k,+q]});
function mealDays(kcal){
  const M=R.meal,set=M.menu[S.meal.cui][S.meal.diet];
  return [0,1,2,3,4,5,6].map(i=>{
    const day=[set.b[i%4],set.l[(i+1)%4],M.snack[i%4],set.d[(i+2)%4]].map(parseMeal);
    let fixed=0,flex=0;day.forEach(meal=>meal.forEach(([k,q])=>{const f=M.F[k];if(f[3])flex+=f[2]*q;else fixed+=f[2]*q}));
    const factor=Math.max(.5,Math.min(2.2,(kcal-fixed)/flex));
    const out=day.map(meal=>meal.map(([k,q])=>{const f=M.F[k],step=M.units[f[1]][1];
      const n=f[3]?Math.max(step,Math.round(q*factor/step)*step):q;return [f,n,n*f[2],q]}));
    /* rounding can drift: nudge single portions until the day is close to the target */
    const all=out.flat().filter(x=>x[0][3]);
    for(let t=0;t<20;t++){
      const gap=kcal-out.reduce((a,m)=>a+sum(m),0);if(Math.abs(gap)<=40)break;
      let best=null,left=Math.abs(gap);
      all.forEach(x=>{const step=M.units[x[0][1]][1],n=x[1]+Math.sign(gap)*step;
        if(n<step||n>x[3]*2.6)return;const l=Math.abs(gap-Math.sign(gap)*step*x[0][2]);if(l<left){left=l;best=[x,n]}});
      if(!best)break;best[0][1]=best[1];best[0][2]=best[1]*best[0][0][2];
    }
    return out;
  });
}
const sum=list=>list.reduce((a,x)=>a+x[2],0),r10=n=>Math.round(n/10)*10;
function mealOut(){
  const M=R.meal,T=mealTarget();
  if(T.msg)return el('p',T.msg,T.wait?'rv-wait':'rv-warn');
  const days=mealDays(T.kcal),d=S.meal.day||0,names=R.food.week.map(x=>x[0]);
  return `<div class="rv-kcal"><div>${el('span',M.rec)}<b dir="ltr">${T.kcal}</b></div><div>${el('span',M.use)}<b dir="ltr">${T.use}</b></div></div>
  ${el('p',T.lose?M.lose:M.keep)}
  <div class="rv-segs rv-days no-print">${names.map((n,i)=>`<button type="button" class="rv-seg" data-rvday="${i}" aria-pressed="${i===d}">${h(n)}</button>`).join('')}</div>
  ${days.map((day,i)=>`<div class="rv-dayplan${i===d?' on':''}"><h3 class="rv-h3">${h(names[i])}</h3><div class="rv-meals">${day.map((meal,j)=>`<article>${el('h4',M.meals[j])}<ul>${meal.map(([f,q])=>`<li>${el('span',f[0])}<em><b dir="ltr">${+q.toFixed(2)}</b> ${el('span',M.units[f[1]][0])}</em></li>`).join('')}</ul><p class="rv-mk"><b dir="ltr">≈ ${r10(sum(meal))}</b> ${el('span',M.kcal)}</p></article>`).join('')}</div>
    <p class="rv-total">${el('span',M.total)} <b dir="ltr">≈ ${r10(day.reduce((a,m)=>a+sum(m),0))}</b> ${el('span',M.kcal)}</p></div>`).join('')}
  ${el('p',M.note,'rv-small')}`;
}
function mealHTML(){
  const M=R.meal,m=S.meal;
  const pick=(attr,list,cur)=>`<div class="rv-pick">${list.map(([v,i,l])=>`<button type="button" data-${attr}="${v}" aria-pressed="${v===cur}"><span aria-hidden="true">${i}</span>${el('b',l)}</button>`).join('')}</div>`;
  return `<section id="rvMeal" class="rv-meal">${head('rvMeal',M.h)}${el('p',M.sub)}${el('p',M.stop,'rv-warn')}
  <div class="no-print"><h3 class="rv-h3">${h(M.q1)}</h3>${pick('rvcui',M.cui,m.cui)}
  <h3 class="rv-h3">${h(M.q2)}</h3>${pick('rvdiet',M.diet,m.diet)}
  <h3 class="rv-h3">${h(M.q3)}</h3>
  <div class="rv-segs">${M.sex.map(([v,l])=>`<button type="button" class="rv-seg" data-rvsex="${v}" aria-pressed="${v===m.sex}">${h(l)}</button>`).join('')}</div>
  <div class="rv-calc">
    <label>${el('span',M.age)}<input type="number" inputmode="numeric" data-rvm="age" value="${h(m.age||'')}" min="18" max="90"></label>
    <label>${el('span',M.wt)}<input type="number" inputmode="decimal" data-rvm="wt" value="${h(S.wt||'')}" min="35" max="250"></label>
    <label>${el('span',M.ht)}<input type="number" inputmode="numeric" data-rvm="ht" value="${h(S.ht||'')}" min="130" max="220"></label>
    <label>${el('span',M.actL)}<select data-rvm="act">${M.act.map(([v,l])=>`<option value="${v}"${+m.act===v?' selected':''}>${h(l)}</option>`).join('')}</select></label>
  </div></div>
  <div id="rvMealOut" aria-live="polite">${mealOut()}</div></section>`;
}
function draw(){
  root.innerHTML=`
  <header class="rv-hero"><p class="rv-kick">${h(U.kick)}</p>${el('h1',U.h1)}${el('p',U.intro,'rv-lead')}${el('p',U.word,'rv-word')}</header>
  ${jumpHTML()}
  <section class="rv-stop">${el('h2',U.stopT)}<ul>${U.stop.map(x=>el('li',x)).join('')}</ul></section>
  ${understandHTML()}
  ${workHTML()}
  ${howHTML()}
  <section>${el('h2',U.evT,'rv-h2')}<div class="rv-ev">${U.ev.map(([n,d,u])=>`<div><b dir="ltr">${n}</b>${el('p',d)}<a href="${u}" target="_blank" rel="noopener">${h(U.src)}</a></div>`).join('')}</div></section>
  <section id="rvMods">${el('h2',U.modT,'rv-h2')}
    <div class="rv-tabs" role="tablist">${R.mods.map((m,i)=>`<button type="button" role="tab" id="rvTab${i}" aria-controls="rvPanel${i}" aria-selected="${i===S.mod}" class="rv-tab ${i===S.mod?'on':''}" data-rvmod="${i}"><span class="rv-n">${i+1}</span><span aria-hidden="true">${m.icon}</span>${el('span',m.n)}</button>`).join('')}</div>
    ${R.mods.map(modPanel).join('')}
  </section>
  ${foodHTML()}
  ${mealHTML()}
  ${dayHTML()}
  ${testsHTML()}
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
  ${faqHTML()}
  ${el('p',U.foot,'rv-foot')}`;
  planBody();
}
root.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.rvjump){const x=root.querySelector('#'+d.rvjump);x.scrollIntoView({behavior:'smooth'});return}
  if(d.rvday!==undefined){S.meal.day=+d.rvday;save();root.querySelectorAll('[data-rvday]').forEach((x,i)=>x.setAttribute('aria-pressed',i===S.meal.day));root.querySelectorAll('.rv-dayplan').forEach((x,i)=>x.classList.toggle('on',i===S.meal.day));return}
  const mk=d.rvcui?'cui':d.rvdiet?'diet':d.rvsex?'sex':'';
  if(mk){S.meal[mk]=d.rvcui||d.rvdiet||d.rvsex;save();b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));root.querySelector('#rvMealOut').innerHTML=mealOut();return}
  if(d.rvmod!==undefined){S.mod=+d.rvmod;save();
    root.querySelectorAll('.rv-tab').forEach((x,i)=>{x.classList.toggle('on',i===S.mod);x.setAttribute('aria-selected',i===S.mod)});
    root.querySelectorAll('.rv-panel').forEach((x,i)=>x.classList.toggle('on',i===S.mod))}
  else if(d.rvwho||d.rvlen){if(d.rvwho)S.who=d.rvwho;else S.len=+d.rvlen;save();planBody();
    const n=root.querySelector(d.rvwho?`[data-rvwho="${S.who}"]`:`[data-rvlen="${S.len}"]`);if(n)n.focus({preventScroll:true})}
  else if(d.rvprint!==undefined)window.print();
  else if(d.rvreset!==undefined){S.ticks={};save();planBody()}
});
root.addEventListener('input',e=>{const k=e.target.dataset.rvm;if(k){if(k==='wt'||k==='ht'){S[k]=e.target.value;const o=root.querySelector(k==='wt'?'#rvWt':'#rvHt');if(o){o.value=S[k];calc()}}else S.meal[k]=e.target.value;save();root.querySelector('#rvMealOut').innerHTML=mealOut();return}if(e.target.id==='rvA1c'||e.target.id==='rvFpg'){checkNumbers();return}if(e.target.id==='rvWt')S.wt=e.target.value;else if(e.target.id==='rvHt')S.ht=e.target.value;else return;save();root.querySelectorAll('[data-rvm="wt"]').forEach(x=>x.value=S.wt);root.querySelectorAll('[data-rvm="ht"]').forEach(x=>x.value=S.ht);root.querySelector('#rvMealOut').innerHTML=mealOut();calc()});
root.addEventListener('change',e=>{const k=e.target.dataset.rvtick;if(k===undefined)return;if(e.target.checked)S.ticks[k]=1;else delete S.ticks[k];save();progress()});

/* the large "how to reverse" column shown on Home, Condition Guide and Condition Library */
const banner=`<a class="rv-banner" href="#reversal"><span class="rv-bic" aria-hidden="true">🔁</span><span class="rv-btx">${el('strong',U.bannerT)}${el('span',U.bannerD)}</span><span class="rv-go">${h(U.go)}</span></a>`;
document.querySelectorAll('[data-rvbanner]').forEach(x=>x.innerHTML=banner);
draw();
/* open every fold-out on paper */
addEventListener('beforeprint',()=>root.querySelectorAll('details').forEach(x=>x.open=true));
})();
