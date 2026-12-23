/* One safety screen for every food suggestion on the site. CLINICAL RULES: change them only with the site owner's sign-off. */
(function(){
'use strict';
const KEY='nha:wl:screen',ALL=['thin','dm','ckd','nut','none'];
let mem=[];
const clean=v=>(Array.isArray(v)?v:[]).filter(k=>ALL.includes(k));
const get=()=>{try{return clean(JSON.parse(localStorage.getItem(KEY)||'[]'))}catch(e){return mem}};
const set=a=>{mem=clean(a);try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){}document.dispatchEvent(new CustomEvent('safety-change'))};
const lang=()=>typeof uiLang==='function'?uiLang():'en';
const T=k=>WL_S[k][lang()==='hi'?1:lang()==='ur'?2:0];
function gate(){
  const sel=get();
  const form=`<form class="safe-form" novalidate><p class="font-semibold text-obsidian-900">${T('q')}</p><p class="text-sm text-stone-700 mb-2">${T('qsub')}</p><div class="grid gap-2 sm:grid-cols-2">${ALL.map(k=>`<label class="wl-opt"><input type="checkbox" value="${k}" ${sel.includes(k)?'checked':''}><span>${T(k)}${k==='ckd'?`<small class="block text-stone-600">${T('ckdHint')}</small>`:''}</span></label>`).join('')}</div><p class="safe-err text-sm font-semibold text-[#8c2318] mt-2" role="alert"></p><button type="submit" class="pill-btn on mt-2">${T('gSave')}</button></form>`;
  const box=inner=>`<div class="safe-own card p-2 sm:p-4 my-4 border-s-8 border-[#a33e30] no-print">${inner}</div>`;
  if(!sel.length)return box(`<p class="serif text-2xl font-semibold text-obsidian-900 mb-1">${T('gTitle')}</p>${form}`);
  return box(`<details><summary class="cursor-pointer text-sm"><b>${T('gDone')}</b> ${sel.map(T).join(' · ')} <u>${T('gChange')}</u></summary><div class="mt-3">${form}</div></details>`);
}
document.addEventListener('change',e=>{const f=e.target.closest&&e.target.closest('.safe-form');if(!f||!e.target.checked)return;const none=e.target.value==='none';f.querySelectorAll('input').forEach(c=>{if((c.value==='none')!==none)c.checked=false})});
document.addEventListener('submit',e=>{const f=e.target.closest&&e.target.closest('.safe-form');if(!f)return;e.preventDefault();
  const v=[...f.querySelectorAll('input:checked')].map(c=>c.value);
  if(!v.length){f.querySelector('.safe-err').textContent=T('err');return}
  set(v)});
window.Safe={get,set,gate,ready:()=>get().length>0,has:k=>get().includes(k),redraw:()=>document.dispatchEvent(new CustomEvent('safety-change'))};
})();
