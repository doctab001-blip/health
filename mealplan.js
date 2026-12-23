/* Meal planner engine and view: three type 2 diabetes remission tracks. */
(function(){
const R=window.REV,M=R&&R.meal;if(!M)return;
const F=M.F,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const MAIN=[0,1,3];

/* ---- targets ---- */
function target(S){
  const m=S.meal,w=+S.wt,ht=+S.ht,age=+m.age;
  if(age&&age<18)return {msg:M.young};
  const need=[[!m.track,M.needTrack],[!m.cui,M.needCui],[!m.diet,M.needDiet],[!m.sex,M.needSex],[!(age>=18&&age<=90),M.age],[!(w>=35&&w<=250),M.wt],[!(ht>=130&&ht<=220),M.ht],[!m.meds,M.needMeds],[m.track==='b'&&!m.ok,M.needOk]].filter(x=>x[0]).map(x=>x[1]);
  if(need.length)return {need};
  if(m.track==='b'&&(age<20||age>65))return {msg:M.ageB};
  const bmi=w/Math.pow(ht/100,2);
  if(bmi<18.5)return {msg:M.thin};
  if(m.track==='b'&&bmi<21)return {msg:M.thinB};
  const man=m.sex==='m',use=(10*w+6.25*ht-5*age+(man?5:-161))*(+m.act||1.2);
  let kcal;
  if(m.track==='b')kcal=man?1000:950;
  else{const def=m.track==='a'?450:500;kcal=bmi>=23?Math.max(man?1500:1200,Math.min(use-def,2600)):Math.min(use,3000)}
  const ibw=(man?50:45.5)+2.3*Math.max(0,ht/2.54-60),adj=w>ibw?ibw+.4*(w-ibw):w;
  const protein=Math.round(clamp(1.2*(m.track==='a'?ibw:adj),85,m.track==='b'?95:105));
  return {kcal:Math.round(kcal/50)*50,use:Math.round(use/50)*50,protein,track:m.track};
}

/* ---- building one day ---- */
/* Nut or seed allergy: these foods are removed or replaced, and dishes named after them are not offered. */
const nutOn=()=>!!(window.Safe&&Safe.has('nut'));
const NUTSWAP={nuts:'',pine:'',chia:'',flax:'',psy:'',satay:'chutney',pesto:'oil',amilk:'milk',coco:'',afroti:'roti'};
const NUTNAME=/nut|almond|walnut|pistachio|cashew|peanut|pesto|satay|chia|flax|sesame|seed/i;
const food=k=>nutOn()&&k==='oil'?{...F.oil,n:WL_S.oilNut[0]}:F[k];
const parse=str=>str.split(', ').map(x=>{let [k,q]=x.split(' ');if(nutOn()&&k in NUTSWAP){k=NUTSWAP[k];if(k==='roti')q=1}return k?{k,f:food(k),base:+q,q:+q}:null}).filter(Boolean);
const tot=(items,i)=>items.reduce((a,x)=>a+x.f.v[i]*x.q,0);
const all=meals=>meals.reduce((a,m)=>a.concat(m.items),[]);
const dayTot=(meals,i)=>tot(all(meals),i);
const snap=(q,step)=>Math.round(q/step)*step;
function add(meal,k,q,max){if(nutOn()&&k in NUTSWAP)return false;let x=meal.items.find(y=>y.k===k);if(!x){x={k,f:food(k),base:q,q:0};meal.items.push(x)}if(x.q+F[k].step>max+1e-9)return false;x.q+=F[k].step;return true}

function buildDay(dishes,T){
  const c=T.track==='c',maxNet=c?107:61,floorFib=c?36:31,capMeal=34.4;
  const meals=dishes.map(d=>({emoji:d[0],dish:d[1],items:parse(d[2]).filter(x=>c?x.f.role!=='L':x.f.role!=='G')}));
  const each=clamp((T.protein-8)/3,26,34),floorMeal=25.5;
  const net=()=>dayTot(meals,1),kc=()=>dayTot(meals,0),pro=()=>dayTot(meals,2);
  const lean=x=>x.f.v[0]/x.f.v[2];
  /* add a little protein to a meal: its own leanest protein food, else protein powder */
  function bump(meal){
    const room=capMeal+.6-tot(meal.items,2);
    const own=meal.items.filter(x=>x.f.role==='P'&&x.k!=='whey'&&x.k!=='side'&&lean(x)<=10.5&&x.f.v[1]/x.f.v[2]<=.4&&x.f.v[2]*x.f.step<=room&&x.q+x.f.step<=x.base*2.8).sort((a,b)=>lean(a)-lean(b))[0];
    if(own){own.q+=own.f.step;return true}
    return F.side.v[2]*.5<=room+2&&add(meal,'side',1,1.5);
  }
  function fixProtein(){
    MAIN.forEach(j=>{for(let n=0;n<40&&tot(meals[j].items,2)<floorMeal;n++)if(!bump(meals[j]))break});
    for(let n=0;n<60&&pro()<T.protein;n++){
      const order=MAIN.slice().sort((a,b)=>tot(meals[a].items,2)-tot(meals[b].items,2));
      if(!order.some(j=>bump(meals[j])))break;
    }
  }
  /* keep each main meal at about 25-35 g protein */
  function capProtein(){
    MAIN.forEach(j=>{for(let n=0;n<60&&tot(meals[j].items,2)>capMeal;n++){
      const now=tot(meals[j].items,2);
      const x=meals[j].items.filter(y=>y.f.v[2]>0&&y.f.role!=='F'&&y.q-y.f.step>=(y.f.role==='P'?0:y.base*.4)-1e-9&&y.q>y.f.step+1e-9&&now-y.f.v[2]*y.f.step>=floorMeal&&!(c&&y.f.role==='G')).sort((a,b)=>(b.f.role==='P')-(a.f.role==='P')||lean(b)-lean(a))[0];
      if(!x)break;x.q-=x.f.step;
    }});
  }
  function fixCarbs(){
    const rank={V:0,B:1,G:2,L:3,P:20};
    for(let n=0;n<80&&net()>maxNet;n++){
      const x=all(meals).filter(y=>y.f.role!=='F'&&y.f.v[1]*y.f.step>=1&&y.q>y.f.step+1e-9).sort((a,b)=>rank[a.f.role]+10*inSnack(a)-rank[b.f.role]-10*inSnack(b)||b.f.v[1]*b.q-a.f.v[1]*a.q)[0];
      if(!x)break;x.q-=x.f.step;
    }
    if(!c)return;
    for(let n=0;n<60&&net()<93;n++){
      const x=all(meals).filter(y=>y.f.role==='G'&&net()+y.f.v[1]*y.f.step<=maxNet).sort((a,b)=>a.q/a.base-b.q/b.base)[0];
      if(!x)break;x.q+=x.f.step;
    }
  }
  const fixFibre=()=>{const order=[1,3,0,1,3,0,2,1,3,0,2,2];for(let n=0;n<order.length&&dayTot(meals,3)<floorFib;n++)add(meals[order[n]],'psy',1,4)};
  const maxFat={oil:2,nuts:30,avo:.75,pesto:2,pine:20,coco:4,satay:2};
  const VEG=/^(salad|sabzi|stir|broc|zoodle|zucchini|spinach|bokchoy|asparagus|cauli|konjac|miso|vsoup|sambar|curd|raita|sticks)$/;
  const inSnack=y=>meals[2].items.includes(y);
  const TRIM=/^(nuts|chia|flax|sticks|vsoup|curd|raita|sambar|dal|chana|rajma|beans|lentil|amilk|milk|rchana|berry|apple|salad|sabzi|stir|broc|zoodle|zucchini|spinach|bokchoy|asparagus|cauli|konjac|afroti)$/;
  function fixKcal(){
    for(let n=0;n<220;n++){
      const gap=T.kcal-kc();
      if(Math.abs(gap)<=30)break;
      if(gap>0){
        /* real food first: restore trimmed portions, then measured fats, then bigger vegetable servings */
        const fits=y=>y.f.v[1]*y.f.step<=Math.max(0,maxNet-net())+1e-9&&y.f.v[0]*y.f.step<=gap+40;
        let x=all(meals).filter(y=>y.f.role!=='F'&&y.f.role!=='P'&&y.k!=='psy'&&y.q+y.f.step<=y.base+1e-9&&fits(y)).sort((a,b)=>a.q/a.base-b.q/b.base)[0];
        if(!x)x=all(meals).filter(y=>y.f.role==='F'&&y.q+y.f.step<=(maxFat[y.k]||2)).sort((a,b)=>a.q/a.base-b.q/b.base)[0];
        if(x){x.q+=x.f.step;continue}
        if(add(meals[2],'nuts',1,30)||add(meals[1],'oil',1,2)||add(meals[3],'oil',1,2)||add(meals[0],'nuts',1,30)||add(meals[1],'nuts',1,20)||add(meals[3],'nuts',1,20)||add(meals[1],'avo',.25,.5)||add(meals[3],'avo',.25,.5))continue;
        x=all(meals).filter(y=>VEG.test(y.k)&&y.q+y.f.step<=Math.min(Math.max(y.base,1)*2,2.5)+1e-9&&fits(y)&&dayTot(meals,3)+y.f.v[3]*y.f.step<=55).sort((a,b)=>a.q/a.base-b.q/b.base)[0];
        if(x){x.q+=x.f.step;continue}
        if(c){const g=all(meals).find(y=>y.f.role==='G'&&net()+y.f.v[1]*y.f.step<=maxNet);if(g){g.q+=g.f.step;continue}}
        if(MAIN.some(j=>bump(meals[j])))continue;
        if(add(meals[0],'oil',1,2)||add(meals[1],'oil',1,3)||add(meals[3],'oil',1,3)||add(meals[2],'nuts',1,40)||add(meals[0],'avo',.25,.5)||add(meals[1],'nuts',1,40)||add(meals[3],'nuts',1,40)||add(meals[0],'nuts',1,40))continue;
        break;
      }
      const fat=all(meals).filter(y=>y.f.role==='F'&&y.q>0).sort((a,b)=>b.q/b.base-a.q/a.base)[0];
      if(fat){fat.q-=fat.f.step;continue}
      const spare=all(meals).filter(y=>!inSnack(y)&&TRIM.test(y.k)&&y.q-y.f.step>=Math.max(y.f.step,y.base*.4)-1e-9&&dayTot(meals,3)-y.f.v[3]*y.f.step>=floorFib&&!(c&&net()-y.f.v[1]*y.f.step<93)).sort((a,b)=>b.f.v[0]*b.f.step-a.f.v[0]*a.f.step)[0];
      if(spare){spare.q-=spare.f.step;continue}
      let done=false;
      for(const j of MAIN.slice().sort((a,b)=>tot(meals[b].items,2)-tot(meals[a].items,2))){
        const p=meals[j].items.filter(y=>y.f.role==='P'&&y.k!=='whey'&&y.k!=='side'&&y.q-y.f.step>1e-9&&tot(meals[j].items,2)-y.f.v[2]*y.f.step>=floorMeal&&pro()-y.f.v[2]*y.f.step>=T.protein).sort((a,b)=>lean(b)-lean(a))[0];
        if(p){p.q-=p.f.step;done=true;break}
      }
      if(done)continue;
      /* swap part of a richer protein food for protein powder */
      const rich=MAIN.map(j=>({m:meals[j],p:meals[j].items.filter(y=>y.f.role==='P'&&y.k!=='whey'&&y.k!=='side'&&y.q>y.f.step&&lean(y)>6.5).sort((a,b)=>lean(b)-lean(a))[0]})).filter(x=>x.p&&!x.m.items.some(y=>(y.k==='whey'||y.k==='side')&&y.q>=1.25)&&tot(x.m.items,2)+F.side.v[2]*.5-x.p.f.v[2]*x.p.f.step>=floorMeal).sort((a,b)=>lean(b.p)-lean(a.p))[0];
      if(rich){
        const keep=Math.max(floorMeal,Math.min(tot(rich.m.items,2),capMeal)),before=kc();
        if(add(rich.m,'side',1,1.5)){while(rich.p.q-rich.p.f.step>1e-9&&tot(rich.m.items,2)-rich.p.f.v[2]*rich.p.f.step>=keep-1.5&&tot(rich.m.items,2)-rich.p.f.v[2]*rich.p.f.step>=floorMeal)rich.p.q-=rich.p.f.step;
          if(kc()<before-5)continue}
      }
      /* last resort: drop an isabgol-free extra below its usual size */
      const last=all(meals).filter(y=>(!inSnack(y)||T.track==='b'||T.kcal<=1250)&&TRIM.test(y.k)&&y.q>y.f.step+1e-9&&!(c&&net()-y.f.v[1]*y.f.step<93)).sort((a,b)=>b.f.v[0]*b.f.step-a.f.v[0]*a.f.step)[0];
      if(!last)break;last.q-=last.f.step;
    }
  }
  /* starting protein portions */
  MAIN.forEach(j=>{const it=meals[j].items,P=it.filter(x=>x.f.role==='P');if(!P.length)return;
    const rest=tot(it.filter(x=>x.f.role!=='P'),2),factor=clamp((each-rest)/tot(P,2),.35,2.6);
    P.forEach(x=>x.q=Math.max(x.f.step,snap(x.base*factor,x.f.step)));
  });
  /* settle: each pass repairs what the previous one disturbed */
  for(let pass=0;pass<4;pass++){fixProtein();capProtein();fixCarbs();fixFibre();fixKcal()}
  capProtein();fixCarbs();fixProtein();fixFibre();fixCarbs();
  /* rapid reset: never go above the 1,050 kcal ceiling */
  if(T.track==='b')for(let n=0;n<80&&kc()>1035;n++){
    const x=all(meals).filter(y=>y.k!=='psy'&&y.q>y.f.step+1e-9&&dayTot(meals,3)-y.f.v[3]*y.f.step>=30.5&&pro()-y.f.v[2]*y.f.step>=86&&MAIN.every(j=>!meals[j].items.includes(y)||tot(meals[j].items,2)-y.f.v[2]*y.f.step>=25)).sort((a,b)=>b.f.v[0]*b.f.step-a.f.v[0]*a.f.step)[0];
    if(!x)break;x.q-=x.f.step;
  }
  /* no more isabgol than the fibre floor needs */
  for(let n=0;n<12&&dayTot(meals,3)-4>=floorFib+2;n++){const m=meals.find(m=>m.items.some(x=>x.k==='psy'&&x.q>=1));if(!m)break;m.items.find(x=>x.k==='psy'&&x.q>=1).q-=1}
  /* round once per item so items, meals and the day always add up */
  meals.forEach(m=>{m.items=m.items.filter(x=>x.q>1e-9);
    m.items.forEach(x=>x.v=[Math.round(x.f.v[0]*x.q/5)*5,Math.round(x.f.v[1]*x.q),Math.round(x.f.v[2]*x.q),Math.round(x.f.v[3]*x.q)]);
    m.v=[0,1,2,3].map(i=>m.items.reduce((a,x)=>a+x.v[i],0))});
  return {meals,v:[0,1,2,3].map(i=>meals.reduce((a,m)=>a+m.v[i],0))};
}

/* ---- which dishes: four meal slots, each with its own alternatives ---- */
function pools(m){
  const c=m.cui,d=m.diet,p=[M.b[c][d],M.l[c][d],M.snack[c],M.d[c][d]];
  if(m.track==='b'){p[0]=M.shake;p[3]=M.soup[c][d]}
  return nutOn()?p.map(list=>list.filter(x=>!NUTNAME.test(x[1]))):p;
}
const key=(m,day,slot)=>[m.track,m.cui,m.diet,day,slot].join('-');
function dayPlan(S,T,day){
  const m=S.meal,p=pools(m);
  const dishes=p.map((list,slot)=>list[(day+slot+((m.swap||{})[key(m,day,slot)]||0))%list.length]);
  return buildDay(dishes,T);
}

window.MealPlan={target,dayPlan,pools,key,
view(S,h,el){
  const m=S.meal,T=target(S);
  const alarm=(m.meds==='ins'||m.track==='b'?`<p class="rv-alarm" role="alert">⚠️ <span>${h(M.alarm)}</span></p>`:'')+(m.meds==='met'&&(m.track==='a'||m.track==='b')?`<p class="rv-alarm" role="alert">⚠️ <span>${h(M.sglt)}</span></p>`:'');
  if(T.need)return alarm+`<div class="rv-wait">${el('p',M.still)}<ul>${T.need.map(x=>`<li>${h(x)}</li>`).join('')}</ul></div>`;
  if(T.msg)return alarm+el('p',T.msg,'rv-warn');
  const d=m.day||0,names=R.food.week.map(x=>x[0]),P=pools(m);
  const num=x=>`<b dir="ltr">${x}</b>`;
  const card=(meal,i,j)=>`<article>${el('p',M.order,'rv-order')}${el('h4',M.meals[j])}<p class="rv-dish"><span aria-hidden="true">${meal.emoji}</span>${el('b',meal.dish)}</p>
    <ul>${meal.items.map(x=>`<li>${el('span',x.f.n)}<em>${num(+x.q.toFixed(2))} ${el('span',M.units[x.f.u])}<small>${num(x.v[0])} ${el('span',M.kcal)}</small></em></li>`).join('')}</ul>
    <p class="rv-mk">${num(meal.v[0])} ${el('span',M.kcal)} • ${num(meal.v[1])} ${el('span',M.netL)} • ${num(meal.v[2])} ${el('span',M.proL)}</p>
    ${P[j].length>1?`<button type="button" class="rv-swap no-print" data-rvswap="${i}:${j}">🔁 <span>${h(M.swap)}</span></button>`:''}
    ${j===1||j===3?el('p',M.move,'rv-move-tip'):''}</article>`;
  return alarm+(m.track==='b'?el('p',M.phase,'rv-phase'):'')+`<div class="rv-kcal"><div>${el('span',M.rec)}<b dir="ltr">${T.kcal}</b></div><div>${el('span',M.use)}<b dir="ltr">${T.use}</b></div></div>
  <div class="rv-figs rv-taste no-print">${M.photos[m.cui].filter(k=>!(nutOn()&&NUTNAME.test((R.img[k]||[])[1]||''))).map(window.MealPlan.pic).join('')}</div>
  <div class="rv-segs rv-days no-print">${names.map((n,i)=>`<button type="button" class="rv-seg" data-rvday="${i}" aria-pressed="${i===d}">${h(n)}</button>`).join('')}</div>
  ${names.map((n,i)=>{const day=dayPlan(S,T,i);return `<div class="rv-dayplan${i===d?' on':''}"><h3 class="rv-h3">${h(n)}</h3>
    <div class="rv-pills">${M.pills.map((l,k)=>`<div>${el('span',l)}${num(day.v[k])}</div>`).join('')}</div>
    <div class="rv-meals">${day.meals.map((meal,j)=>card(meal,i,j)).join('')}</div></div>`}).join('')}
  ${el('p',(nutOn()?WL_S.noteNut[0]:M.note),'rv-small')}`;
}};
})();
