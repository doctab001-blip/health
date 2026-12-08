/* Condition Library: composed lines (counts, selected medicines, cautions) */
(function(){var P=window.P2X;var L='(Blood pressure meds / ACEi / ARBs|Insulin / diabetes meds|Kidney disease)';
['hi','ur'].forEach(function(g){Object.keys(P[g]).forEach(function(k){
  var a=k.match(/^⚠ [^:]+: (.+)$/),b=P[g][k].match(/^⚠ [^:]+: (.+)$/);
  if(a&&b&&!P[g][a[1]])P[g][a[1]]=b[1];});});
var I=window.I18N_PATS=window.I18N_PATS||[];
var head=/^(\d+) of (\d+) conditions/.source,tail=' · cautions highlighted for: ';
I.push([new RegExp(head+'$'),'$2 में से $1 तकलीफ़ें','$2 میں سے $1 تکالیف']);
I.push([new RegExp(head+tail+L+'$'),'$2 में से $1 तकलीफ़ें · सावधानियाँ उभारी गईं: $3','$2 میں سے $1 تکالیف · احتیاطیں نمایاں: $3']);
I.push([new RegExp(head+tail+L+', '+L+'$'),'$2 में से $1 तकलीफ़ें · सावधानियाँ उभारी गईं: $3, $4','$2 میں سے $1 تکالیف · احتیاطیں نمایاں: $3، $4']);
I.push([new RegExp(head+tail+L+', '+L+', '+L+'$'),'$2 में से $1 तकलीफ़ें · सावधानियाँ उभारी गईं: $3, $4, $5','$2 میں سے $1 تکالیف · احتیاطیں نمایاں: $3، $4، $5']);
I.push([/^⚠ (\d+) cautions? for your selection$/,'⚠ आपके चुनाव के लिए सावधानियाँ: $1','⚠ آپ کے انتخاب کے لیے احتیاطیں: $1']);
I.push([new RegExp('^⚠ '+L+': (.+)$'),'⚠ $1: $2','⚠ $1: $2']);
I.push([new RegExp('^⚠ '+L+' · '+L+': (.+)$'),'⚠ $1 · $2: $3','⚠ $1 · $2: $3']);
})();
