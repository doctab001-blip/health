/* Phones only: long pages start folded. The styles that hide content are inside a max-width media query. */
(function(){
const rv=document.getElementById('rvRoot'),grid=document.getElementById('wlExGrid');
if(rv){
  const fold=()=>rv.querySelectorAll(':scope > section:not(.rv-stop)').forEach(s=>{
    const t=s.querySelector(':scope > .rv-h2');if(!t||s.classList.contains('rv-fold'))return;
    s.classList.add('rv-fold');t.tabIndex=0;t.setAttribute('aria-expanded','false');
  });
  const set=(s,on)=>{s.classList.toggle('open',on);s.querySelector(':scope > .rv-h2').setAttribute('aria-expanded',on)};
  const toggle=e=>{const t=e.target.closest('.rv-fold > .rv-h2');if(t&&matchMedia('(max-width:640px)').matches){e.preventDefault();set(t.parentElement,!t.parentElement.classList.contains('open'))}};
  rv.addEventListener('click',toggle);
  rv.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')toggle(e)});
  /* capture: open the section before the page scrolls to it */
  rv.addEventListener('click',e=>{const b=e.target.closest('[data-rvjump]');if(!b)return;const x=rv.querySelector('#'+b.dataset.rvjump),s=x&&x.closest('.rv-fold');if(s)set(s,true)},true);
  fold();new MutationObserver(fold).observe(rv,{childList:true});
}
if(grid){
  const b=document.createElement('button');b.type='button';b.className='pill-btn wl-big m-more wl-noprint mt-3';
  const label=()=>{const all=grid.classList.contains('all'),l=window.I18N?I18N.lang:'en';
    b.textContent=({en:all?'Show fewer':'Show all exercises',hi:all?'कम दिखाएँ':'सारी कसरतें देखें',ur:all?'کم دکھائیں':'تمام ورزشیں دیکھیں'})[l];
    b.setAttribute('aria-expanded',all);b.hidden=grid.children.length<5};
  b.onclick=()=>{grid.classList.toggle('all');label()};
  grid.after(b);label();new MutationObserver(label).observe(grid,{childList:true});
  new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
}
})();
