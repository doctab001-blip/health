/* i18n core: language state, translation tables and a DOM translator.
   The page's own render functions keep producing English; this layer swaps text nodes to the chosen language,
   so every view (including ones added later) is covered without per-function edits.
   Data files it reads (all optional per language): UI, LABELS, LEGAL, RISK_I18N, ENTRY_NAMES, ENTRY_ALT,
   ENTRY_I18N, GLOSS.  Add a language by adding its files and an entry in META. */
(function(){
'use strict';
var KEY='nha.lang',LANGS=['en','hi','ur'];
var META={en:{dir:'ltr',loc:'en-GB',sep:', '},hi:{dir:'ltr',loc:'hi-IN',sep:', '},ur:{dir:'rtl',loc:'ur-PK',sep:'، '}};
var NOTR=window.I18N_SKIP||'#nlangBar-none';
/* Some areas have their own Hindi; Urdu may need a different (smaller) skip list. */
function notr(){return lang==='ur'&&window.I18N_SKIP_UR||NOTR}
var lang='en',ctx=null,rev={},pats=[],glossRes=null,booted=false,busy=false;
var origText=new WeakMap(),origHTML=new WeakMap();
var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,NOSCRIPT:1};
var P2VIEWS=['terrain','protocols','physiology'];

function norm(s){return String(s).replace(/\s+/g,' ').trim()}
function keepWS(raw,t){var a=raw.match(/^\s*/)[0],b=raw.match(/\s*$/)[0];return a+t+b}
function ui(l){return (window.UI&&window.UI[l])||{}}
function T(key){
  var v=ui(lang)[key];if(v===undefined)v=ui('en')[key];
  if(typeof v==='function')return v.apply(null,[].slice.call(arguments,1));
  return v;
}
function readLang(){try{var v=localStorage.getItem(KEY);if(LANGS.indexOf(v)>-1)return v}catch(e){}return 'en'}
function saveLang(l){try{localStorage.setItem(KEY,l)}catch(e){}}

/* ---------- label helpers (organs, minerals, preparations, practitioners, conditions) ---------- */
function lab(group,k){var L=window.LABELS&&window.LABELS[lang];return L&&L[group]&&L[group][k]}
function CL(k){var C=ctx?ctx.COND:COND;return (lang!=='en'&&lab('cond',k))||C[k].l}
function joinLabels(arr){return arr.join(META[lang].sep)}
/* split "A, B (x, y), C" back into known English condition labels; null if any part is unknown */
function parseLabels(s){
  var labs=Object.keys(ctx.COND).map(function(k){return [k,ctx.COND[k].l]}).sort(function(a,b){return b[1].length-a[1].length});
  var out=[],rest=s;
  while(rest){
    var hit=labs.filter(function(p){return rest.indexOf(p[1])===0&&(rest.length===p[1].length||rest.substr(p[1].length,2)===', ')})[0];
    if(!hit)return null;
    out.push(hit[0]);rest=rest.slice(hit[1].length);if(rest.indexOf(', ')===0)rest=rest.slice(2);
  }
  return out;
}

/* ---------- build the English -> current-language table ---------- */
function buildTables(){
  rev={};pats=[];glossRes=null;
  if(lang==='en'){return}
  var en=ui('en'),tg=ui(lang);
  function add(e,t){if(e==null||t==null||t==='')return;var n=norm(e);if(n&&rev[n]===undefined)rev[n]=t}
  Object.keys(en).forEach(function(k){var e=en[k],t=tg[k];if(typeof e==='string'&&typeof t==='string'&&t.indexOf('<')<0)add(e,t)});
  var L=window.LABELS&&window.LABELS[lang];
  if(L){
    ['organ','mineral','prep','kind'].forEach(function(g){Object.keys(L[g]||{}).forEach(function(k){add(k,L[g][k])})});
    if(ctx){Object.keys(L.pr||{}).forEach(function(k){if(ctx.PR[k])add(ctx.PR[k].name,L.pr[k])});
      Object.keys(L.cond||{}).forEach(function(k){if(ctx.COND[k])add(ctx.COND[k].l,L.cond[k])})}
  }
  var P2=window.P2&&window.P2[lang],P2E=window.P2_EN;
  if(P2&&P2E)Object.keys(P2).forEach(function(i){add(P2E[i],P2[i])});
  var P2X=window.P2X&&window.P2X[lang];
  if(P2X)Object.keys(P2X).forEach(function(k){add(k,P2X[k])});
  var RI=window.RISK_I18N&&window.RISK_I18N[lang];
  if(RI&&ctx&&ctx.RISKS)ctx.RISKS.forEach(function(r,i){if(RI[i]){add(r[0]||r.n,RI[i].n);add(r[1]||r.d,RI[i].d)}});
  var EN=window.ENTRY_NAMES||{},EI=(window.ENTRY_I18N||{})[lang]||{};
  var splitEn=/(?<=[.;])\s+/,splitT=/(?<=[.;؛।۔])\s+/,stripEn=/[;.]\s*$/,stripT=/[;.؛।۔]\s*$/;
  if(ctx)ctx.DB.forEach(function(x){
    if(EN[x.s]&&EN[x.s][lang])add(x.n,EN[x.s][lang]);
    var tr=EI[x.s];if(!tr)return;
    if(tr.t)add(x.t,tr.t);if(tr.mo)add(x.mo,tr.mo);if(tr.c){
      add(x.c,tr.c);
      var a=x.c.split(splitEn).map(function(c){return c.replace(stripEn,'').trim()}).filter(Boolean);
      var b=tr.c.split(splitT).map(function(c){return c.replace(stripT,'').trim()}).filter(Boolean);
      if(a.length===b.length)a.forEach(function(c,i){add(c,b[i])});
    }
  });
  /* patterns for strings the page composes from numbers, dates and lists */
  pats=[
   [/^(\d+) foods and herbs filterable by practitioner, organ system, mineral profile, and evidence grade\.$/,function(m){return T('card.database.d',m[1])}],
   [/^Phase 0(\d)$/,function(m){var P=window.P2X&&window.P2X.phase;return P?(lang==='hi'?P[0]:P[1])+' 0'+m[1]:null}],
   [/^(\d+) database entries →$/,function(m){return lang==='hi'?m[1]+' डेटाबेस एंट्री →':m[1]+' ڈیٹابیس اندراجات →'}],
   [/^(.+, .+)$/,function(m){if(!ctx||!ctx.PR)return null;var names={};Object.keys(ctx.PR).forEach(function(k){names[ctx.PR[k].name]=1});var ps=m[1].split(', ');for(var i=0;i<ps.length;i++){if(!names[ps[i]]||rev[norm(ps[i])]===undefined)return null}return ps.map(function(p){return rev[norm(p)]}).join(META[lang].sep)}],
   [/^My list \((\d+)\)$/,function(m){return T('nav.saved')+' ('+m[1]+')'}],
   [/^(\d+) of (\d+) entries$/,function(m){return T('db.count',m[1],m[2])}],
   [/^(\d+) sources? cited$/,function(m){return T('db.srcs',+m[1])}],
   [/^Content last updated (.+)\.$/,function(m){return T('foot.upd',m[1])}],
   [/^Updated (.+)$/,function(m){return T('entry.upd')+' '+m[1]}],
   [/^⚠ (.+)$/,function(m){var k=parseLabels(m[1]);return k&&k.length===1?'⚠ '+CL(k[0]):null}],
   [/^(\d+) of (\d+) matching entries carry a caution relevant to: (.+)\.$/,function(m){var k=parseLabels(m[3]);return k?T('db.condMsg',m[1],m[2],joinLabels(k.map(CL))):null}],
   [/^(\d+) of (\d+)( chosen)? entries carry a caution relevant to your selection( \(choose medicines or conditions above\))?\.$/,function(m){return T('chk.sum',m[1],m[2],!!m[3],!m[4])}],
   [/^(.+):$/,function(m){var k=parseLabels(m[1]);return k?joinLabels(k.map(CL))+':':null}],
   [/^(.+) \(listed as never to ingest\)$/,function(m){return (rev[norm(m[1])]||m[1])+' '+T('chk.never')}],
   [/^(.+) ✕$/,function(m){return (rev[norm(m[1])]||m[1])+' ✕'}],
   [/^(.+) — do not use$/,function(m){return (rev[norm(m[1])]||m[1])+' — '+T('chk.dn')}]
  ];
  /* ingredient glossary for English prose that is not translated yet */
  if(window.GLOSS){
    glossRes=window.GLOSS.map(function(g){return {re:new RegExp('\\b('+g[0]+')\\b','i'),hi:g[2],ur:g[3]}});
  }
}
function lookup(n){
  var r=rev[n];if(r!==undefined)return r;
  /* composed sentences: [regex, hindi, urdu]; $1, $2 are translated in turn */
  var dp=window.I18N_PATS||[];
  for(var j=0;j<dp.length;j++){var dm=n.match(dp[j][0]);if(dm)return dp[j][lang==='hi'?1:2].replace(/\$(\d)/g,function(_,d){var s=dm[+d]||'';var t=s&&s!==n?lookup(norm(s)):null;return t==null?s:t})}
  for(var i=0;i<pats.length;i++){var m=n.match(pats[i][0]);if(m){var o=pats[i][1](m);if(o!=null)return o}}
  /* leading icon/emoji and optional trailing colon: "🥬 Alkaline plant diet:" */
  var e=n.match(/^([^\p{L}\p{N}]+?)\s+(.+?)(:?)$/u);
  if(e&&e[2]!==n){var t=rev[e[2]];if(t!==undefined)return e[1]+' '+t+e[3]}
  return null;
}
/* Short names of local ingredients added after English terms in untranslated prose. */
function gloss(s){
  if(!window.GLOSS)return null;
  var out=s,changed=false;
  window.GLOSS.forEach(function(g){
    var re=new RegExp('\\b('+g[0]+')\\b(?!\\s*\\()','i');
    var suf=lang==='en'?g[1]:(lang==='hi'?g[2]:g[3]);
    if(!suf)return;
    if(re.test(out)){out=out.replace(re,function(m){return m+' ('+suf+')'});changed=true}
  });
  return changed?out:null;
}
/* ---------- DOM pass ---------- */
function inGloss(p){return p.closest&&p.closest(P2VIEWS.map(function(v){return '#view-'+v}).join(','))}
function applyText(n){
  var p=n.parentElement;if(!p||SKIP[p.tagName]||(p.closest&&p.closest(notr())))return;
  var o=origText.get(n);if(o===undefined){o=n.nodeValue;origText.set(n,o)}
  var t=null,nn=norm(o);
  if(nn){
    if(lang!=='en')t=lookup(nn);
    if(t!=null)t=keepWS(o,t);
    else if(inGloss(p)){var g=gloss(o);if(g!=null)t=g}
  }
  var v=t==null?o:t;
  if(lang==='ur')v=v.replace(/→(\s*)$/,'←$1'); /* trailing arrows point the reading way */
  if(n.nodeValue!==v)n.nodeValue=v;
}
/* words that live in attributes: placeholders, screen-reader labels, picture descriptions */
var ATTRS=['placeholder','aria-label','title','alt'],origAttr=new WeakMap();
function applyAttrsOf(el){
  if(!el.getAttribute||(el.closest&&el.closest(notr())))return;
  ATTRS.forEach(function(a){
    var cur=el.getAttribute(a);if(cur==null)return;
    var m=origAttr.get(el);if(!m){m={};origAttr.set(el,m)}
    if(!m[a]||(cur!==m[a].o&&cur!==m[a].v))m[a]={o:cur};
    var t=lang==='en'?null:lookup(norm(m[a].o)),v=t==null?m[a].o:t;
    m[a].v=v;if(cur!==v)el.setAttribute(a,v);
  });
}
function applyTree(root){
  if(root.nodeType===3){applyText(root);return}
  if(root.nodeType===1&&root.querySelectorAll){applyAttrsOf(root);[].forEach.call(root.querySelectorAll('[placeholder],[aria-label],[title],[alt]'),applyAttrsOf)}
  if(root.nodeType!==1||SKIP[root.tagName]||(root.closest&&root.closest(notr())))return;
  var w=document.createTreeWalker(root,4),n,list=[];
  while((n=w.nextNode()))list.push(n);
  list.forEach(applyText);
}
function applyHtmlKeys(){
  [].forEach.call(document.querySelectorAll('[data-i18nh]'),function(el){
    if(!origHTML.has(el))origHTML.set(el,el.innerHTML);
    var v=lang==='en'?origHTML.get(el):T(el.dataset.i18nh);
    if(v==null&&lang!=='en'&&window.P2X&&P2X.html&&P2X.html[lang])v=P2X.html[lang][el.dataset.i18nh];
    var nv=v==null?origHTML.get(el):v;
    if(el.innerHTML!==nv)el.innerHTML=nv;
  });
}
function applyAttrs(){
  [['#q','placeholder','db.search.ph'],['#chkIn','placeholder','chk.ph']].forEach(function(a){
    var el=document.querySelector(a[0]);if(!el)return;
    el.setAttribute(a[1],T(a[2])||'');
  });
}
function p2Notice(){
  (window.I18N_NOTES||[['sources','src.note']]).forEach(function(p){
    var sec=document.getElementById('view-'+p[0]);if(!sec)return;
    var el=sec.querySelector('.p2note');
    if(!el){el=document.createElement('p');el.className='p2note';sec.insertBefore(el,sec.firstChild)}
    var t=lang==='en'?'':(T(p[1])||'');
    el.hidden=!t;
    while(el.firstChild)el.removeChild(el.firstChild);
    if(t){var n=document.createTextNode(t);origText.set(n,t);el.appendChild(n)}
  });
}
function pills(){
  [].forEach.call(document.querySelectorAll('[data-nlang]'),function(b){
    var on=b.dataset.nlang===lang;b.setAttribute('aria-pressed',String(on));
    b.className=b.className.replace(/\bon\b/g,'').trim()+(on?' on':'');
  });
}
function applyAll(){
  busy=true;
  try{
    var h=document.documentElement;h.lang=lang;h.dir=META[lang].dir;
    applyHtmlKeys();p2Notice();applyAttrs();
    applyTree(document.body);pills();
  }finally{busy=false}
}
function setLang(l){
  if(LANGS.indexOf(l)<0)return;
  lang=l;saveLang(l);buildTables();applyAll();
  if(ctx&&ctx.onLang)ctx.onLang(l);
}
function boot(c){
  ctx=c;lang=readLang();buildTables();
  [].forEach.call(document.querySelectorAll('[data-nlang]'),function(b){b.addEventListener('click',function(){setLang(b.dataset.nlang)})});
  applyAll();booted=true;
  new MutationObserver(function(ms){
    if(busy)return;busy=true;
    try{ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){applyTree(n)})})}finally{busy=false}
  }).observe(document.body,{childList:true,subtree:true});
}
/* ---------- helpers used by patched render code ---------- */
function entryText(x,f){var EI=(window.ENTRY_I18N||{})[lang]||{};return lang!=='en'&&EI[x.s]&&EI[x.s][f]?EI[x.s][f]:x[f]}
function entryName(x,l){var e=(window.ENTRY_NAMES||{})[x.s];return e&&e[l||lang]||x.n}
function altHTML(x){
  var a=(window.ENTRY_ALT||{})[x.s];if(!a)return '';
  var t=a[lang]||a.en;if(!t)return '';
  return '<div class="alt-note"><div class="alt-h">'+T('alt.h')+'</div><div>'+t+'</div></div>';
}
/* every name and translated text of an entry, lower-cased, for search */
function haystack(x){
  var e=(window.ENTRY_NAMES||{})[x.s]||{},bits=[e.en,e.hi,e.ur];
  if(lang!=='en'){var EI=(window.ENTRY_I18N||{})[lang]||{};var t=EI[x.s]||{};bits.push(t.t,t.mo,t.c);
    var L=window.LABELS&&window.LABELS[lang];if(L){x.o.forEach(function(k){bits.push(L.organ&&L.organ[k])});x.m.forEach(function(k){bits.push(L.mineral&&L.mineral[k])})}}
  return bits.filter(Boolean).join(' ').toLowerCase();
}
function findEntryByName(v){
  v=String(v).trim().toLowerCase();if(!v)return null;
  var all=ctx.DB.map(function(x){var e=(window.ENTRY_NAMES||{})[x.s]||{};return {x:x,names:[x.n,e.en,e.hi,e.ur].filter(Boolean).map(function(s){return s.toLowerCase()})}});
  var ex=all.filter(function(a){return a.names.indexOf(v)>-1})[0];if(ex)return ex.x;
  if(v.length<2)return null;
  var st=all.filter(function(a){return a.names.some(function(n){return n.indexOf(v)===0})})[0];
  return st?st.x:null;
}
function firstSentence(x){
  var c=entryText(x,'c');return c.split(/(?<=[.۔।])\s+/)[0];
}
function fmtDate(iso){
  try{return new Date(iso+'T00:00:00').toLocaleDateString(META[lang].loc,{day:'numeric',month:'long',year:'numeric'})}
  catch(e){return new Date(iso+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}
}
function legal(c){var f=window.LEGAL&&window.LEGAL[lang];return lang!=='en'&&f?f(c):null}
window.I18N={has:function(s){return lang==='en'?null:lookup(norm(s))},T:T,CL:CL,boot:boot,setLang:setLang,get lang(){return lang},get dir(){return META[lang].dir},
  entryText:entryText,entryName:entryName,altHTML:altHTML,haystack:haystack,findEntryByName:findEntryByName,
  firstSentence:firstSentence,fmtDate:fmtDate,legal:legal,apply:function(el){busy=true;try{applyTree(el)}finally{busy=false}}};
})();
