/* Diabetes Reversal programme page. Content and translations live in i18n/full-rev.js.
   Each piece of text sits in its own element so the site translator can swap it. */
(function(){
'use strict';
const R=window.REV,U=R&&R.ui,X=R&&R.x,root=document.getElementById('rvRoot');
if(!R||!root)return;
const KEY='nha:reversal';
let S={who:'pre',len:6,mod:0,wt:'',ht:'',ticks:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
if(!S.ticks||typeof S.ticks!=='object')S.ticks={};
if(!R.mods[S.mod])S.mod=0;
if(S.len!==12)S.len=6;
if(S.who!=='dm')S.who='pre';
if(!S.meal||typeof S.meal!=='object')S.meal={};
if(S.unit!=='mmol')S.unit='mg';
/* one profile: the stage decides which track of the written plan is shown */
const STAGES=['ir','pre','early','long'];
if(!STAGES.includes(S.stage))S.stage='';
if(S.stage)S.who=S.stage==='early'||S.stage==='long'?'dm':'pre';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}drawMine()};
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
const modBlocks=m=>`<div class="rv-blocks">${m.b.map(([t,items])=>`<div class="rv-block">${el('h4',t)}<ul>${items.filter(kidneyOK).map(x=>el('li',safeText(x))).join('')}</ul></div>`).join('')}</div>`;
function modPanel(m,i){
  return `<div class="rv-panel ${i===S.mod?'on':''}" id="rvPanel${i}" role="tabpanel" aria-labelledby="rvTab${i}">
  <div class="rv-ph"><span aria-hidden="true">${m.icon}</span><div><p><span>${h(U.mod)}</span> <span>${i+1}</span></p>${el('h3',m.n)}${el('p',m.s,'rv-sub')}</div></div>
  <div class="rv-figs">${m.img.map(pic).join('')}</div>
  ${m.lab?labHTML():''}
  ${m.icon==='🥗'&&window.Safe&&Safe.has('ckd')?renalHTML():modBlocks(m)}
  </div>`;
}
function monthsHTML(){
  return R.plan[S.len].map(m=>{
    const items=m.items.concat(S.who==='pre'?m.pre:m.dm);
    return `<article class="rv-month"><header><p><span>${h(R.month)}</span> <span dir="ltr">${m.label.length>1?m.label[0]+'–'+m.label[m.label.length-1]:m.label[0]}</span></p>${el('h4',m.title)}</header>${items.map((x,i)=>{
      if(!kidneyOK(x))return '';
      /* track-specific line keeps its own tick */
      const id=m.label[0]+'.'+(i<m.items.length?i:S.who);
      return `<label><input type="checkbox" data-rvtick="${id}" ${S.ticks[id]?'checked':''}>${el('span',safeText(x))}</label>`;
    }).join('')}</article>`;
  }).join('');
}
function progress(){
  const b=[...root.querySelectorAll('[data-rvtick]')],n=b.filter(x=>x.checked).length;
  root.querySelector('#rvDone').textContent=n+' / '+b.length;
  root.querySelector('#rvBar').style.width=(b.length?100*n/b.length:0)+'%';
}
const renalHTML=()=>`<div class="rv-alarm" role="note"><div><p><b>${h(WL_S.renalT[0])}</b></p>${el('p',WL_S.renalD[0])}</div></div>`;
/* Fixed lines that mention nuts, with nut-free wording. */
const NUTFREE={
 'Fried snacks and biscuits → roasted chana, nuts, sprouts or cucumber.':WL_S.nf1[0],
 'Mediterranean-style: vegetables, pulses, whole grains, nuts, fish and olive or mustard oil.':WL_S.nf2[0],
 'Snack: a small handful of nuts or roasted chana.':WL_S.nf3[0],
 'Nuts: a small handful. Oil: a few teaspoons a day':WL_S.nf4[0],
 'Curd with nuts and a small fruit':WL_S.nf5[0],
 'Vegetable poha with peanuts, more veg than poha':WL_S.nf6[0],
 'Sarson or methi saag with 1 roti':WL_S.nf7[0],
 'Leafy greens: palak, methi, sarson':WL_S.nf8[0]};
/* Kidney disease: lines that give food advice are not shown. */
const FOODLINE=/\b(dal|chana|nuts?|curd|palak|methi|rajma|sabzi|salad|chilla|khichdi|greens|pulses|sprouts|paneer|protein|roti|rice|vegetables?|fruit|grains?|millets?|food|calorie[s]?|kcal|fasting|meal replacement|shakes?|soups?|eggs?|fish|oil)\b/i;
const kidneyOK=x=>!(window.Safe&&Safe.has('ckd'))||!FOODLINE.test(x);
const has=k=>window.Safe&&Safe.has(k);
const safeText=s=>has('nut')?(NUTFREE[s]||s):s;
/* shared profile: South Asian BMI limits and a 10–15% remission range, none below BMI 23 or under 18 */
function profile(){
  const w=+S.wt,ht=+S.ht/100,age=+S.meal.age;
  if(!(w>=30&&w<=300&&ht>=1.2&&ht<=2.3))return null;
  const bmi=Math.round(w/(ht*ht)*10)/10,cat=bmi<18.5?0:bmi<23?1:bmi<25?2:3,minor=age>0&&age<18;
  const range=(a,b)=>Math.round(w*(1-a))+' – '+Math.round(w*(1-b));
  return {w,bmi,cat,minor,target:!minor&&bmi>=23?range(.15,.10):'',first:!minor&&bmi>=23?range(.07,.05):''};
}
function profHTML(){
  const p=profile();if(!p)return '';
  return `<div><span>${h(X.bmi)}</span><b dir="ltr">${p.bmi.toFixed(1)}</b><em>${h(X.cat[p.cat])}</em></div>`+
    (p.target?`<div><span>${h(X.range)}</span><b dir="ltr">${p.target}</b></div><div><span>${h(X.first)}</span><b dir="ltr">${p.first}</b></div>`:`<p>${h(p.minor?X.minor:X.noLoss)}</p>`);
}
function calc(){root.querySelectorAll('.rv-prof').forEach(x=>x.innerHTML=profHTML())}
const longNote=()=>`<div class="rv-note rv-long"${S.stage==='long'?'':' hidden'}>${el('p',X.long)}</div>`;
function setStage(v){
  S.stage=v;if(v)S.who=v==='early'||v==='long'?'dm':'pre';
  root.querySelectorAll('[data-rvstage]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.rvstage===S.stage));
  root.querySelectorAll('.rv-long').forEach(x=>x.hidden=S.stage!=='long');
  save();planBody();root.querySelector('#rvMealOut').innerHTML=mealOut();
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
  <h3 class="rv-h3">${h(D.whoT)}</h3><div class="rv-players">${D.who.map(([k,n,d])=>`<article>${R.art[k]}${el('h4',n)}${el('p',d)}</article>`).join('')}</div>
  <div class="rv-cmp" data-show="ok"><div class="rv-cmptabs">${[['ok',X.cmpOk],['bad',X.cmpBad]].map(([v,l],i)=>`<button type="button" class="rv-seg" data-rvcmp="${v}" aria-pressed="${!i}">${h(l)}</button>`).join('')}</div>
  <div class="rv-two"><div class="rv-good"><h3 class="rv-h3">${h(D.okT)}</h3>${flow(D.ok,'num')}</div><div class="rv-bad"><h3 class="rv-h3">${h(D.badT)}</h3>${flow(D.bad,'num')}</div></div></div>
  <div class="rv-case"><span aria-hidden="true">🧳</span><div>${el('h3',D.caseT)}${el('p',D.caseD)}</div></div>
  <h3 class="rv-h3">${h(D.stT)}</h3>${el('p',X.pick,'rv-small')}<ol class="rv-stages">${D.st.map(([n,d,tag],i)=>`<li><button type="button" data-rvstage="${STAGES[i]}" aria-pressed="${S.stage===STAGES[i]}">${el('strong',n)}${el('span',d)}${el('b',tag)}</button></li>`).join('')}</ol>${longNote()}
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
  <div class="rv-move"><div>${el('h3',W.movT)}${el('p',W.movD)}</div></div>
  </section>`;
}
function foodHTML(){
  const F=R.food;
  if(has('ckd'))return `<section id="rvFood">${head('rvFood',F.h)}${renalHTML()}</section>`;
  return `<section id="rvFood">${head('rvFood',F.h)}${el('p',F.sub)}
  <div class="rv-lights">${F.cols.map(([c,k,title,items])=>`<article class="rv-l-${c}">${el('h3',title)}${pic(k)}<ul>${items.map(x=>el('li',safeText(x))).join('')}</ul></article>`).join('')}</div>
  <h3 class="rv-h3">${h(F.hand)}</h3><div class="rv-big rv-hands">${F.hands.map(([i,x])=>`<div><span aria-hidden="true">${i}</span>${el('p',safeText(x))}</div>`).join('')}</div>
  <button type="button" class="rv-go no-print" data-rvjump="rvMeal">${h(R.meal.go)}</button>
  </section>`;
}
function dayHTML(){
  const D=R.day,F=R.food,week=[D.str,D.walk,D.str,D.hiit,D.str,D.walk,D.easy];
  return `<section id="rvDay">${head('rvDay',D.h)}
  ${has('ckd')?renalHTML():`<ol class="rv-slots">${D.slots.map(([i,n,d])=>`<li><span aria-hidden="true">${i}</span>${el('h4',n)}${el('p',safeText(d))}</li>`).join('')}</ol>`}
  <h3 class="rv-h3">${h(D.weekT)}</h3><ul class="rv-ex">${week.map((x,i)=>`<li class="${x===D.str?'s':x===D.easy?'e':''}">${el('b',F.week[i][0])}${el('span',x)}</li>`).join('')}</ul>${el('p',D.weekN,'rv-small')}
  </section>`;
}
function testsHTML(){
  const T=R.tests;
  return `<section id="rvLab">${head('rvLab',T.h)}
  <div class="rv-move">${pic('meter')}<div>${el('h3',T.a1cT)}${el('p',T.a1cD)}</div></div>
  <div class="rv-checker no-print"><h3>${h(T.chk)}</h3>
  <div class="rv-unit">${el('span',X.unit)}<div class="rv-segs"><button type="button" class="rv-seg" data-rvunit="mg" aria-pressed="${S.unit==='mg'}" dir="ltr">mg/dL</button><button type="button" class="rv-seg" data-rvunit="mmol" aria-pressed="${S.unit==='mmol'}" dir="ltr">mmol/L</button></div></div>
  <div class="rv-calc">
    <label>${el('span',T.a1c)}<input type="number" inputmode="decimal" step="0.1" id="rvA1c" min="3" max="20"></label>
    <div><span id="rvAvgL">${h(X.avg[S.unit])}</span><b id="rvAvg" dir="ltr" hidden></b><span id="rvNeed" class="rv-need">${h(X.need)}</span></div>
    <label><span id="rvFpgL">${h(X.fpg[S.unit])}</span><input type="number" inputmode="decimal" step="${S.unit==='mg'?1:0.1}" id="rvFpg"></label>
  </div>
  ${gauge('A',T.a1c,false)}${gauge('F',X.fpg[S.unit],true)}${el('p',T.chkN,'rv-small')}</div>
  <h3 class="rv-h3">${h(T.calT)}</h3><div class="rv-tablewrap"><table class="rv-table"><thead><tr>${T.head.map(x=>el('th',x)).join('')}</tr></thead><tbody>${T.cal.map(([a,b])=>`<tr>${el('th',a)}${el('td',b)}</tr>`).join('')}</tbody></table></div>
  </section>`;
}
function faqHTML(){
  const F=R.faq;
  return `<section id="rvFaq">${head('rvFaq',F.h)}${F.q.map(([q,a])=>`<details class="rv-det"><summary>${h(q)}</summary>${el('p',a)}<button type="button" class="rv-share no-print" data-rvshare><span aria-hidden="true">📤</span><span>${h(X.share)}</span></button></details>`).join('')}
  <h3 class="rv-h3">${h(F.wT)}</h3><dl class="rv-words">${F.words.map(([w,d])=>`<div>${el('dt',w)}${el('dd',d)}</div>`).join('')}</dl></section>`;
}
/* range bar: [zone upper limits] on a fixed scale; colours low, normal, pre-diabetes, diabetes */
const COL=['#7b5ea7','#3f8f3f','#e3a21a','#c0442f'];
const SCALE={A:{lo:4,hi:10,cut:[5.7,6.5]},mg:{lo:50,hi:200,cut:[70,100,126]},mmol:{lo:2.8,hi:11.1,cut:[3.9,5.6,7]}};
function gauge(k,label,low){return `<div class="rv-gauge" id="rvG${k}" hidden><p><span id="rvG${k}L">${h(label)}</span>: <b id="rvG${k}V" dir="ltr"></b> <em id="rv${k==='A'?'A1c':'Fpg'}Z" aria-live="polite"></em></p><div class="rv-bar"></div><div class="rv-keys">${(low?[0,1,2,3]:[1,2,3]).map(i=>`<span style="--c:${COL[i]}">${h(X.zones[i])}</span>`).join('')}</div></div>`}
function paint(k,v,sc,cols){
  const g=root.querySelector('#rvG'+k);g.hidden=v===null;if(v===null)return;
  const stops=[sc.lo,...sc.cut,sc.hi],pos=x=>Math.max(0,Math.min(100,(x-sc.lo)/(sc.hi-sc.lo)*100));
  g.querySelector('.rv-bar').innerHTML=cols.map((c,i)=>`<i style="width:${pos(stops[i+1])-pos(stops[i])}%;background:${c}"></i>`).join('')+`<u style="left:${pos(v)}%"></u>`;
  root.querySelector('#rvG'+k+'V').textContent=v;
}
function checkNumbers(){
  const av=root.querySelector('#rvA1c').value,fv=root.querySelector('#rvFpg').value,a=+av,f=+fv,T=R.tests,mm=S.unit==='mmol';
  const set=(id,zone,text)=>{const n=root.querySelector(id);if(n.dataset.k===text)return;n.dataset.k=text;n.textContent=text;n.className=zone};
  const okA=av!==''&&a>=3&&a<=20,za=a>=6.5?2:a>=5.7?1:0;
  const avg=root.querySelector('#rvAvg');avg.hidden=!okA;root.querySelector('#rvNeed').hidden=okA;
  avg.textContent=okA?(mm?(1.59*a-2.59).toFixed(1):Math.round(28.7*a-46.7)):'';
  set('#rvA1cZ',okA?'z'+za:'',okA?T.z[za]:'');
  paint('A',okA?a:null,SCALE.A,COL.slice(1));
  const sc=SCALE[S.unit],okF=fv!==''&&(mm?f>=1.1&&f<=33:f>=20&&f<=600),low=f<sc.cut[0],zf=f>=sc.cut[2]?2:f>=sc.cut[1]?1:0;
  set('#rvFpgZ',okF?(low?'z2':'z'+zf):'',okF?(low?T.low:T.z[zf]):'');
  paint('F',okF?f:null,sc,COL);
}
function setUnit(u){
  if(u===S.unit)return;
  const box=root.querySelector('#rvFpg'),v=box.value;
  S.unit=u;save();
  if(v!=='')box.value=u==='mmol'?(+v/18.016).toFixed(1):Math.round(+v*18.016);
  box.step=u==='mg'?1:0.1;
  root.querySelector('#rvFpgL').textContent=X.fpg[u];root.querySelector('#rvGFL').textContent=X.fpg[u];root.querySelector('#rvAvgL').textContent=X.avg[u];
  root.querySelectorAll('[data-rvunit]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.rvunit===u));
  checkNumbers();
}

/* ---------- meal planner (engine in mealplan.js) ---------- */
window.MealPlan.pic=pic;
const mealOut=()=>(S.stage==='long'&&S.meal.track==='b'?`<p class="rv-alarm" role="alert">⚠️ <span>${h(X.longB)}</span></p>`:'')+(!window.Safe?'':!Safe.ready()?Safe.gate():Safe.gate()+(Safe.has('ckd')?renalHTML():window.MealPlan.view(S,h,el)));
function mealHTML(){
  const M=R.meal,m=S.meal;if(!m.track)m.track='a';
  const pick=(attr,list,cur)=>`<div class="rv-pick">${list.map(([v,i,l])=>`<button type="button" data-${attr}="${v}" aria-pressed="${v===cur}"><span aria-hidden="true">${i}</span>${el('b',l)}</button>`).join('')}</div>`;
  const seg=(attr,list,cur)=>`<div class="rv-segs">${list.map(([v,l])=>`<button type="button" class="rv-seg" data-${attr}="${v}" aria-pressed="${v===cur}">${h(l)}</button>`).join('')}</div>`;
  return `<section id="rvMeal" class="rv-meal">${head('rvMeal',M.h)}${el('p',M.sub)}${el('p',M.stop,'rv-warn')}
  <div class="no-print"><h3 class="rv-h3">${h(M.trackQ)}</h3>
  <div class="rv-tracks">${M.tracks.map(([v,n,tag,d])=>`<button type="button" data-rvtrack="${v}" aria-pressed="${v===m.track}">${el('em',tag)}${el('b',n)}${el('span',d)}</button>`).join('')}</div>
  <label class="rv-confirm" id="rvOkBox"${m.track==='b'?'':' hidden'}><input type="checkbox" id="rvOk"${m.ok?' checked':''}>${el('span',M.confirm)}</label>
  <h3 class="rv-h3">${h(M.q1)}</h3>${pick('rvcui',M.cui,m.cui)}
  <h3 class="rv-h3">${h(M.q2)}</h3>${pick('rvdiet',M.diet,m.diet)}
  <h3 class="rv-h3">${h(M.q3)}</h3>
  ${el('p',M.needSex,'rv-q')}${seg('rvsex',M.sex,m.sex)}
  <div class="rv-calc">
    <label>${el('span',M.age)}<input type="number" inputmode="numeric" data-rvm="age" value="${h(m.age||'')}" min="18" max="90"></label>
    <label>${el('span',M.wt)}<input type="number" inputmode="decimal" data-rvm="wt" value="${h(S.wt||'')}" min="35" max="250"></label>
    <label>${el('span',M.ht)}<input type="number" inputmode="numeric" data-rvm="ht" value="${h(S.ht||'')}" min="130" max="220"></label>
    <label>${el('span',M.actL)}<select data-rvm="act">${M.act.map(([v,l])=>`<option value="${v}"${+m.act===v?' selected':''}>${h(l)}</option>`).join('')}</select></label>
  </div>
  <div class="rv-prof" aria-live="polite">${profHTML()}</div>
  <h3 class="rv-h3">${h(M.q4)}</h3>${seg('rvmeds',M.meds,m.meds)}</div>
  ${longNote()}
  <div id="rvMealOut" aria-live="polite">${mealOut()}</div></section>`;
}
function draw(){
  root.innerHTML=`
  <header class="rv-hero"><p class="rv-kick">${h(U.kick)}</p>${el('h1',U.h1)}${el('p',U.intro,'rv-lead')}${el('p',U.word,'rv-word')}<button type="button" class="rv-start no-print" data-rvjump="rvMeal">${h(X.start)}</button></header>
  ${jumpHTML()}
  <section class="rv-stop">${el('h2',U.stopT)}<ul>${U.stop.map(x=>el('li',x)).join('')}</ul>
  <details class="rv-hypo">${`<summary>${h(X.hypoT)}</summary>`}${el('p',X.hypoWho)}<ol>${X.hypo.map(x=>el('li',x)).join('')}</ol>${el('p',X.hypoSos,'rv-sos')}${el('p',X.hypoN)}</details></section>
  ${understandHTML()}
  ${workHTML()}
  ${howHTML()}
  <section>${el('h2',U.evT,'rv-h2')}<div class="rv-ev">${U.ev.map(([n,d,u])=>`<div><b dir="ltr">${n}</b>${el('p',d)}<a href="${u}" target="_blank" rel="noopener">${h(U.src)}</a></div>`).join('')}</div></section>
  <section id="rvMods">${el('h2',U.modT,'rv-h2')}${has('ckd')?renalHTML():''}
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
    </div>
    <div class="rv-prof" aria-live="polite"></div>
    ${longNote()}
    <label class="rv-own">${el('span',X.goal)}<input type="text" id="rvOwn" maxlength="120" value="${h(S.own||'')}"></label>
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
  if(d.rvswap!==undefined){const [i,j]=d.rvswap.split(':').map(Number),m=S.meal,k=window.MealPlan.key(m,i,j);m.swap=m.swap||{};m.swap[k]=((m.swap[k]||0)+1)%window.MealPlan.pools(m)[j].length;save();root.querySelector('#rvMealOut').innerHTML=mealOut();const nb=root.querySelector(`[data-rvswap="${d.rvswap}"]`);if(nb)nb.focus({preventScroll:true});return}
  if(d.rvstage){setStage(d.rvstage);return}
  if(d.rvunit){setUnit(d.rvunit);return}
  if(d.rvcmp){const c=b.closest('.rv-cmp');c.dataset.show=d.rvcmp;c.querySelectorAll('[data-rvcmp]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  if(d.rvshare!==undefined){const box=b.closest('details'),text=box.querySelector('summary').textContent+'\n\n'+box.querySelector('p').textContent+'\n\n'+location.origin+location.pathname+'#reversal';window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener');return}
  const mk=d.rvcui?'cui':d.rvdiet?'diet':d.rvsex?'sex':d.rvtrack?'track':d.rvmeds?'meds':'';
  if(mk){S.meal[mk]=d.rvcui||d.rvdiet||d.rvsex||d.rvtrack||d.rvmeds;if(mk==='track')root.querySelector('#rvOkBox').hidden=S.meal.track!=='b';save();b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));root.querySelector('#rvMealOut').innerHTML=mealOut();return}
  if(d.rvmod!==undefined){S.mod=+d.rvmod;save();
    root.querySelectorAll('.rv-tab').forEach((x,i)=>{x.classList.toggle('on',i===S.mod);x.setAttribute('aria-selected',i===S.mod)});
    root.querySelectorAll('.rv-panel').forEach((x,i)=>x.classList.toggle('on',i===S.mod))}
  else if(d.rvwho||d.rvlen){if(d.rvwho){setStage(d.rvwho==='pre'?(S.stage==='ir'?'ir':'pre'):(S.stage==='long'?'long':'early'))}else{S.len=+d.rvlen;save();planBody()}
    const n=root.querySelector(d.rvwho?`[data-rvwho="${S.who}"]`:`[data-rvlen="${S.len}"]`);if(n)n.focus({preventScroll:true})}
  else if(d.rvprint!==undefined)window.print();
  else if(d.rvreset!==undefined){S.ticks={};save();planBody()}
});
root.addEventListener('input',e=>{
  const x=e.target,id=x.id;
  if(id==='rvA1c'||id==='rvFpg'){checkNumbers();return}
  if(id==='rvOwn'){S.own=x.value;save();return}
  const k=x.dataset.rvm||(id==='rvWt'?'wt':id==='rvHt'?'ht':'');if(!k)return;
  if(k==='wt'||k==='ht'){
    S[k]=x.value;
    root.querySelectorAll(`[data-rvm="${k}"],#${k==='wt'?'rvWt':'rvHt'}`).forEach(o=>{if(o!==x)o.value=S[k]});
  }else S.meal[k]=x.value;
  calc();save();root.querySelector('#rvMealOut').innerHTML=mealOut();
});
root.addEventListener('change',e=>{if(e.target.id==='rvOk'){S.meal.ok=e.target.checked;save();root.querySelector('#rvMealOut').innerHTML=mealOut();return}const k=e.target.dataset.rvtick;if(k===undefined)return;if(e.target.checked)S.ticks[k]=1;else delete S.ticks[k];save();progress()});

/* summary of the same profile on the My Plan tab */
function planItems(){
  return R.plan[S.len].reduce((all,m)=>all.concat(m.items.concat(S.who==='pre'?m.pre:m.dm).map((x,i)=>({id:m.label[0]+'.'+(i<m.items.length?i:S.who),text:x,month:m.label[0]}))),[]).filter(x=>kidneyOK(x.text));
}
function drawMine(){
  const box=document.getElementById('rvMyPlan');if(!box)return;
  const M=R.meal,m=S.meal,p=profile(),used=S.stage||S.wt||S.own||m.cui||Object.keys(S.ticks).length;
  const open=`<a class="rv-go no-print" href="#reversal">${h(X.open)}</a>`;
  if(!used){box.innerHTML=`<div class="rv-mine">${el('h2',X.mine)}${el('p',X.none)}${open}</div>`;return}
  const pick=(list,v,i)=>{const r=list.find(x=>x[0]===v);return r?r[i]:''};
  const T=window.MealPlan.target(S),stage=S.stage?R.und.st[STAGES.indexOf(S.stage)][0]:(S.who==='dm'?U.dm:U.pre);
  const row=(k,v,num)=>v?`<div>${el('dt',k)}<dd${num?' dir="ltr"':''}>${h(v)}</dd></div>`:'';
  const items=planItems(),done=items.filter(x=>S.ticks[x.id]),todo=items.filter(x=>!S.ticks[x.id]).slice(0,3);
  const li=x=>`<li><label><input type="checkbox" data-rvtick="${x.id}"${S.ticks[x.id]?' checked':''}>${el('span',safeText(x.text))}</label></li>`;
  box.innerHTML=`<div class="rv-mine">${el('h2',X.mine)}<dl>
    ${row(X.stage,stage)}${row(X.track,m.track&&(m.cui||m.ok)?pick(M.tracks,m.track,1):'')}${row(X.food,pick(M.cui,m.cui,2))}${row(X.diet,pick(M.diet,m.diet,2))}
    ${row(X.kcal,T.kcal?String(T.kcal):'',true)}${row(X.len,S.len===12?U.p12:U.p6)}${p?row(X.bmi,p.bmi.toFixed(1),true)+row(X.range,p.target,true)+row(X.first,p.first,true):''}${row(X.goal,S.own)}</dl>
    ${S.stage==='long'?`<div class="rv-note">${el('p',X.long)}</div>`:''}
    <h3><span>${h(X.done)}</span>: <span dir="ltr">${done.length} / ${items.length}</span></h3><ul>${done.map(li).join('')}</ul>
    ${todo.length?`${el('h3',X.next)}<ul>${todo.map(li).join('')}</ul>`:''}
    ${el('p',X.local,'rv-small')}${open}</div>`;
}
document.addEventListener('change',e=>{
  const k=e.target.dataset&&e.target.dataset.rvtick;if(k===undefined||!e.target.closest('#rvMyPlan'))return;
  if(e.target.checked)S.ticks[k]=1;else delete S.ticks[k];
  save();planBody();
  const n=document.querySelector(`#rvMyPlan [data-rvtick="${k}"]`);if(n)n.focus({preventScroll:true});
});

/* sticky section bar: mark the section being read */
let spyWait=0;
function spy(){
  spyWait=0;const nav=root.querySelector('.rv-jump');if(!nav||!nav.offsetParent)return;
  document.documentElement.style.setProperty('--rvj',nav.offsetHeight+'px');
  const line=nav.getBoundingClientRect().bottom+40;let cur='';
  R.jump.forEach(([id])=>{const x=root.querySelector('#'+id);if(x&&x.getBoundingClientRect().top<=line)cur=id});
  nav.querySelectorAll('button').forEach(b=>{
    const on=b.dataset.rvjump===cur;
    if(on&&!b.classList.contains('on')){const r=b.getBoundingClientRect(),n=nav.getBoundingClientRect();nav.scrollBy({left:r.left+r.width/2-(n.left+n.width/2)})}
    b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');
  });
}
const spyLater=()=>{if(!spyWait)spyWait=requestAnimationFrame(spy)};
addEventListener('scroll',spyLater,{passive:true});addEventListener('resize',spyLater);addEventListener('hashchange',()=>{drawMine();spyLater()});

/* the large "how to reverse" column shown on Home, Condition Guide and Condition Library */
const banner=`<a class="rv-banner" href="#reversal"><span class="rv-bic" aria-hidden="true">🔁</span><span class="rv-btx">${el('strong',U.bannerT)}${el('span',U.bannerD)}</span><span class="rv-go">${h(U.go)}</span></a>`;
document.querySelectorAll('[data-rvbanner]').forEach(x=>x.innerHTML=banner);
draw();drawMine();spyLater();
document.addEventListener('safety-change',()=>{draw();drawMine()});
/* open every fold-out on paper */
addEventListener('beforeprint',()=>root.querySelectorAll('details').forEach(x=>x.open=true));
})();
