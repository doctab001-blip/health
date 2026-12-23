/* Get Help Now (/get-help) and Ramadan 2027 (/ramadan).
   Every string is [English, Hindi, Urdu]. These two views draw their own languages, so the page translator skips them (i18n/live.js). */
(function(){
const lang=()=>window.I18N?I18N.lang:'en';
const L=a=>a[{en:0,hi:1,ur:2}[lang()]||0];
const ul=a=>`<ul class="list-disc ps-5 mt-2 space-y-1.5">${a.map(x=>`<li>${L(x)}</li>`).join('')}</ul>`;
const RED='card p-5 border-s-8 border-[#a33e30]';

/* ===================== PHONE NUMBERS =====================
   VERIFY_BEFORE_LIVE: every number below needs the site owner's sign-off before deployment.
   "src" is the page each was checked against on 23 Dec 2026. */
const PHONES=[
 {id:'in',c:['India','भारत','بھارت'],n:[
  /* VERIFY_BEFORE_LIVE  src: https://112.gov.in/about */
  ['112','112',['All emergencies','हर आपातस्थिति','ہر ہنگامی صورت']],
  /* VERIFY_BEFORE_LIVE  src: https://eparlib.nic.in/bitstream/123456789/657439/1/12180.pdf (Lok Sabha answer, MoHFW). Run state by state. */
  ['108','108',['Ambulance (in most states)','एम्बुलेंस (ज़्यादातर राज्यों में)','ایمبولینس (زیادہ تر ریاستوں میں)']],
  /* VERIFY_BEFORE_LIVE  src: https://jipmer.edu.in/Tele-MANAS */
  ['14416','14416',['Tele-MANAS: mental health support, free, day and night','टेली-मानस: मानसिक स्वास्थ्य सहायता, मुफ़्त, दिन-रात','ٹیلی مانس: ذہنی صحت کی مدد، مفت، دن رات']],
  /* VERIFY_BEFORE_LIVE  src: https://iitk.ac.in/counsel/TeleManas.php */
  ['1800-891-4416','18008914416',['Tele-MANAS, second number','टेली-मानस, दूसरा नंबर','ٹیلی مانس، دوسرا نمبر']]]},
 {id:'sa',c:['Saudi Arabia','सऊदी अरब','سعودی عرب'],n:[
  /* VERIFY_BEFORE_LIVE  src: https://saudigazette.com.sa/article/666695 (National Center for Security Operations, Nov 2026) */
  ['911','911',['All emergencies in Riyadh, Makkah, Madinah and the Eastern Province','रियाद, मक्का, मदीना और पूर्वी प्रांत में हर आपातस्थिति','ریاض، مکہ، مدینہ اور مشرقی صوبے میں ہر ہنگامی صورت']],
  /* VERIFY_BEFORE_LIVE  src: https://cst.gov.sa/en/RulesandSystems/RegulatoryDocuments/Numbering/Pages/Numbering_Plans_Ref12.aspx */
  ['997','997',['Ambulance (Saudi Red Crescent)','एम्बुलेंस (सऊदी रेड क्रिसेंट)','ایمبولینس (سعودی ہلالِ احمر)']],
  /* VERIFY_BEFORE_LIVE  src: https://www.moh.gov.sa/en/Ministry/MediaCenter/News/Pages/News-2013-05-13-001.aspx */
  ['937','937',['Ministry of Health medical advice line, day and night','स्वास्थ्य मंत्रालय की चिकित्सा सलाह लाइन, दिन-रात','وزارتِ صحت کی طبی مشورہ لائن، دن رات']],
  /* VERIFY_BEFORE_LIVE  src: https://www.moh.gov.sa/en/Ministry/Information-and-services/Pages/Psychiatry.aspx  (opening hours differ between sources, so none are printed) */
  ['920033360','920033360',['Psychological consultation line (National Center for Mental Health Promotion). Daytime hours only: at night call 911 or 997','मनोवैज्ञानिक परामर्श लाइन (राष्ट्रीय मानसिक स्वास्थ्य संवर्धन केंद्र)। सिर्फ़ दिन के समय: रात में 911 या 997 पर कॉल करें','نفسیاتی مشاورت لائن (قومی مرکز برائے فروغِ ذہنی صحت)۔ صرف دن کے اوقات: رات میں 911 یا 997 پر کال کریں']]]},
 {id:'uk',c:['United Kingdom','यूनाइटेड किंगडम','برطانیہ'],n:[
  /* VERIFY_BEFORE_LIVE  src: https://www.nhs.uk/oneyou/every-mind-matters/urgent-support/ */
  ['999','999',['Life-threatening emergency','जान को ख़तरा हो तो','جان کو خطرہ ہو تو']],
  /* VERIFY_BEFORE_LIVE  src: https://www.nhs.uk/mental-health/advice-for-life-situations-and-events/where-to-get-urgent-help-for-mental-health/ */
  ['111','111',['NHS 111: urgent but not life-threatening; choose the mental health option for a crisis','NHS 111: ज़रूरी पर जानलेवा नहीं; मानसिक संकट के लिए mental health विकल्प चुनें','NHS 111: فوری مگر جان لیوا نہیں؛ ذہنی بحران کے لیے mental health آپشن چنیں']],
  /* VERIFY_BEFORE_LIVE  src: https://www.nhs.uk/using-the-nhs/nhs-services/mental-health-services/where-to-get-urgent-help-for-mental-health/ */
  ['116 123','116123',['Samaritans: someone to talk to, free','Samaritans: बात करने के लिए, मुफ़्त','Samaritans: بات کرنے کے لیے، مفت']],
  /* VERIFY_BEFORE_LIVE  src: https://www.nhs.uk/conditions/suicide/getting-help/ */
  ['85258','85258',['Text SHOUT to 85258 (Shout crisis text line)','85258 पर SHOUT लिखकर भेजें (Shout संकट टेक्स्ट लाइन)','85258 پر SHOUT لکھ کر بھیجیں (Shout بحرانی ٹیکسٹ لائن)'],'sms']]}
];

const CARDS=[
 {id:'stroke',i:'🧠',t:['Stroke (FAST)','स्ट्रोक / लकवा (FAST)','فالج (FAST)'],
  see:[['Face drooping on one side','चेहरा एक तरफ़ लटकना','چہرہ ایک طرف لٹکنا'],['Arm (or leg) weakness or numbness','बाँह (या पैर) में कमज़ोरी या सुन्नपन','بازو (یا ٹانگ) میں کمزوری یا سُن ہونا'],['Speech slurred or confused','बोली लड़खड़ाना या उलझना','بولنے میں لڑکھڑاہٹ یا الجھن']],
  do:[['Time: call emergency services at once, even if it passes','समय: तुरंत आपातकालीन सेवा को कॉल करें, चाहे लक्षण चले भी जाएँ','وقت: فوراً ہنگامی سروس کو کال کریں، چاہے علامات ختم بھی ہو جائیں'],['Note the time it started','लक्षण शुरू होने का समय लिख लें','علامات شروع ہونے کا وقت نوٹ کریں'],['Give no food, drink or aspirin','कुछ खाने-पीने को या एस्पिरिन न दें','کھانا، پینا یا اسپرین نہ دیں']]},
 {id:'heart',i:'❤️',t:['Heart / chest pain','दिल / सीने में दर्द','دل / سینے کا درد'],
  see:[['Pressure, tightness or pain in the chest','सीने में दबाव, जकड़न या दर्द','سینے میں دباؤ، جکڑن یا درد'],['Pain spreading to arm, jaw, neck or back','दर्द बाँह, जबड़े, गर्दन या पीठ तक फैलना','درد کا بازو، جبڑے، گردن یا کمر تک پھیلنا'],['Sweating, sudden breathlessness, sickness','पसीना, अचानक साँस फूलना, जी मिचलाना','پسینہ، اچانک سانس پھولنا، متلی'],['Older people, women and people with diabetes may have little pain','बुज़ुर्गों, महिलाओं और मधुमेह वालों में दर्द कम भी हो सकता है','بزرگوں، خواتین اور ذیابیطس والوں میں درد کم بھی ہو سکتا ہے']],
  do:[['Call emergency services now','अभी आपातकालीन सेवा को कॉल करें','ابھی ہنگامی سروس کو کال کریں'],['Sit down and rest; do not drive yourself','बैठकर आराम करें; ख़ुद गाड़ी न चलाएँ','بیٹھ کر آرام کریں؛ خود گاڑی نہ چلائیں'],['Take medicines only as your doctor or the call handler tells you','दवा सिर्फ़ डॉक्टर या कॉल लेने वाले के कहने पर लें','دوا صرف ڈاکٹر یا کال لینے والے کے کہنے پر لیں']]},
 {id:'hypo',i:'🩸',t:['Severe low blood sugar','ख़ून में शुगर बहुत कम होना','خون میں شکر بہت کم ہونا'],
  see:[['Shaking, sweating, hunger, racing heart','कंपन, पसीना, भूख, तेज़ धड़कन','کپکپی، پسینہ، بھوک، تیز دھڑکن'],['Confusion, slurred speech, drowsiness, odd behaviour','भ्रम, लड़खड़ाती बोली, नींद-सी, अजीब व्यवहार','الجھن، لڑکھڑاتی بولی، غنودگی، عجیب رویہ'],['Below 70 mg/dL (3.9 mmol/L)','70 mg/dL (3.9 mmol/L) से कम','70 mg/dL (3.9 mmol/L) سے کم']],
  do:[['<b>Only if awake and able to swallow safely:</b> take 15 g fast sugar (150 ml fruit juice or regular soft drink, 3–4 teaspoons sugar in water, or glucose tablets)','<b>सिर्फ़ तब, जब होश में हों और ठीक से निगल सकें:</b> 15 ग्राम तेज़ असर वाली चीनी लें (150 ml फलों का रस या सामान्य कोल्ड ड्रिंक, पानी में 3–4 चम्मच चीनी, या ग्लूकोज़ की गोलियाँ)','<b>صرف اس صورت میں جب ہوش میں ہوں اور آرام سے نگل سکیں:</b> 15 گرام فوری اثر والی شکر لیں (150 ملی لیٹر پھلوں کا رس یا عام سافٹ ڈرنک، پانی میں 3–4 چمچ چینی، یا گلوکوز کی گولیاں)'],['Check again after 15 minutes; repeat if still low, then eat','15 मिनट बाद फिर जाँचें; अब भी कम हो तो दोहराएँ, फिर भोजन करें','15 منٹ بعد دوبارہ جانچیں؛ اب بھی کم ہو تو دہرائیں، پھر کھانا کھائیں'],['Unconscious, fitting or cannot swallow: nothing by mouth. Lay on the side, call emergency services, give glucagon if prescribed and you know how','बेहोशी, दौरा या निगल न पाना: मुँह में कुछ न डालें। करवट लिटाएँ, आपातकालीन सेवा को कॉल करें, ग्लूकागन लिखा हो और देना आता हो तो दें','بے ہوشی، دورہ یا نگل نہ سکنا: منہ میں کچھ نہ ڈالیں۔ کروٹ پر لٹائیں، ہنگامی سروس کو کال کریں، گلوکاگون تجویز ہو اور دینا آتا ہو تو دیں'],['Tell your doctor the same day: lows from some tablets can come back','उसी दिन डॉक्टर को बताएँ: कुछ गोलियों से शुगर दोबारा गिर सकती है','اسی دن ڈاکٹر کو بتائیں: کچھ گولیوں سے شکر دوبارہ گر سکتی ہے']]},
 {id:'crisis',i:'🤝',t:['Self-harm or mental health crisis','ख़ुद को नुकसान या मानसिक संकट','خود کو نقصان یا ذہنی بحران'],
  see:[['Intense distress that feels unbearable','ऐसी तीव्र बेचैनी जो सही न जाए','شدید بے چینی جو برداشت سے باہر ہو'],['Hopelessness, or feeling a burden','निराशा, या ख़ुद को बोझ महसूस करना','مایوسی، یا خود کو بوجھ سمجھنا'],['Thoughts of harming yourself or ending your life','ख़ुद को नुकसान पहुँचाने या जीवन ख़त्म करने के विचार','خود کو نقصان پہنچانے یا زندگی ختم کرنے کے خیالات']],
  do:[['In immediate danger: call emergency services or go to the nearest emergency department','तुरंत ख़तरा हो: आपातकालीन सेवा को कॉल करें या नज़दीकी इमरजेंसी जाएँ','فوری خطرہ ہو: ہنگامی سروس کو کال کریں یا قریبی ایمرجنسی جائیں'],['Do not stay alone: ask someone to be with you','अकेले न रहें: किसी को अपने पास बुलाएँ','اکیلے نہ رہیں: کسی کو اپنے پاس بلائیں'],['Call a helpline below; you do not need to be sure it is “serious enough”','नीचे दी गई हेल्पलाइन पर कॉल करें; यह पक्का होना ज़रूरी नहीं कि बात “काफ़ी गंभीर” है','نیچے دی گئی ہیلپ لائن پر کال کریں؛ یہ یقین ہونا ضروری نہیں کہ بات “کافی سنگین” ہے'],['Worried about someone? Ask them directly, listen, and stay with them','किसी की चिंता है? सीधे पूछें, सुनें और उनके साथ रहें','کسی کی فکر ہے؟ سیدھا پوچھیں، سنیں اور ان کے ساتھ رہیں']]}
];

function drawHelp(){
  const box=document.getElementById('view-get-help');if(!box)return;
  box.innerHTML=`<h1 class="text-4xl sm:text-5xl font-bold text-obsidian-900">${L(['Get help now','अभी मदद लें','ابھی مدد لیں'])}</h1>
  <p class="mt-2 text-base text-stone-800 max-w-3xl"><b>${L(['If someone’s life may be in danger, call emergency services first. Do not wait, and do not try a food or herb.','जान को ख़तरा हो सकता हो तो पहले आपातकालीन सेवा को कॉल करें। इंतज़ार न करें, कोई खाना या जड़ी-बूटी न आज़माएँ।','جان کو خطرہ ہو سکتا ہو تو پہلے ہنگامی سروس کو کال کریں۔ انتظار نہ کریں، کوئی غذا یا جڑی بوٹی نہ آزمائیں۔'])}</b></p>
  <nav class="flex flex-wrap gap-2 mt-4">${PHONES.map(p=>`<button type="button" class="pill-btn wl-big" data-go="help-${p.id}">📞 ${L(p.c)}</button>`).join('')}</nav>
  <div class="grid md:grid-cols-2 gap-4 mt-5">${CARDS.map(c=>`<article class="${RED}"><h2 class="text-2xl font-bold text-[#8c2318]"><span aria-hidden="true">${c.i}</span> ${L(c.t)}</h2>
    <p class="tag mt-3">${L(['Notice','पहचानें','پہچانیں'])}</p>${ul(c.see)}<p class="tag mt-4">${L(['Do now','अभी करें','ابھی کریں'])}</p>${ul(c.do)}</article>`).join('')}</div>
  <h2 class="text-3xl font-bold text-obsidian-900 mt-10">${L(['Numbers by country','देश के अनुसार नंबर','ملک کے لحاظ سے نمبر'])}</h2>
  <div class="grid md:grid-cols-3 gap-4 mt-4">${PHONES.map(p=>`<section id="help-${p.id}" class="card p-5 scroll-mt-4"><h3 class="text-2xl font-bold text-obsidian-900">${L(p.c)}</h3><ul class="mt-3 space-y-3">${p.n.map(([show,dial,label,kind])=>`<li><a class="pill-btn wl-big" dir="ltr" href="${kind==='sms'?'sms:'+dial+'?&body=SHOUT':'tel:'+dial}">${kind==='sms'?'💬':'📞'} ${show}</a><p class="text-sm text-stone-700 mt-1">${L(label)}</p></li>`).join('')}</ul></section>`).join('')}</div>
  <p class="text-sm text-stone-600 mt-6">${L(['Elsewhere, use your own country’s emergency number.','दूसरे देशों में अपने देश का आपातकालीन नंबर इस्तेमाल करें।','دوسرے ملکوں میں اپنے ملک کا ہنگامی نمبر استعمال کریں۔'])}</p>`;
}

function drawRamadan(){
  const box=document.getElementById('view-ramadan');if(!box)return;
  const card=(h,body,cls='card p-5')=>`<section class="${cls} mt-4"><h2 class="text-2xl font-bold text-obsidian-900">${L(h)}</h2>${body}</section>`;
  const help=`<a class="underline font-semibold" href="#get-help">${L(['Get help now','अभी मदद लें','ابھی مدد لیں'])}</a>`;
  box.innerHTML=`<h1 class="text-4xl sm:text-5xl font-bold text-obsidian-900">${L(['Ramadan 2027: fasting safely','रमज़ान 2027: सुरक्षित रोज़ा','رمضان 2027: محفوظ روزہ'])}</h1>
  <div class="${RED} mt-4 bg-[#a33e30]/5" role="note"><p class="text-lg font-bold text-[#8c2318]">⏰ ${L(['Book your pre-Ramadan medical review now','रमज़ान से पहले की डॉक्टरी जाँच अभी बुक करें','رمضان سے پہلے کا طبی معائنہ ابھی بُک کریں'])}</p>
   <p class="mt-1">${L(['Ramadan is expected around 8 February 2027 (the date depends on the moon sighting). If you have diabetes, heart disease or kidney disease, or take regular medicines in the daytime, see your doctor 6–8 weeks before: about mid to late December 2026. Later is still worth it. Do not change doses on your own.','रमज़ान लगभग 8 फ़रवरी 2027 से शुरू होने की उम्मीद है (तारीख़ चाँद दिखने पर निर्भर)। मधुमेह, दिल या गुर्दे की बीमारी हो, या दिन में नियमित दवा लेते हों, तो 6–8 हफ़्ते पहले डॉक्टर से मिलें: यानी दिसंबर 2026 के बीच से आख़िर तक। देर से मिलना भी फ़ायदेमंद है। ख़ुराक अपने आप न बदलें।','رمضان تقریباً 8 فروری 2027 سے متوقع ہے (تاریخ چاند نظر آنے پر منحصر ہے)۔ ذیابیطس، دل یا گردے کی بیماری ہو، یا دن میں باقاعدہ دوا لیتے ہوں، تو 6–8 ہفتے پہلے ڈاکٹر سے ملیں: یعنی دسمبر 2026 کے وسط سے آخر تک۔ دیر سے ملنا بھی مفید ہے۔ خوراک خود نہ بدلیں۔'])}</p></div>
  ${card(['Do not fast without your doctor’s clear advice if you have','इन हालात में डॉक्टर की साफ़ सलाह के बिना रोज़ा न रखें','ان حالات میں ڈاکٹر کے واضح مشورے کے بغیر روزہ نہ رکھیں'],
   `<p class="mt-1 text-sm">${L(['These are high-risk. Many people in these groups are advised not to fast, and illness is a recognised reason for exemption. A scholar can advise on the religious side.','ये ज़्यादा जोखिम वाली स्थितियाँ हैं। इनमें कई लोगों को रोज़ा न रखने की सलाह दी जाती है, और बीमारी छूट का मान्य कारण है। धार्मिक पक्ष पर आलिम से पूछें।','یہ زیادہ خطرے والی حالتیں ہیں۔ ان میں بہت سے لوگوں کو روزہ نہ رکھنے کا مشورہ دیا جاتا ہے، اور بیماری رخصت کی تسلیم شدہ وجہ ہے۔ دینی پہلو پر عالم سے پوچھیں۔'])}</p>`+ul([
   ['Type 1 diabetes','टाइप 1 मधुमेह','ٹائپ 1 ذیابیطس'],
   ['A severe low sugar or ketoacidosis (DKA) in the last 3 months, or lows you do not feel coming','पिछले 3 महीनों में शुगर का बहुत गिरना या कीटोएसिडोसिस (DKA), या गिरने का पता न चलना','پچھلے 3 مہینوں میں شکر کا شدید گرنا یا کیٹو ایسڈوسس (DKA)، یا گرنے کا پتہ نہ چلنا'],
   ['HbA1c above 9%','HbA1c 9% से ऊपर','HbA1c 9% سے اوپر'],
   ['Insulin or sulfonylurea tablets (such as gliclazide or glimepiride) without a Ramadan dose plan','रोज़े के लिए ख़ुराक की योजना के बिना इंसुलिन या सल्फ़ोनिलयूरिया गोलियाँ (जैसे gliclazide, glimepiride)','رمضان کے لیے خوراک کے منصوبے کے بغیر انسولین یا سلفونائل یوریا گولیاں (جیسے gliclazide، glimepiride)'],
   ['Advanced kidney disease or dialysis','गुर्दे की गंभीर बीमारी या डायलिसिस','گردوں کی شدید بیماری یا ڈائلیسس'],
   ['Unstable heart disease, or a recent heart attack or stroke','अस्थिर हृदय रोग, या हाल का दिल का दौरा या स्ट्रोक','غیر مستحکم دل کی بیماری، یا حالیہ دل کا دورہ یا فالج'],
   ['Pregnancy with diabetes, or pregnancy or breastfeeding with complications','मधुमेह के साथ गर्भावस्था, या जटिलता वाली गर्भावस्था या स्तनपान','ذیابیطس کے ساتھ حمل، یا پیچیدگی والا حمل یا دودھ پلانا'],
   ['An acute illness, or frailty with memory problems','कोई ताज़ा बीमारी, या याददाश्त की दिक़्क़त के साथ कमज़ोरी','کوئی تازہ بیماری، یا یادداشت کے مسئلے کے ساتھ کمزوری']])+`<p class="mt-2 text-sm">${L(['Also ask before fasting if you take SGLT2 tablets (names ending in -gliflozin), water tablets or blood-pressure medicines.','अगर SGLT2 गोलियाँ (-gliflozin पर ख़त्म होने वाले नाम), पेशाब की गोली या बीपी की दवा लेते हों, तो भी रोज़े से पहले पूछें।','اگر SGLT2 گولیاں (-gliflozin پر ختم ہونے والے نام)، پیشاب آور گولی یا بلڈ پریشر کی دوا لیتے ہوں تو بھی روزے سے پہلے پوچھیں۔'])}</p>`,RED)}
  ${card(['Break the fast immediately if','इन हालात में तुरंत रोज़ा खोल दें','ان حالات میں فوراً روزہ کھول دیں'],ul([
   ['Blood glucose is below 70 mg/dL (3.9 mmol/L). Between 70 and 90 mg/dL (3.9–5.0), check again within an hour','ब्लड शुगर 70 mg/dL (3.9 mmol/L) से कम हो। 70–90 mg/dL (3.9–5.0) हो तो एक घंटे के भीतर फिर जाँचें','بلڈ شوگر 70 mg/dL (3.9 mmol/L) سے کم ہو۔ 70–90 mg/dL (3.9–5.0) ہو تو ایک گھنٹے کے اندر دوبارہ جانچیں'],
   ['Blood glucose is above 300 mg/dL (16.7 mmol/L)','ब्लड शुगर 300 mg/dL (16.7 mmol/L) से ऊपर हो','بلڈ شوگر 300 mg/dL (16.7 mmol/L) سے اوپر ہو'],
   ['Dizziness or fainting, shaking, sweating or confusion','चक्कर या बेहोशी, कंपन, पसीना या भ्रम','چکر یا بے ہوشی، کپکپی، پسینہ یا الجھن'],
   ['Severe dehydration: very little or dark urine, unable to stand','पानी की भारी कमी: बहुत कम या गहरा पेशाब, खड़े न हो पाना','پانی کی شدید کمی: بہت کم یا گہرا پیشاب، کھڑے نہ ہو سکنا'],
   ['Chest pain, breathlessness or any sudden illness','सीने में दर्द, साँस फूलना या कोई अचानक बीमारी','سینے میں درد، سانس پھولنا یا کوئی اچانک بیماری']])+`<p class="mt-2 text-sm">${L(['Many religious authorities hold that a finger-prick glucose test does not break the fast. For emergencies:','कई धार्मिक विद्वानों के अनुसार उँगली से शुगर जाँचने पर रोज़ा नहीं टूटता। आपातस्थिति में:','بہت سے علما کے مطابق انگلی سے شوگر جانچنے سے روزہ نہیں ٹوٹتا۔ ہنگامی صورت میں:'])} ${help}</p>`,RED)}
  <div class="grid md:grid-cols-2 gap-4">
  ${card(['Suhoor (sehri) plate','सहरी की थाली','سحری کی پلیٹ'],ul([
   ['Slow-release carbohydrate: oats or dalia, or whole-wheat roti','धीरे पचने वाला अनाज: ओट्स या दलिया, या गेहूँ की रोटी','آہستہ ہضم ہونے والا اناج: جئی یا دلیہ، یا گندم کی روٹی'],
   ['Protein: eggs, paneer or dal, with curd','प्रोटीन: अंडे, पनीर या दाल, साथ में दही','پروٹین: انڈے، پنیر یا دال، ساتھ دہی'],
   ['Water. Eat as late as your timetable allows; go easy on salt and pickle','पानी। जितना देर से हो सके उतना देर से खाएँ; नमक और अचार कम','پانی۔ جتنا دیر سے ہو سکے اتنی دیر سے کھائیں؛ نمک اور اچار کم']]))}
  ${card(['Iftar plate','इफ़्तार की थाली','افطار کی پلیٹ'],ul([
   ['Break gently: 1–2 dates and water if your sugar allows; water first if it is high','धीरे से खोलें: शुगर ठीक हो तो 1–2 खजूर और पानी; शुगर ज़्यादा हो तो पहले पानी','آرام سے کھولیں: شوگر ٹھیک ہو تو 1–2 کھجوریں اور پانی؛ شوگر زیادہ ہو تو پہلے پانی'],
   ['Protein and vegetables before pakora, samosa or other fried and refined food','पकौड़े, समोसे जैसी तली और मैदे की चीज़ों से पहले प्रोटीन और सब्ज़ी','پکوڑے، سموسے جیسی تلی اور میدے کی چیزوں سے پہلے پروٹین اور سبزی'],
   ['Sip water steadily between Iftar and Suhoor','इफ़्तार और सहरी के बीच थोड़ा-थोड़ा पानी पीते रहें','افطار اور سحری کے درمیان وقفے وقفے سے پانی پیتے رہیں']]))}
  </div>
  <p class="${RED} mt-4 text-sm">${L(['Kidney disease, high potassium or a fluid limit: dates, dals and dairy may need limits, and water must stay within your allowance. Follow your renal team’s plan.','गुर्दे की बीमारी, ज़्यादा पोटैशियम या तरल की सीमा हो: खजूर, दाल और दूध-दही सीमित करने पड़ सकते हैं, और पानी तय मात्रा में ही रहे। गुर्दे की टीम की योजना मानें।','گردوں کی بیماری، زیادہ پوٹاشیم یا مائع کی حد ہو: کھجور، دالیں اور دودھ دہی محدود کرنا پڑ سکتے ہیں، اور پانی مقررہ مقدار میں رہے۔ گردوں کی ٹیم کے منصوبے پر چلیں۔'])}</p>
  <p class="text-sm text-stone-600 mt-4">${L(['General education, based on the IDF-DAR guidance on diabetes and Ramadan:','सामान्य जानकारी, मधुमेह और रमज़ान पर IDF-DAR के मार्गदर्शन पर आधारित:','عمومی معلومات، ذیابیطس اور رمضان پر IDF-DAR کی رہنمائی پر مبنی:'])} <a class="underline" target="_blank" rel="noopener" href="https://idf.org/media/uploads/2024/08/DAR-guide-to-safe-fast-EN.pdf">Diabetes and Ramadan: guide to a safe fast</a></p>`;
}

window.helpDraw=()=>{drawHelp();drawRamadan()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)document.getElementById(b.dataset.go)?.scrollIntoView({behavior:'smooth'})});
helpDraw();
})();
