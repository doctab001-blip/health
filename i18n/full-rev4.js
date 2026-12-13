/* Diabetes Reversal: hero button, shared profile, lab gauge, low-sugar card, sharing, My Plan summary and spot drawings. */
(function(){
var P=window.P2X;function t(en,hi,ur){if(!P.hi[en])P.hi[en]=hi;if(!P.ur[en])P.ur[en]=ur;return en}
var R=window.REV;
/* the muscle drawing already sits in "Meet the four players" */
R.mods[2].img=R.mods[2].img.filter(function(k){return k!=='muscle'});
R.ui.goalW=t('Remission weight range (10–15% loss, kg)','रिमिशन के लिए वज़न का दायरा (10–15% घटाकर, किलो)','ریمشن کے لیے وزن کی حد (10–15% کمی، کلو)');

R.meal.go=t('See my meal plan and calories →','मेरा खाने का प्लान और कैलोरी देखें →','میرا کھانے کا پلان اور کیلوریز دیکھیں ←');

var X=R.x={
 start:t('Start My Reversal Plan ↓','मेरा रिवर्सल प्लान शुरू करें ↓','میرا ریورسل پلان شروع کریں ↓'),
 /* healthy vs goes wrong */
 cmpOk:t('✅ Healthy','✅ सेहतमंद','✅ صحت مند'),cmpBad:t('⚠️ What goes wrong','⚠️ गड़बड़','⚠️ خرابی'),
 /* stages */
 pick:t('Tap the stage that fits you. Your plan below follows your choice.','अपने लिए सही पड़ाव पर टैप करें। नीचे का प्लान उसी के हिसाब से चलेगा।','اپنے مناسب مرحلے پر ٹیپ کریں۔ نیچے کا پلان اسی کے مطابق چلے گا۔'),
 long:t('Long-standing diabetes: go step by step. Aim to reduce medicines gradually and only with your doctor, not through sudden diet changes. Better sugar and protected organs are real wins even without remission.','पुरानी डायबिटीज़: क़दम-क़दम चलें। अचानक डाइट बदलने के बजाय दवाएँ धीरे-धीरे और सिर्फ़ डॉक्टर के साथ घटाने का लक्ष्य रखें। रिमिशन न भी हो तो बेहतर शुगर और सुरक्षित अंग बड़ी कामयाबी हैं।','پرانی ذیابیطس: قدم بہ قدم چلیں۔ اچانک غذا بدلنے کے بجائے دوائیں آہستہ آہستہ اور صرف ڈاکٹر کے ساتھ کم کرنے کا ہدف رکھیں۔ ریمشن نہ بھی ہو تو بہتر شوگر اور محفوظ اعضا بڑی کامیابی ہیں۔'),
 longB:t('The 8-week rapid reset was not tested in long-standing diabetes or in people on insulin. Track C is the gentler choice.','8 हफ़्ते का रैपिड रीसेट पुरानी डायबिटीज़ या इंसुलिन लेने वालों पर आज़माया नहीं गया। ट्रैक C ज़्यादा नरम विकल्प है।','8 ہفتوں کا ریپڈ ری سیٹ پرانی ذیابیطس یا انسولین لینے والوں پر آزمایا نہیں گیا۔ ٹریک C زیادہ نرم انتخاب ہے۔'),
 /* shared profile */
 bmi:t('Your BMI (South Asian limits)','आपका BMI (दक्षिण एशियाई सीमाएँ)','آپ کا BMI (جنوبی ایشیائی حدیں)'),
 cat:[t('Underweight','कम वज़न','کم وزن'),t('Healthy range','सेहतमंद दायरा','صحت مند حد'),t('Overweight (23 or more)','ज़्यादा वज़न (23 या ऊपर)','زیادہ وزن (23 یا زیادہ)'),t('Obesity (25 or more)','मोटापा (25 या ऊपर)','موٹاپا (25 یا زیادہ)')],
 range:t('Remission weight range (10–15% loss, kg)','रिमिशन के लिए वज़न का दायरा (10–15% घटाकर, किलो)','ریمشن کے لیے وزن کی حد (10–15% کمی، کلو)'),
 first:t('First milestone (5–7% loss, kg)','पहला पड़ाव (5–7% घटाकर, किलो)','پہلا سنگِ میل (5–7% کمی، کلو)'),
 noLoss:t('No weight-loss target: your BMI is under 23.','वज़न घटाने का लक्ष्य नहीं: आपका BMI 23 से कम है।','وزن گھٹانے کا ہدف نہیں: آپ کا BMI 23 سے کم ہے۔'),
 minor:t('No weight-loss target under 18. Please see a doctor.','18 से कम उम्र में वज़न घटाने का लक्ष्य नहीं। डॉक्टर से मिलें।','18 سال سے کم عمر میں وزن گھٹانے کا ہدف نہیں۔ ڈاکٹر سے ملیں۔'),
 goal:t('My own goal (optional)','मेरा अपना लक्ष्य (वैकल्पिक)','میرا اپنا ہدف (اختیاری)'),
 /* lab checker */
 unit:t('Sugar units','शुगर की इकाई','شوگر کی اکائی'),
 fpg:{mg:t('My fasting sugar (mg/dL)','मेरी खाली पेट शुगर (mg/dL)','میری نہار منہ شوگر (mg/dL)'),mmol:t('My fasting sugar (mmol/L)','मेरी खाली पेट शुगर (mmol/L)','میری نہار منہ شوگر (mmol/L)')},
 avg:{mg:t('Average sugar, eAG (mg/dL)','औसत शुगर, eAG (mg/dL)','اوسط شوگر، eAG (mg/dL)'),mmol:t('Average sugar, eAG (mmol/L)','औसत शुगर, eAG (mmol/L)','اوسط شوگر، eAG (mmol/L)')},
 need:t('Enter your HbA1c to see it','देखने के लिए HbA1c भरें','دیکھنے کے لیے HbA1c درج کریں'),
 zones:[t('Low','लो','کم'),t('Normal','नॉर्मल','نارمل'),t('Pre-diabetes','प्रीडायबिटीज़','پری ڈایابیٹیز'),t('Diabetes range','डायबिटीज़ रेंज','ذیابیطس رینج')],
 /* low sugar */
 hypoT:t('🆘 Low Sugar Emergency (Rule of 15)','🆘 लो शुगर इमरजेंसी (15 का नियम)','🆘 لو شوگر ایمرجنسی (15 کا اصول)'),
 hypoWho:t('For people on insulin or a sulfonylurea. Act if sugar is below 70 mg/dL (3.9 mmol/L), or if you feel shaky, sweaty or confused and cannot test.','इंसुलिन या सल्फोनिलयूरिया लेने वालों के लिए। शुगर 70 mg/dL (3.9 mmol/L) से कम हो, या काँप, पसीना या उलझन हो और जाँच न कर सकें, तो तुरंत क़दम लें।','انسولین یا سلفونائل یوریا لینے والوں کے لیے۔ شوگر 70 mg/dL (3.9 mmol/L) سے کم ہو، یا کپکپی، پسینہ یا الجھن ہو اور ٹیسٹ نہ کر سکیں، تو فوراً قدم اٹھائیں۔'),
 hypo:[t('Take 15 g of fast sugar: 3–4 glucose tablets, or half a cup (120–150 ml) of juice or regular soft drink, or 1 tablespoon of sugar or honey.','15 ग्राम तेज़ शुगर लें: 3–4 ग्लूकोज़ की गोलियाँ, या आधा कप (120–150 ml) जूस या सादा कोल्ड ड्रिंक, या 1 बड़ा चम्मच चीनी या शहद।','15 گرام تیز شوگر لیں: 3–4 گلوکوز کی گولیاں، یا آدھا کپ (120–150 ml) جوس یا عام سافٹ ڈرنک، یا 1 کھانے کا چمچ چینی یا شہد۔'),
  t('Wait 15 minutes, then test again.','15 मिनट रुकें, फिर दोबारा जाँचें।','15 منٹ انتظار کریں، پھر دوبارہ ٹیسٹ کریں۔'),
  t('Still below 70 mg/dL (3.9)? Take another 15 g and repeat.','अब भी 70 mg/dL (3.9) से कम? 15 ग्राम और लें और दोहराएँ।','اب بھی 70 mg/dL (3.9) سے کم؟ مزید 15 گرام لیں اور دہرائیں۔'),
  t('Once it is back up, eat a snack or your meal, and tell your doctor: your dose may need lowering.','शुगर ऊपर आ जाए तो कुछ खा लें या अपना खाना खाएँ, और डॉक्टर को बताएँ: डोज़ घटानी पड़ सकती है।','شوگر اوپر آ جائے تو کچھ کھا لیں یا اپنا کھانا کھائیں، اور ڈاکٹر کو بتائیں: خوراک کم کرنی پڑ سکتی ہے۔')],
 hypoSos:t('Drowsy, fitting, unconscious or unable to swallow: put nothing in the mouth. Turn them on their side, give glucagon if you have it, and call an ambulance.','बेहोशी, दौरा, बहुत सुस्ती या निगल न पाना: मुँह में कुछ न डालें। करवट पर लिटाएँ, ग्लूकागन हो तो दें, और एम्बुलेंस बुलाएँ।','غنودگی، دورہ، بے ہوشی یا نگل نہ سکنا: منہ میں کچھ نہ ڈالیں۔ کروٹ پر لٹائیں، گلوکاگون ہو تو دیں، اور ایمبولینس بلائیں۔'),
 hypoN:t('Chocolate and biscuits work too slowly. If you also take acarbose, use glucose only, not table sugar. Do not drive until you have recovered.','चॉकलेट और बिस्किट बहुत धीरे असर करते हैं। अकार्बोस भी लेते हैं तो सिर्फ़ ग्लूकोज़ लें, चीनी नहीं। ठीक होने तक गाड़ी न चलाएँ।','چاکلیٹ اور بسکٹ بہت دیر سے اثر کرتے ہیں۔ اکاربوز بھی لیتے ہوں تو صرف گلوکوز لیں، چینی نہیں۔ ٹھیک ہونے تک گاڑی نہ چلائیں۔'),
 share:t('Share on WhatsApp','WhatsApp पर भेजें','WhatsApp پر شیئر کریں'),
 /* My Plan summary */
 mine:t('My Reverse Diabetes plan','मेरा डायबिटीज़ रिवर्स प्लान','میرا ذیابیطس ریورس پلان'),
 none:t('Nothing saved yet. Choose your stage or enter your weight on the Reverse Diabetes page.','अभी कुछ सेव नहीं है। डायबिटीज़ रिवर्स पेज पर अपना पड़ाव चुनें या वज़न भरें।','ابھی کچھ محفوظ نہیں۔ ذیابیطس ریورس صفحے پر اپنا مرحلہ چنیں یا وزن درج کریں۔'),
 open:t('Open my reversal plan','मेरा रिवर्सल प्लान खोलें','میرا ریورسل پلان کھولیں'),
 stage:t('Stage','पड़ाव','مرحلہ'),diet:t('Diet','भोजन','غذا'),track:t('Meal track','खाने का ट्रैक','کھانے کا ٹریک'),food:t('Food style','खाने का प्रकार','کھانے کی قسم'),kcal:t('Daily calorie target (kcal)','रोज़ का कैलोरी लक्ष्य (kcal)','روزانہ کیلوری ہدف (kcal)'),len:t('Plan length','प्लान की अवधि','پلان کی مدت'),
 goals:t('My goals','मेरे लक्ष्य','میرے اہداف'),done:t('Ticked so far','अब तक पूरे हुए','اب تک مکمل'),next:t('Next to do','अगले काम','اگلے کام'),
 local:t('Saved only in this browser on this device.','सिर्फ़ इसी डिवाइस के इसी ब्राउज़र में सेव।','صرف اسی ڈیوائس کے اسی براؤزر میں محفوظ۔')
};

/* soft, borderless spot drawings (our own artwork) */
var wash=function(c){return '<g fill="'+c+'"><ellipse cx="104" cy="78" rx="88" ry="60" opacity=".16"/><ellipse cx="84" cy="68" rx="62" ry="48" opacity=".14"/><ellipse cx="128" cy="90" rx="52" ry="38" opacity=".12"/></g>'};
var svg=function(body){return '<svg class="rv-art" viewBox="0 0 200 150" aria-hidden="true" focusable="false">'+body+'</svg>'};
R.art={
 pancreas:svg(wash('#e9a23b')+'<path d="M34 58c14-14 34-8 46 0 22 12 40 2 62-4 14-4 30-4 34 6 4 11-10 17-24 20-24 6-42 20-70 22-14 1-18 16-32 18-16 2-27-12-26-28 0-14 2-27 10-34z" fill="#f0b45a"/><path d="M42 82c24-4 40 4 62-6 20-9 40-14 64-12" fill="none" stroke="#c97b2a" stroke-width="4" stroke-linecap="round"/><g fill="#fbd995"><circle cx="52" cy="66" r="6"/><circle cx="72" cy="76" r="5"/><circle cx="58" cy="100" r="7"/><circle cx="92" cy="90" r="6"/><circle cx="112" cy="76" r="5"/><circle cx="134" cy="68" r="6"/><circle cx="156" cy="62" r="4"/></g>'),
 insulin:svg(wash('#4f8fc0')+'<rect x="120" y="32" width="48" height="86" rx="22" fill="#9cc4e0"/><rect x="128" y="42" width="32" height="66" rx="15" fill="#cfe4f2"/><circle cx="144" cy="70" r="8" fill="#2f6b8f"/><path d="M141 74h6l3 18h-12z" fill="#2f6b8f"/><g fill="#e3a21a"><circle cx="50" cy="76" r="26"/><rect x="70" y="70" width="52" height="12" rx="6"/><rect x="98" y="78" width="9" height="18" rx="3"/><rect x="112" y="78" width="9" height="13" rx="3"/></g><circle cx="44" cy="76" r="10" fill="#fdf3d8"/><g fill="#fff"><circle cx="30" cy="30" r="7" opacity=".9"/><circle cx="72" cy="124" r="6" opacity=".9"/><circle cx="96" cy="34" r="5" opacity=".9"/></g>'),
 muscle:svg(wash('#d9604c')+'<path d="M22 112c8-6 16-12 24-22" fill="none" stroke="#e8dcc4" stroke-width="13" stroke-linecap="round"/><path d="M154 48c10-8 16-16 24-20" fill="none" stroke="#e8dcc4" stroke-width="13" stroke-linecap="round"/><path d="M40 96C46 56 92 24 130 30c18 3 30 10 32 22-6 34-52 62-90 62-18 0-28-6-32-18z" fill="#d9604c"/><g fill="none" stroke="#f4a594" stroke-width="3.5" stroke-linecap="round"><path d="M50 94c20-34 60-58 104-48"/><path d="M58 102c24-24 58-42 98-44"/><path d="M48 84c14-30 46-50 82-50"/><path d="M74 106c22-12 48-24 72-36"/></g>'),
 fattyliver:svg(wash('#a0522d')+'<path d="M22 54c10-22 52-28 90-22 30 5 62 8 68 20 6 13-20 20-40 24-20 4-30 16-48 30-22 18-52 22-64 4-10-15-12-39-6-56z" fill="#a8563a"/><path d="M118 34c-8 18-8 34-2 44" fill="none" stroke="#e7b9a2" stroke-width="4" stroke-linecap="round"/><g fill="#f6cf6a"><circle cx="50" cy="60" r="7"/><circle cx="72" cy="80" r="5"/><circle cx="88" cy="52" r="6"/><circle cx="44" cy="90" r="5"/><circle cx="66" cy="102" r="4"/><circle cx="142" cy="52" r="5"/></g><path d="M92 96c10-6 20-2 20 9s-10 18-19 15c-9-3-10-17-1-24z" fill="#5f8f4e"/>')
};
})();
