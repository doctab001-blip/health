/* Diabetes Reversal programme: content with Hindi and Urdu beside every English line.
   t(en,hi,ur) registers the translations with the site translator and returns the English. */
(function(){
var P=window.P2X=window.P2X||{};P.hi=P.hi||{};P.ur=P.ur||{};
function t(en,hi,ur){if(!P.hi[en])P.hi[en]=hi;if(!P.ur[en])P.ur[en]=ur;return en}
var R=window.REV={};

/* page frame */
R.ui={
 nav:t('Reverse Diabetes','डायबिटीज़ रिवर्स करें','ذیابیطس ریورس کریں'),
 kick:t('Pre-diabetes and type 2 diabetes','प्रीडायबिटीज़ और टाइप 2 डायबिटीज़','پری ڈایابیٹیز اور ٹائپ 2 ذیابیطس'),
 h1:t('Diabetes Reversal Programme','डायबिटीज़ रिवर्सल प्रोग्राम','ذیابیطس ریورسل پروگرام'),
 intro:t('Five modules, then a 6-month or 12-month plan. Pre-diabetes can often go back to normal, and some people with type 2 diabetes can reach remission, mainly by losing excess weight and staying active.','पाँच मॉड्यूल, फिर 6 महीने या 12 महीने का प्लान। प्रीडायबिटीज़ अक्सर वापस नॉर्मल हो सकती है, और टाइप 2 डायबिटीज़ वाले कुछ लोग रिमिशन तक पहुँच सकते हैं, ख़ासकर ज़्यादा वज़न घटाकर और एक्टिव रहकर।','پانچ ماڈیول، پھر 6 مہینے یا 12 مہینے کا پلان۔ پری ڈایابیٹیز اکثر واپس نارمل ہو سکتی ہے، اور ٹائپ 2 ذیابیطس والے کچھ لوگ ریمشن تک پہنچ سکتے ہیں، خاص طور پر زیادہ وزن گھٹا کر اور متحرک رہ کر۔'),
 word:t('Doctors say “remission”, not “cure”: sugar stays below the diabetes level without diabetes medicines, but it can return, so yearly checks continue for life.','डॉक्टर “इलाज पूरा” नहीं, “रिमिशन” कहते हैं: डायबिटीज़ की दवा के बिना शुगर डायबिटीज़ के लेवल से नीचे रहती है, पर वापस आ सकती है, इसलिए हर साल जाँच ज़िंदगी भर चलती है।','ڈاکٹر “مکمل علاج” نہیں، “ریمشن” کہتے ہیں: ذیابیطس کی دوا کے بغیر شوگر ذیابیطس کی سطح سے نیچے رہتی ہے، مگر واپس آ سکتی ہے، اس لیے سالانہ جانچ عمر بھر چلتی ہے۔'),
 stopT:t('Before you change anything','कुछ भी बदलने से पहले','کچھ بھی بدلنے سے پہلے'),
 stop:[
  t('On insulin or a sulfonylurea (such as gliclazide or glimepiride): eating less can drop sugar dangerously low. Your doctor must adjust the dose first.','इंसुलिन या सल्फोनिलयूरिया (जैसे ग्लिक्लाज़ाइड या ग्लिमेपिराइड) पर हैं: कम खाने से शुगर ख़तरनाक रूप से गिर सकती है। पहले डॉक्टर से डोज़ ठीक करवाएँ।','انسولین یا سلفونائل یوریا (جیسے گلیکلازائیڈ یا گلیمیپیرائیڈ) پر ہیں: کم کھانے سے شوگر خطرناک حد تک گر سکتی ہے۔ پہلے ڈاکٹر سے خوراک درست کروائیں۔'),
  t('On an SGLT2 inhibitor (names ending in “gliflozin”): very low-carb or very low-calorie diets and fasting can cause ketoacidosis.','SGLT2 दवा (जिनके नाम “gliflozin” पर ख़त्म होते हैं) पर हैं: बहुत कम कार्ब, बहुत कम कैलोरी डाइट या फ़ास्टिंग से कीटोएसिडोसिस हो सकता है।','SGLT2 دوا (جن کے نام “gliflozin” پر ختم ہوتے ہیں) پر ہیں: بہت کم کارب، بہت کم کیلوری غذا یا روزے سے کیٹو ایسیڈوسس ہو سکتا ہے۔'),
  t('Type 1 diabetes does not go into remission with diet. Never stop insulin.','टाइप 1 डायबिटीज़ डाइट से रिमिशन में नहीं जाती। इंसुलिन कभी बंद न करें।','ٹائپ 1 ذیابیطس غذا سے ریمشن میں نہیں جاتی۔ انسولین کبھی بند نہ کریں۔'),
  t('Pregnancy or breastfeeding, an eating disorder, kidney disease, a recent heart attack or stroke, diabetic eye disease, or frailty: do not do rapid weight loss without your doctor.','प्रेगनेंसी या दूध पिलाना, खाने से जुड़ी बीमारी, किडनी की बीमारी, हाल का हार्ट अटैक या स्ट्रोक, डायबिटीज़ से आँख की बीमारी, या बहुत कमज़ोरी: डॉक्टर के बिना तेज़ वज़न न घटाएँ।','حمل یا دودھ پلانا، کھانے سے متعلق بیماری، گردے کی بیماری، حالیہ دل کا دورہ یا فالج، ذیابیطس سے آنکھ کی بیماری، یا شدید کمزوری: ڈاکٹر کے بغیر تیزی سے وزن نہ گھٹائیں۔'),
  t('Gallstones or gout: rapid weight loss can trigger an attack. Speak to your doctor first.','पित्त की पथरी या गाउट (यूरिक एसिड): तेज़ी से वज़न घटाने से दौरा पड़ सकता है। पहले डॉक्टर से बात करें।','پتے کی پتھری یا گاؤٹ (یورک ایسڈ): تیزی سے وزن گھٹانے سے تکلیف کا دورہ پڑ سکتا ہے۔ پہلے ڈاکٹر سے بات کریں۔'),
  t('Very thirsty, passing lots of urine, losing weight without trying, vomiting or drowsy: see a doctor urgently.','बहुत प्यास, बार-बार पेशाब, बिना कोशिश वज़न घटना, उल्टी या सुस्ती: तुरंत डॉक्टर को दिखाएँ।','بہت پیاس، بار بار پیشاب، بغیر کوشش وزن گھٹنا، قے یا غنودگی: فوراً ڈاکٹر کو دکھائیں۔')],
 howT:t('How to reverse it','इसे कैसे रिवर्स करें','اسے کیسے ریورس کریں'),
 how:[
  ['⚖️',t('Lose excess weight','ज़्यादा वज़न घटाएँ','زیادہ وزن گھٹائیں'),t('This is the strongest lever. Aim for at least 5–7% in pre-diabetes and about 10–15 kg in type 2 diabetes with overweight.','यह सबसे ताक़तवर तरीक़ा है। प्रीडायबिटीज़ में कम से कम 5–7% और ज़्यादा वज़न वाली टाइप 2 डायबिटीज़ में लगभग 10–15 किलो का लक्ष्य रखें।','یہ سب سے طاقتور طریقہ ہے۔ پری ڈایابیٹیز میں کم از کم 5–7% اور زیادہ وزن والی ٹائپ 2 ذیابیطس میں تقریباً 10–15 کلو کا ہدف رکھیں۔')],
  ['🥗',t('Eat for steady sugar','शुगर स्थिर रखने वाला खाना','شوگر متوازن رکھنے والا کھانا'),t('Half a plate of vegetables, enough protein, less rice, roti and sugar, and no sugary drinks.','आधी प्लेट सब्ज़ी, पूरा प्रोटीन, चावल, रोटी और चीनी कम, और मीठे ड्रिंक बिल्कुल नहीं।','آدھی پلیٹ سبزی، پورا پروٹین، چاول، روٹی اور چینی کم، اور میٹھے مشروبات بالکل نہیں۔')],
  ['🚶',t('Move every day','रोज़ चलें-फिरें','روزانہ حرکت کریں'),t('At least 150 minutes of brisk activity a week, strength work 2–3 times, and a short walk after meals.','हफ़्ते में कम से कम 150 मिनट तेज़ चाल, 2–3 बार ताक़त की कसरत, और खाने के बाद छोटी वॉक।','ہفتے میں کم از کم 150 منٹ تیز چہل قدمی، 2–3 بار طاقت کی ورزش، اور کھانے کے بعد مختصر چہل قدمی۔')],
  ['🌙',t('Sleep and calm','अच्छी नींद और सुकून','اچھی نیند اور سکون'),t('Sleep 7–8 hours at regular times, treat loud snoring, manage stress and stop tobacco.','रोज़ एक ही समय पर 7–8 घंटे सोएँ, तेज़ खर्राटों का इलाज करवाएँ, तनाव संभालें और तंबाकू छोड़ें।','روزانہ ایک ہی وقت پر 7–8 گھنٹے سوئیں، تیز خراٹوں کا علاج کروائیں، ذہنی دباؤ سنبھالیں اور تمباکو چھوڑیں۔')],
  ['🩺',t('Measure and maintain','जाँचें और बनाए रखें','جانچیں اور برقرار رکھیں'),t('Check HbA1c, weight and waist on schedule, adjust medicines with your doctor, and act early on any regain.','HbA1c, वज़न और कमर समय पर जाँचें, दवाएँ डॉक्टर के साथ ठीक करें, और वज़न लौटे तो जल्दी क़दम उठाएँ।','HbA1c، وزن اور کمر وقت پر جانچیں، دوائیں ڈاکٹر کے ساتھ درست کریں، اور وزن لوٹے تو جلد قدم اٹھائیں۔')]],
 evT:t('What the research shows','रिसर्च क्या कहती है','تحقیق کیا کہتی ہے'),
 ev:[
  ['58%',t('fewer pre-diabetic adults developed diabetes with lifestyle change (US Diabetes Prevention Program, about 3 years).','लाइफ़स्टाइल बदलने से इतने कम प्रीडायबिटिक लोगों को डायबिटीज़ हुई (अमेरिकी Diabetes Prevention Program, लगभग 3 साल)।','طرزِ زندگی بدلنے سے اتنے کم پری ڈایابیٹک افراد کو ذیابیطس ہوئی (امریکی Diabetes Prevention Program، تقریباً 3 سال)۔'),'https://pmc.ncbi.nlm.nih.gov/articles/PMC3135022'],
  ['46%',t('reached remission at 1 year on a supervised formula-diet programme (DiRECT trial, diabetes under 6 years, not on insulin). It was 36% at 2 years.','निगरानी वाले फ़ॉर्मूला-डाइट प्रोग्राम से 1 साल में रिमिशन में आए (DiRECT ट्रायल, 6 साल से कम की डायबिटीज़, इंसुलिन पर नहीं)। 2 साल पर यह 36% था।','نگرانی والے فارمولا ڈائٹ پروگرام سے 1 سال میں ریمشن میں آئے (DiRECT ٹرائل، 6 سال سے کم کی ذیابیطس، انسولین پر نہیں)۔ 2 سال پر یہ 36% تھا۔'),'https://pubmed.ncbi.nlm.nih.gov/38423026/'],
  ['81%',t('of those who kept off more than 10 kg were still in remission at 2 years in the same trial.','लोग, जिन्होंने 10 किलो से ज़्यादा वज़न घटाए रखा, उसी ट्रायल में 2 साल पर भी रिमिशन में थे।','افراد، جنہوں نے 10 کلو سے زیادہ وزن گھٹائے رکھا، اسی ٹرائل میں 2 سال پر بھی ریمشن میں تھے۔'),'https://pubmed.ncbi.nlm.nih.gov/38423026/']],
 src:t('Study','स्टडी','مطالعہ'),
 modT:t('The 5 modules','5 मॉड्यूल','5 ماڈیول'),
 mod:t('Module','मॉड्यूल','ماڈیول'),
 planT:t('Your reversal plan','आपका रिवर्सल प्लान','آپ کا ریورسل پلان'),
 who:t('I have','मुझे है','مجھے ہے'),
 pre:t('Pre-diabetes','प्रीडायबिटीज़','پری ڈایابیٹیز'),
 dm:t('Type 2 diabetes','टाइप 2 डायबिटीज़','ٹائپ 2 ذیابیطس'),
 p6:t('6-month plan','6 महीने का प्लान','6 مہینے کا پلان'),
 p12:t('1-year plan','1 साल का प्लान','1 سال کا پلان'),
 wt:t('My starting weight (kg)','मेरा शुरू का वज़न (किलो)','میرا ابتدائی وزن (کلو)'),
 ht:t('My height (cm)','मेरी लंबाई (सेमी)','میرا قد (سینٹی میٹر)'),
 goalW:t('Weight goal (kg)','वज़न का लक्ष्य (किलो)','وزن کا ہدف (کلو)'),
 bmi:t('BMI now','अभी का BMI','موجودہ BMI'),
 bmiN:t('South Asians get diabetes at a lower BMI: 23 or more counts as overweight, 25 or more as obesity. If you are already lean, do not crash diet; see your doctor about other causes.','साउथ एशियन लोगों को कम BMI पर भी डायबिटीज़ होती है: 23 या ज़्यादा ओवरवेट, 25 या ज़्यादा मोटापा माना जाता है। अगर आप पहले से दुबले हैं, तो क्रैश डाइट न करें; दूसरे कारणों के लिए डॉक्टर से मिलें।','جنوبی ایشیائی لوگوں کو کم BMI پر بھی ذیابیطس ہوتی ہے: 23 یا زیادہ کو زائد وزن، 25 یا زیادہ کو موٹاپا مانا جاتا ہے۔ اگر آپ پہلے سے دبلے ہیں تو کریش ڈائٹ نہ کریں؛ دوسری وجوہات کے لیے ڈاکٹر سے ملیں۔'),
 done:t('done','पूरे हुए','مکمل'),
 print:t('Print my plan','मेरा प्लान प्रिंट करें','میرا پلان پرنٹ کریں'),
 reset:t('Clear ticks','टिक हटाएँ','ٹک ہٹائیں'),
 saved:t('Your choices and ticks are saved only on this device.','आपकी पसंद और टिक सिर्फ़ इसी डिवाइस पर सेव होते हैं।','آپ کے انتخاب اور ٹک صرف اسی ڈیوائس پر محفوظ ہوتے ہیں۔'),
 bannerT:t('Can pre-diabetes and type 2 diabetes be reversed?','क्या प्रीडायबिटीज़ और टाइप 2 डायबिटीज़ रिवर्स हो सकती है?','کیا پری ڈایابیٹیز اور ٹائپ 2 ذیابیطس ریورس ہو سکتی ہے؟'),
 bannerD:t('Pre-diabetes often can. Some people with type 2 diabetes reach remission, especially early. Follow 5 modules with a 6-month or 1-year plan.','प्रीडायबिटीज़ अक्सर पलट सकती है। टाइप 2 डायबिटीज़ वाले कुछ लोग रिमिशन तक पहुँचते हैं, ख़ासकर शुरुआत में। 5 मॉड्यूल और 6 महीने या 1 साल के प्लान के साथ चलें।','پری ڈایابیٹیز اکثر پلٹ سکتی ہے۔ ٹائپ 2 ذیابیطس والے کچھ لوگ ریمشن تک پہنچتے ہیں، خاص طور پر شروع میں۔ 5 ماڈیول اور 6 مہینے یا 1 سال کے پلان کے ساتھ چلیں۔'),
 go:t('Start the reversal programme','रिवर्सल प्रोग्राम शुरू करें','ریورسل پروگرام شروع کریں'),
 photos:t('Picture credits','तस्वीरों का श्रेय','تصاویر کا کریڈٹ'),
 foot:t('General education, not a personal prescription. Agree your targets and medicines with your own doctor.','यह आम जानकारी है, आपका निजी नुस्ख़ा नहीं। अपने लक्ष्य और दवाएँ अपने डॉक्टर के साथ तय करें।','یہ عمومی معلومات ہے، آپ کا ذاتی نسخہ نہیں۔ اپنے اہداف اور دوائیں اپنے ڈاکٹر کے ساتھ طے کریں۔')
};

/* numbers table */
R.lab={head:[t('Test','जाँच','ٹیسٹ'),t('Normal','नॉर्मल','نارمل'),t('Pre-diabetes','प्रीडायबिटीज़','پری ڈایابیٹیز'),t('Diabetes','डायबिटीज़','ذیابیطس')],
 rows:[['HbA1c','< 5.7%','5.7–6.4%','≥ 6.5%'],
  [t('Fasting sugar (mg/dL)','खाली पेट शुगर (mg/dL)','نہار منہ شوگر (mg/dL)'),'< 100','100–125','≥ 126'],
  [t('2 hours after 75 g glucose (mg/dL)','75 ग्राम ग्लूकोज़ के 2 घंटे बाद (mg/dL)','75 گرام گلوکوز کے 2 گھنٹے بعد (mg/dL)'),'< 140','140–199','≥ 200']],
 note:t('American Diabetes Association cut-offs. Some guidelines use different pre-diabetes limits. A diabetes diagnosis usually needs a repeat test.','अमेरिकन डायबिटीज़ एसोसिएशन की सीमाएँ। कुछ गाइडलाइन प्रीडायबिटीज़ की अलग सीमा रखती हैं। डायबिटीज़ पक्की करने के लिए आम तौर पर दोबारा जाँच होती है।','امریکن ڈایابیٹیز ایسوسی ایشن کی حدیں۔ کچھ گائیڈ لائنز پری ڈایابیٹیز کی مختلف حد رکھتی ہیں۔ ذیابیطس کی تشخیص کے لیے عموماً دوبارہ ٹیسٹ ہوتا ہے۔')};

/* modules: [title, summary, images, blocks[[heading, items]]] */
R.mods=[
{icon:'🔬',n:t('Understand and measure','समझें और जाँचें','سمجھیں اور جانچیں'),
 s:t('What goes wrong, who can reverse it, and your starting numbers.','गड़बड़ कहाँ होती है, कौन रिवर्स कर सकता है, और आपके शुरू के नंबर।','خرابی کہاں ہوتی ہے، کون ریورس کر سکتا ہے، اور آپ کے ابتدائی نمبر۔'),
 img:['pancreas','islet','control'],lab:1,
 b:[[t('What goes wrong','गड़बड़ क्या होती है','خرابی کیا ہوتی ہے'),[
   t('Muscle and liver stop responding well to insulin, so sugar stays in the blood.','मांसपेशियाँ और लिवर इंसुलिन की बात ठीक से नहीं सुनते, इसलिए शुगर खून में रह जाती है।','پٹھے اور جگر انسولین کا ٹھیک جواب نہیں دیتے، اس لیے شوگر خون میں رہ جاتی ہے۔'),
   t('Extra fat in the liver and pancreas is thought to push sugar up and tire the insulin-making cells. Losing weight drains this fat.','माना जाता है कि लिवर और पैंक्रियास की ज़्यादा चर्बी शुगर बढ़ाती है और इंसुलिन बनाने वाली कोशिकाओं को थका देती है। वज़न घटाने से यह चर्बी निकलती है।','خیال ہے کہ جگر اور لبلبے کی اضافی چربی شوگر بڑھاتی ہے اور انسولین بنانے والے خلیوں کو تھکا دیتی ہے۔ وزن گھٹانے سے یہ چربی نکلتی ہے۔')]],
  [t('Who has the best chance','किसके चांस सबसे अच्छे हैं','کس کے امکانات سب سے اچھے ہیں'),[
   t('Pre-diabetes, or type 2 diabetes diagnosed within about 6 years.','प्रीडायबिटीज़, या लगभग 6 साल के अंदर पता चली टाइप 2 डायबिटीज़।','پری ڈایابیٹیز، یا تقریباً 6 سال کے اندر تشخیص ہوئی ٹائپ 2 ذیابیطس۔'),
   t('Not yet needing insulin, and able to lose weight.','अभी इंसुलिन की ज़रूरत न हो, और वज़न घटा सकते हों।','ابھی انسولین کی ضرورت نہ ہو، اور وزن گھٹا سکتے ہوں۔'),
   t('Longer diabetes can still improve a lot, even if full remission is less likely.','पुरानी डायबिटीज़ में भी काफ़ी सुधार हो सकता है, चाहे पूरा रिमिशन कम संभव हो।','پرانی ذیابیطس میں بھی کافی بہتری آ سکتی ہے، چاہے مکمل ریمشن کم ممکن ہو۔')]],
  [t('Get these before you start','शुरू करने से पहले ये करवाएँ','شروع کرنے سے پہلے یہ کروائیں'),[
   t('HbA1c and fasting sugar.','HbA1c और खाली पेट शुगर।','HbA1c اور نہار منہ شوگر۔'),
   t('Weight, height, waist and blood pressure.','वज़न, लंबाई, कमर और ब्लड प्रेशर।','وزن، قد، کمر اور بلڈ پریشر۔'),
   t('Cholesterol, kidney tests, urine albumin and liver tests.','कोलेस्ट्रॉल, किडनी जाँच, पेशाब में एल्ब्यूमिन और लिवर जाँच।','کولیسٹرول، گردوں کے ٹیسٹ، پیشاب میں البیومن اور جگر کے ٹیسٹ۔'),
   t('An eye (retina) check if you have diabetes.','डायबिटीज़ हो तो आँख के पर्दे (रेटिना) की जाँच।','ذیابیطس ہو تو آنکھ کے پردے (ریٹینا) کا معائنہ۔')]]]},
{icon:'🥗',n:t('Eat for remission','रिमिशन वाला खाना','ریمشن والی خوراک'),
 s:t('The plate, the swaps and five ways to eat. Pick the one you can keep.','प्लेट, अदला-बदली और खाने के पाँच तरीक़े। वही चुनें जो आप निभा सकें।','پلیٹ، متبادل اور کھانے کے پانچ طریقے۔ وہی چنیں جو آپ نبھا سکیں۔'),
 img:['thali','methi','jowar','curd'],
 b:[[t('Build every plate','हर प्लेट ऐसे बनाएँ','ہر پلیٹ ایسے بنائیں'),[
   t('Half vegetables, a quarter protein (dal, chana, curd, paneer, eggs, fish, chicken), a quarter roti or rice.','आधी सब्ज़ी, एक चौथाई प्रोटीन (दाल, चना, दही, पनीर, अंडे, मछली, चिकन), एक चौथाई रोटी या चावल।','آدھی سبزی، ایک چوتھائی پروٹین (دال، چنا، دہی، پنیر، انڈے، مچھلی، چکن)، ایک چوتھائی روٹی یا چاول۔'),
   t('Eat vegetables and protein first, rice or roti last.','पहले सब्ज़ी और प्रोटीन खाएँ, चावल या रोटी आख़िर में।','پہلے سبزی اور پروٹین کھائیں، چاول یا روٹی آخر میں۔'),
   t('Indian diets average 62% of calories from carbohydrate. Changing rice for millet is not enough; the total portion must come down.','भारतीय खाने में औसतन 62% कैलोरी कार्ब से आती है। सिर्फ़ चावल की जगह मिलेट काफ़ी नहीं; कुल मात्रा घटानी होगी।','بھارتی خوراک میں اوسطاً 62% کیلوریز کاربوہائیڈریٹ سے آتی ہیں۔ صرف چاول کی جگہ باجرہ کافی نہیں؛ کل مقدار گھٹانی ہوگی۔')]],
  [t('Simple swaps','आसान अदला-बदली','آسان متبادل'),[
   t('Sweet tea, juice and cola → water, plain chaas or unsweetened tea.','मीठी चाय, जूस और कोला → पानी, सादी छाछ या बिना चीनी की चाय।','میٹھی چائے، جوس اور کولا ← پانی، سادہ لسی یا بغیر چینی کی چائے۔'),
   t('Maida, naan and white bread → whole wheat, jowar, bajra or ragi roti.','मैदा, नान और सफ़ेद ब्रेड → गेहूँ, ज्वार, बाजरा या रागी की रोटी।','میدہ، نان اور سفید ڈبل روٹی ← گندم، جوار، باجرے یا راگی کی روٹی۔'),
   t('Fried snacks and biscuits → roasted chana, nuts, sprouts or cucumber.','तले नमकीन और बिस्किट → भुना चना, मेवे, अंकुरित दाल या खीरा।','تلے ہوئے نمکین اور بسکٹ ← بھنے چنے، میوے، انکرت دالیں یا کھیرا۔'),
   t('Mithai every day → a small portion on occasions, after a meal.','रोज़ मिठाई → ख़ास मौक़ों पर थोड़ी सी, खाने के बाद।','روزانہ مٹھائی ← خاص مواقع پر تھوڑی سی، کھانے کے بعد۔')]],
  [t('Five ways to do it','करने के पाँच तरीक़े','کرنے کے پانچ طریقے'),[
   t('Smaller portions: about 500 fewer calories a day. The easiest start.','छोटी मात्रा: रोज़ लगभग 500 कैलोरी कम। सबसे आसान शुरुआत।','کم مقدار: روزانہ تقریباً 500 کیلوریز کم۔ سب سے آسان آغاز۔'),
   t('Mediterranean-style: vegetables, pulses, whole grains, nuts, fish and olive or mustard oil.','मेडिटेरेनियन तरीक़ा: सब्ज़ी, दालें, साबुत अनाज, मेवे, मछली और ऑलिव या सरसों का तेल।','بحیرۂ روم کا انداز: سبزیاں، دالیں، ثابت اناج، میوے، مچھلی اور زیتون یا سرسوں کا تیل۔'),
   t('Lower-carbohydrate: much less rice, roti and sugar, more vegetables and protein.','कम कार्ब: चावल, रोटी और चीनी काफ़ी कम, सब्ज़ी और प्रोटीन ज़्यादा।','کم کارب: چاول، روٹی اور چینی کافی کم، سبزی اور پروٹین زیادہ۔'),
   t('Total diet replacement: about 825–850 calories a day of formula food for 12–20 weeks, only with a doctor. This has the strongest remission evidence.','टोटल डाइट रिप्लेसमेंट: 12–20 हफ़्ते रोज़ लगभग 825–850 कैलोरी का फ़ॉर्मूला फ़ूड, सिर्फ़ डॉक्टर के साथ। रिमिशन का सबसे मज़बूत सबूत इसी का है।','ٹوٹل ڈائٹ ریپلیسمنٹ: 12–20 ہفتے روزانہ تقریباً 825–850 کیلوریز کی فارمولا خوراک، صرف ڈاکٹر کے ساتھ۔ ریمشن کا سب سے مضبوط ثبوت اسی کا ہے۔'),
   t('A 10-hour eating window (such as 9 am to 7 pm) can help some people eat less. Not safe with insulin or sulfonylureas without advice.','10 घंटे की खाने की खिड़की (जैसे सुबह 9 से शाम 7) से कुछ लोग कम खाते हैं। इंसुलिन या सल्फोनिलयूरिया पर बिना सलाह सुरक्षित नहीं।','کھانے کی 10 گھنٹے کی ونڈو (جیسے صبح 9 سے شام 7) سے کچھ لوگ کم کھاتے ہیں۔ انسولین یا سلفونائل یوریا پر بغیر مشورے کے محفوظ نہیں۔')]],
  [t('A sample day','एक दिन का नमूना','ایک دن کا نمونہ'),[
   t('Breakfast: vegetable besan chilla or two eggs, with plain curd.','नाश्ता: सब्ज़ी वाला बेसन चीला या दो अंडे, सादे दही के साथ।','ناشتہ: سبزی والا بیسن چیلا یا دو انڈے، سادہ دہی کے ساتھ۔'),
   t('Lunch: salad first, then dal or fish, a big serving of sabzi and one roti.','दोपहर: पहले सलाद, फिर दाल या मछली, भरपूर सब्ज़ी और एक रोटी।','دوپہر: پہلے سلاد، پھر دال یا مچھلی، بھرپور سبزی اور ایک روٹی۔'),
   t('Snack: a small handful of nuts or roasted chana.','शाम: एक छोटी मुट्ठी मेवे या भुना चना।','شام: ایک چھوٹی مٹھی میوے یا بھنے چنے۔'),
   t('Dinner, early: vegetable soup, paneer or chicken, sabzi and a small katori of brown rice.','रात (जल्दी): सब्ज़ी का सूप, पनीर या चिकन, सब्ज़ी और एक छोटी कटोरी ब्राउन राइस।','رات (جلدی): سبزی کا سوپ، پنیر یا چکن، سبزی اور ایک چھوٹی کٹوری براؤن چاول۔')]]]},
{icon:'🏃',n:t('Move your muscles','मांसपेशियाँ चलाएँ','پٹھوں کو حرکت دیں'),
 s:t('Working muscle pulls sugar out of the blood.','काम करती मांसपेशी खून से शुगर खींचती है।','کام کرتا پٹھا خون سے شوگر کھینچتا ہے۔'),
 img:['muscle','walk','sit','wall','row'],
 b:[[t('Weekly target','हफ़्ते का लक्ष्य','ہفتہ وار ہدف'),[
   t('150 minutes or more of brisk walking, cycling or swimming, spread over at least 3 days.','150 मिनट या ज़्यादा तेज़ चाल, साइकिल या तैराकी, कम से कम 3 दिनों में बाँटकर।','150 منٹ یا زیادہ تیز چہل قدمی، سائیکل یا تیراکی، کم از کم 3 دنوں میں تقسیم کر کے۔'),
   t('Strength work on 2–3 non-consecutive days: legs, hips, back, chest and arms.','2–3 अलग-अलग दिन ताक़त की कसरत: पैर, कूल्हे, पीठ, छाती और बाज़ू।','2–3 الگ الگ دن طاقت کی ورزش: ٹانگیں، کولہے، کمر، سینہ اور بازو۔'),
   t('Walk 10–15 minutes after your main meals.','मुख्य खानों के बाद 10–15 मिनट टहलें।','بڑے کھانوں کے بعد 10–15 منٹ ٹہلیں۔'),
   t('Stand up and move for a few minutes every half hour of sitting.','हर आधे घंटे बैठने के बाद कुछ मिनट उठकर चलें।','ہر آدھے گھنٹے بیٹھنے کے بعد چند منٹ اٹھ کر چلیں۔')]],
  [t('Start gently','धीरे शुरू करें','آہستہ شروع کریں'),[
   t('Week 1: 10 minutes a day. Add 5 minutes each week up to 30–45.','पहला हफ़्ता: रोज़ 10 मिनट। हर हफ़्ते 5 मिनट बढ़ाकर 30–45 तक जाएँ।','پہلا ہفتہ: روزانہ 10 منٹ۔ ہر ہفتے 5 منٹ بڑھا کر 30–45 تک جائیں۔'),
   t('Chair sit-to-stand, wall push-ups and towel rows: 2 sets of 8–12 each.','कुर्सी से उठना-बैठना, दीवार पुश-अप और तौलिया खिंचाव: हर एक के 8–12 के 2 सेट।','کرسی سے اٹھنا بیٹھنا، دیوار پش اپ اور تولیہ کھنچاؤ: ہر ایک کے 8–12 کے 2 سیٹ۔'),
   t('Numb feet, eye disease, chest pain or heart disease: get cleared first and check your feet daily.','पैर सुन्न, आँख की बीमारी, सीने में दर्द या दिल की बीमारी: पहले डॉक्टर से इजाज़त लें और रोज़ पैर देखें।','پاؤں سن، آنکھ کی بیماری، سینے میں درد یا دل کی بیماری: پہلے ڈاکٹر سے اجازت لیں اور روزانہ پاؤں دیکھیں۔')]]]},
{icon:'🌙',n:t('Sleep, stress and habits','नींद, तनाव और आदतें','نیند، ذہنی دباؤ اور عادات'),
 s:t('The quiet causes of high sugar.','हाई शुगर की छिपी वजहें।','ہائی شوگر کی خاموش وجوہات۔'),
 img:['light','trail','milk'],
 b:[[t('Sleep','नींद','نیند'),[
   t('Aim for 7–8 hours, with the same bedtime and waking time every day.','7–8 घंटे की नींद लें, रोज़ सोने और उठने का एक ही समय रखें।','7–8 گھنٹے کی نیند لیں، روزانہ سونے اور جاگنے کا ایک ہی وقت رکھیں۔'),
   t('Loud snoring, pauses in breathing or daytime sleepiness: ask to be tested for sleep apnoea.','तेज़ खर्राटे, साँस रुकना या दिन में नींद आना: स्लीप एपनिया की जाँच के लिए कहें।','تیز خراٹے، سانس رکنا یا دن میں نیند آنا: سلیپ ایپنیا کی جانچ کے لیے کہیں۔'),
   t('Finish dinner 2–3 hours before bed and put screens away.','सोने से 2–3 घंटे पहले खाना ख़त्म करें और स्क्रीन दूर रखें।','سونے سے 2–3 گھنٹے پہلے کھانا ختم کریں اور اسکرین دور رکھیں۔')]],
  [t('Stress and support','तनाव और साथ','ذہنی دباؤ اور ساتھ'),[
   t('10 minutes a day of slow breathing, prayer, meditation or gentle yoga.','रोज़ 10 मिनट धीमी साँस, इबादत-पूजा, मेडिटेशन या हल्का योग।','روزانہ 10 منٹ آہستہ سانس، عبادت، مراقبہ یا ہلکا یوگا۔'),
   t('Cook and walk with family: a shared plan lasts longer.','परिवार के साथ पकाएँ और टहलें: साथ वाला प्लान ज़्यादा टिकता है।','خاندان کے ساتھ پکائیں اور ٹہلیں: مشترکہ پلان زیادہ دیر چلتا ہے۔'),
   t('Low mood or feeling worn out by diabetes is common. Tell your doctor.','डायबिटीज़ से उदासी या थकान महसूस होना आम है। डॉक्टर को बताएँ।','ذیابیطس سے اداسی یا تھکن محسوس ہونا عام ہے۔ ڈاکٹر کو بتائیں۔')]],
  [t('Habits to drop','ये आदतें छोड़ें','یہ عادتیں چھوڑیں'),[
   t('Smoking and chewing tobacco of every kind.','हर तरह का सिगरेट-बीड़ी और तंबाकू।','ہر قسم کی سگریٹ نوشی اور تمباکو۔'),
   t('Alcohol adds calories and can cause low sugar with some medicines; avoiding it is best.','शराब कैलोरी बढ़ाती है और कुछ दवाओं के साथ शुगर गिरा सकती है; न पीना सबसे अच्छा।','شراب کیلوریز بڑھاتی ہے اور کچھ دواؤں کے ساتھ شوگر گرا سکتی ہے؛ پرہیز بہترین ہے۔')]]]},
{icon:'🩺',n:t('Monitor, medicines and maintain','निगरानी, दवाएँ और बनाए रखना','نگرانی، دوائیں اور برقرار رکھنا'),
 s:t('Stay safe while improving, and keep the result.','सुधार के दौरान सुरक्षित रहें, और नतीजा बनाए रखें।','بہتری کے دوران محفوظ رہیں، اور نتیجہ برقرار رکھیں۔'),
 img:['meter','cinnamon','jamun'],
 b:[[t('Check on schedule','समय पर जाँच','وقت پر جانچ'),[
   t('Weigh weekly; measure waist monthly.','हर हफ़्ते वज़न; हर महीने कमर नापें।','ہر ہفتے وزن؛ ہر مہینے کمر ناپیں۔'),
   t('HbA1c every 3 months with diabetes; every 6–12 months with pre-diabetes.','डायबिटीज़ में हर 3 महीने HbA1c; प्रीडायबिटीज़ में हर 6–12 महीने।','ذیابیطس میں ہر 3 مہینے HbA1c؛ پری ڈایابیٹیز میں ہر 6–12 مہینے۔'),
   t('Remission means HbA1c below 6.5% at least 3 months after stopping diabetes medicine.','रिमिशन यानी डायबिटीज़ की दवा बंद करने के कम से कम 3 महीने बाद HbA1c 6.5% से कम।','ریمشن یعنی ذیابیطس کی دوا بند کرنے کے کم از کم 3 مہینے بعد HbA1c 6.5% سے کم۔'),
   t('Keep eye, foot and kidney checks even in remission.','रिमिशन में भी आँख, पैर और किडनी की जाँच जारी रखें।','ریمشن میں بھی آنکھ، پاؤں اور گردوں کا معائنہ جاری رکھیں۔')]],
  [t('Medicines','दवाएँ','دوائیں'),[
   t('Only your doctor reduces or stops a medicine.','दवा कम या बंद सिर्फ़ डॉक्टर करें।','دوا کم یا بند صرف ڈاکٹر کریں۔'),
   t('Low sugar (shaky, sweaty, confused): take 15 g fast sugar, recheck in 15 minutes and repeat if still low. Get emergency help if the person cannot swallow safely.','शुगर लो (काँपना, पसीना, उलझन): 15 ग्राम तेज़ शुगर लें, 15 मिनट बाद जाँचें, कम रहे तो दोहराएँ। निगल न पा रहे हों तो इमरजेंसी मदद लें।','شوگر کم (کپکپی، پسینہ، الجھن): 15 گرام تیز شوگر لیں، 15 منٹ بعد دوبارہ جانچیں، کم رہے تو دہرائیں۔ نگل نہ سکیں تو ہنگامی مدد لیں۔'),
   t('Metformin or weight-loss medicines may be sensible additions. Ask your doctor.','मेटफ़ॉर्मिन या वज़न घटाने की दवाएँ भी सही मदद हो सकती हैं। डॉक्टर से पूछें।','میٹفارمن یا وزن گھٹانے کی دوائیں بھی مناسب اضافہ ہو سکتی ہیں۔ ڈاکٹر سے پوچھیں۔')]],
  [t('Home remedies: the honest picture','घरेलू नुस्ख़े: सच्ची बात','گھریلو نسخے: سچی بات'),[
   t('Methi, cinnamon, karela, jamun and amla may lower sugar a little. None of them reverses diabetes.','मेथी, दालचीनी, करेला, जामुन और आँवला शुगर थोड़ी घटा सकते हैं। इनमें से कोई डायबिटीज़ रिवर्स नहीं करता।','میتھی، دارچینی، کریلا، جامن اور آملہ شوگر تھوڑی گھٹا سکتے ہیں۔ ان میں سے کوئی ذیابیطس ریورس نہیں کرتا۔'),
   t('With diabetes medicines they can add up to low sugar. Tell your doctor what you take.','डायबिटीज़ की दवाओं के साथ ये मिलकर शुगर बहुत गिरा सकते हैं। जो लेते हैं, डॉक्टर को बताएँ।','ذیابیطس کی دواؤں کے ساتھ یہ مل کر شوگر زیادہ گرا سکتے ہیں۔ جو لیتے ہیں، ڈاکٹر کو بتائیں۔')]],
  [t('If weight comes back','अगर वज़न लौट आए','اگر وزن واپس آئے'),[
   t('A rise of 2 kg: restart food notes and daily walks at once.','2 किलो बढ़े तो: खाने का हिसाब और रोज़ की वॉक तुरंत फिर शुरू करें।','2 کلو بڑھے تو: کھانے کا حساب اور روزانہ چہل قدمی فوراً دوبارہ شروع کریں۔'),
   t('A rise of 4 kg, or HbA1c climbing: see your doctor or dietitian for a structured restart.','4 किलो बढ़े या HbA1c चढ़े तो: नए सिरे से प्लान के लिए डॉक्टर या डायटीशियन से मिलें।','4 کلو بڑھے یا HbA1c چڑھے تو: نئے سرے سے پلان کے لیے ڈاکٹر یا ماہرِ غذا سے ملیں۔')]]]}
];

/* plan: month blocks. pre / dm lines are added for that track. */
function m(label,title,items,pre,dm){return {label:label,title:title,items:items,pre:pre,dm:dm}}
var walk=t('Walk 10 minutes after two meals every day.','रोज़ दो खानों के बाद 10 मिनट टहलें।','روزانہ دو کھانوں کے بعد 10 منٹ ٹہلیں۔'),
 drinks=t('Stop all sugary drinks and sugar in tea.','सारे मीठे ड्रिंक और चाय की चीनी बंद करें।','تمام میٹھے مشروبات اور چائے کی چینی بند کریں۔'),
 plate=t('Use the half-vegetable plate at lunch and dinner.','दोपहर और रात में आधी-सब्ज़ी वाली प्लेट अपनाएँ।','دوپہر اور رات میں آدھی سبزی والی پلیٹ اپنائیں۔'),
 sleep=t('Fix a bedtime and get 7–8 hours.','सोने का समय तय करें और 7–8 घंटे सोएँ।','سونے کا وقت مقرر کریں اور 7–8 گھنٹے سوئیں۔'),
 str=t('Add strength work twice a week.','हफ़्ते में दो बार ताक़त की कसरत जोड़ें।','ہفتے میں دو بار طاقت کی ورزش شامل کریں۔'),
 t150=t('Reach 150 minutes of brisk activity a week.','हफ़्ते में 150 मिनट तेज़ चाल तक पहुँचें।','ہفتے میں 150 منٹ تیز سرگرمی تک پہنچیں۔');
var M=t('Month','महीना','مہینہ');R.month=M;
var g1=m([1],t('Start and measure','शुरुआत और जाँच','آغاز اور جانچ'),[
  t('Do the baseline tests in Module 1 and see your doctor.','मॉड्यूल 1 की शुरू की जाँचें करवाएँ और डॉक्टर से मिलें।','ماڈیول 1 کے ابتدائی ٹیسٹ کروائیں اور ڈاکٹر سے ملیں۔'),drinks,walk,
  t('Write down what you eat for 7 days.','7 दिन तक जो खाएँ, लिखें।','7 دن تک جو کھائیں، لکھیں۔')],
  t('Choose your way of eating from Module 2.','मॉड्यूल 2 से अपना खाने का तरीक़ा चुनें।','ماڈیول 2 سے اپنا کھانے کا طریقہ چنیں۔'),
  t('Agree a medicine and sugar-checking plan before eating less.','कम खाने से पहले दवा और शुगर जाँच का प्लान तय करें।','کم کھانے سے پہلے دوا اور شوگر جانچ کا پلان طے کریں۔'));
var g2=m([2],t('Change the plate','प्लेट बदलें','پلیٹ بدلیں'),[plate,sleep,
  t('Build up to 30 minutes of walking on 5 days.','5 दिन 30 मिनट चलने तक पहुँचें।','5 دن 30 منٹ چہل قدمی تک پہنچیں۔')],
  t('Expect about 1–2 kg down this month.','इस महीने लगभग 1–2 किलो घटने की उम्मीद रखें।','اس مہینے تقریباً 1–2 کلو کمی کی امید رکھیں۔'),
  t('If on supervised diet replacement, weigh weekly and check sugar daily.','निगरानी वाली डाइट रिप्लेसमेंट पर हैं तो हर हफ़्ते वज़न और रोज़ शुगर जाँचें।','نگرانی والی ڈائٹ ریپلیسمنٹ پر ہیں تو ہر ہفتے وزن اور روزانہ شوگر جانچیں۔'));
var g3=m([3],t('Build strength','ताक़त बढ़ाएँ','طاقت بڑھائیں'),[str,t150,
  t('Repeat weight, waist and blood pressure.','वज़न, कमर और ब्लड प्रेशर दोबारा नापें।','وزن، کمر اور بلڈ پریشر دوبارہ ناپیں۔')],
  t('Halfway to your weight goal is excellent.','वज़न लक्ष्य का आधा रास्ता बहुत बढ़िया है।','وزن کے ہدف کا آدھا راستہ بہترین ہے۔'),
  t('Repeat HbA1c and review medicines.','HbA1c दोबारा करवाएँ और दवाएँ रिव्यू करें।','HbA1c دوبارہ کروائیں اور دواؤں کا جائزہ لیں۔'));
var g4=m([4],t('Break the plateau','रुके वज़न को तोड़ें','رکے ہوئے وزن کو توڑیں'),[
  t('Recheck portions of rice, roti, oil and snacks.','चावल, रोटी, तेल और स्नैक्स की मात्रा फिर जाँचें।','چاول، روٹی، تیل اور اسنیکس کی مقدار دوبارہ جانچیں۔'),
  t('Add a third strength day or longer walks.','तीसरा ताक़त वाला दिन या लंबी वॉक जोड़ें।','تیسرا طاقت والا دن یا لمبی چہل قدمی شامل کریں۔'),
  t('Plan ahead for weddings, travel and festivals.','शादी, सफ़र और त्योहार के लिए पहले से प्लान करें।','شادی، سفر اور تہواروں کے لیے پہلے سے منصوبہ بنائیں۔')],
  t('Keep one daily walk even on busy days.','व्यस्त दिन में भी एक वॉक ज़रूर करें।','مصروف دن میں بھی ایک چہل قدمی ضرور کریں۔'),
  t('After diet replacement, bring ordinary food back step by step.','डाइट रिप्लेसमेंट के बाद आम खाना धीरे-धीरे वापस लाएँ।','ڈائٹ ریپلیسمنٹ کے بعد عام کھانا مرحلہ وار واپس لائیں۔'));
var g5=m([5],t('Make it routine','रूटीन बनाएँ','معمول بنائیں'),[
  t('Keep a list of 10 meals your family enjoys.','घर को पसंद आने वाले 10 खानों की लिस्ट रखें।','گھر والوں کے پسندیدہ 10 کھانوں کی فہرست رکھیں۔'),
  t('Practise 10 minutes of calm breathing daily.','रोज़ 10 मिनट सुकून वाली साँस का अभ्यास करें।','روزانہ 10 منٹ پرسکون سانس کی مشق کریں۔'),
  t('Walk or exercise with a partner.','किसी साथी के साथ चलें या कसरत करें।','کسی ساتھی کے ساتھ چلیں یا ورزش کریں۔')],
  t('Recheck waist: it should be shrinking.','कमर दोबारा नापें: घटनी चाहिए।','کمر دوبارہ ناپیں: گھٹنی چاہیے۔'),
  t('Ask your doctor to check your feet.','डॉक्टर से पैरों की जाँच करवाएँ।','ڈاکٹر سے پاؤں کا معائنہ کروائیں۔'));
var g6=m([6],t('Six-month review','छह महीने का रिव्यू','چھ ماہ کا جائزہ'),[
  t('Repeat HbA1c, fasting sugar, cholesterol and blood pressure.','HbA1c, खाली पेट शुगर, कोलेस्ट्रॉल और ब्लड प्रेशर दोबारा करवाएँ।','HbA1c، نہار منہ شوگر، کولیسٹرول اور بلڈ پریشر دوبارہ کروائیں۔'),
  t('Compare with month 1 and set the next goal.','पहले महीने से तुलना करें और अगला लक्ष्य तय करें।','پہلے مہینے سے موازنہ کریں اور اگلا ہدف طے کریں۔')],
  t('Goal: 5–7% weight loss and HbA1c back under 5.7% if possible.','लक्ष्य: 5–7% वज़न कम और हो सके तो HbA1c 5.7% से नीचे।','ہدف: 5–7% وزن میں کمی اور ہو سکے تو HbA1c 5.7% سے نیچے۔'),
  t('Goal: HbA1c under 6.5%, and if medicines were stopped, confirm it after 3 months.','लक्ष्य: HbA1c 6.5% से कम, और दवा बंद हुई हो तो 3 महीने बाद पक्का करें।','ہدف: HbA1c 6.5% سے کم، اور دوا بند ہوئی ہو تو 3 مہینے بعد تصدیق کریں۔'));
var y7=m([7,8,9],t('Protect the result','नतीजे को बचाएँ','نتیجے کی حفاظت کریں'),[
  t('Weigh weekly and act on a 2 kg rise.','हर हफ़्ते वज़न करें, 2 किलो बढ़े तो तुरंत क़दम लें।','ہر ہفتے وزن کریں، 2 کلو بڑھے تو فوراً قدم اٹھائیں۔'),
  t('Aim for 200–300 minutes of activity a week to hold weight off.','वज़न रोके रखने को हफ़्ते में 200–300 मिनट एक्टिविटी का लक्ष्य रखें।','وزن روکے رکھنے کے لیے ہفتے میں 200–300 منٹ سرگرمی کا ہدف رکھیں۔'),
  t('Progress your strength exercises.','ताक़त की कसरत को थोड़ा कठिन करते जाएँ।','طاقت کی ورزشیں بتدریج مشکل کریں۔')],
  t('Repeat HbA1c at month 9 if it was still raised.','HbA1c अभी ज़्यादा था तो 9वें महीने में दोबारा करवाएँ।','HbA1c ابھی زیادہ تھا تو 9ویں مہینے میں دوبارہ کروائیں۔'),
  t('Repeat HbA1c at month 9.','9वें महीने में HbA1c दोबारा करवाएँ।','9ویں مہینے میں HbA1c دوبارہ کروائیں۔'));
var y10=m([10,11],t('Live it','इसे जीवन बनाएँ','اسے زندگی بنائیں'),[
  t('Try a new activity or recipe to keep it fresh.','नया खेल या नई रेसिपी आज़माएँ ताकि मन लगा रहे।','دلچسپی برقرار رکھنے کے لیے نئی سرگرمی یا ترکیب آزمائیں۔'),
  t('Help one family member at risk get tested.','ख़तरे वाले एक घरवाले की जाँच करवाएँ।','خطرے والے ایک اہلِ خانہ کا ٹیسٹ کروائیں۔'),
  t('Review sleep, stress and tobacco again.','नींद, तनाव और तंबाकू पर दोबारा नज़र डालें।','نیند، ذہنی دباؤ اور تمباکو کا دوبارہ جائزہ لیں۔')],
  t('Keep sweets for occasions.','मिठाई ख़ास मौक़ों के लिए रखें।','مٹھائی خاص مواقع کے لیے رکھیں۔'),
  t('Book your eye, foot and kidney checks.','आँख, पैर और किडनी की जाँच बुक करें।','آنکھ، پاؤں اور گردوں کا معائنہ بک کروائیں۔'));
var y12=m([12],t('One-year review','एक साल का रिव्यू','ایک سالہ جائزہ'),[
  t('Full tests: HbA1c, cholesterol, kidneys, liver, blood pressure.','पूरी जाँच: HbA1c, कोलेस्ट्रॉल, किडनी, लिवर, ब्लड प्रेशर।','مکمل ٹیسٹ: HbA1c، کولیسٹرول، گردے، جگر، بلڈ پریشر۔'),
  t('Write your plan for year two.','दूसरे साल का प्लान लिखें।','دوسرے سال کا پلان لکھیں۔')],
  t('Keep a yearly HbA1c for life.','हर साल HbA1c ज़िंदगी भर करवाएँ।','ہر سال HbA1c عمر بھر کروائیں۔'),
  t('In remission? Keep HbA1c checks at least yearly.','रिमिशन में हैं? कम से कम साल में एक बार HbA1c जारी रखें।','ریمشن میں ہیں؟ کم از کم سالانہ HbA1c جاری رکھیں۔'));
R.plan={6:[g1,g2,g3,g4,g5,g6],12:[g1,g2,g3,g4,g5,g6,y7,y10,y12]};
})();
/* pictures: key -> [file, caption, credit, fit]. Files starting "images/" are on this site; the rest are on Wikimedia Commons. */
(function(){
var P=window.P2X;function t(en,hi,ur){if(!P.hi[en])P.hi[en]=hi;if(!P.ur[en])P.ur[en]=ur;return en}
var R=window.REV;
R.img={
 pancreas:['Blausen 0428 Gallbladder-Liver-Pancreas Location.png',t('Where the liver and pancreas sit','लिवर और पैंक्रियास कहाँ होते हैं','جگر اور لبلبہ کہاں ہوتے ہیں'),'BruceBlaus, CC BY 3.0','contain'],
 islet:['Suckale08 fig2 islet structure.jpg',t('A pancreatic islet: where insulin is made','पैंक्रियास का आइलेट: जहाँ इंसुलिन बनता है','لبلبے کا آئلٹ: جہاں انسولین بنتی ہے'),'J. Suckale, M. Solimena, CC BY 3.0','contain'],
 control:['Blood glucose control.png',t('How the body controls blood sugar','शरीर खून की शुगर कैसे संभालता है','جسم خون کی شوگر کیسے سنبھالتا ہے'),'C. Muessig, CC BY-SA 3.0','contain'],
 thali:['North Indian Deluxe Veg Thali.jpg',t('A thali: enlarge the vegetables, shrink the rice and roti','थाली: सब्ज़ी बढ़ाएँ, चावल-रोटी घटाएँ','تھالی: سبزی بڑھائیں، چاول روٹی گھٹائیں'),'Sannidhishetty, CC BY-SA 4.0'],
 methi:['Fenugreek Seeds 01.jpg',t('Fenugreek seeds','मेथी दाना','میتھی دانہ'),'சந்திரகலா, CC BY-SA 4.0'],
 jowar:['Zunka Bhakar.jpg',t('Sorghum bhakri with gram-flour curry','ज्वार की भाकरी और ज़ुणका','جوار کی بھاکری اور زُنکا'),'Satyajit Dhawale, CC BY-SA 4.0'],
 curd:['Curd in a traditional Manipuri earthen pot.JPG',t('Plain curd','सादा दही','سادہ دہی'),'Goumisao, CC BY-SA 4.0'],
 muscle:['Blausen 0801 SkeletalMuscle.png',t('Skeletal muscle, the body’s biggest user of sugar','कंकाल की मांसपेशी, शुगर की सबसे बड़ी खपत करने वाली','ڈھانچے کا پٹھا، شوگر کا سب سے بڑا صارف'),'BruceBlaus, CC BY 3.0','contain'],
 walk:['New Forest walk (Unsplash).jpg',t('A daily walk','रोज़ की वॉक','روزانہ چہل قدمی'),'Annie Spratt, CC0'],
 sit:['images/wellness/chair-sit-to-stand.webp',t('Chair sit-to-stand','कुर्सी से उठना-बैठना','کرسی سے اٹھنا بیٹھنا'),'','contain'],
 wall:['images/wellness/wall-push-ups.webp',t('Wall push-ups','दीवार पुश-अप','دیوار پش اپ'),'','contain'],
 row:['images/wellness/seated-towel-rows.webp',t('Seated towel rows','बैठकर तौलिया खिंचाव','بیٹھ کر تولیہ کھنچاؤ'),'','contain'],
 light:['Forest Path Sunset.jpg',t('Evening light and rest','शाम की रोशनी और आराम','شام کی روشنی اور آرام'),'Pixabay, CC0'],
 trail:['Overgrown forest path (Unsplash).jpg',t('Time outdoors','खुली हवा में समय','کھلی فضا میں وقت'),'Kirill Nechmonya, CC0'],
 milk:['Golden Milk.jpg',t('A warm, unsweetened bedtime drink','सोने से पहले गर्म, बिना चीनी का दूध','سونے سے پہلے گرم، بغیر چینی کا دودھ'),'మురళీకృష్ణ ముసునూరి, CC BY-SA 4.0'],
 meter:['Blausen 0301 Diabetes GlucoseMonitoring.png',t('Checking blood sugar with a meter','मीटर से शुगर जाँचना','میٹر سے شوگر جانچنا'),'BruceBlaus, CC BY 3.0','contain'],
 cinnamon:['Cinnamomum verum spices.jpg',t('Cinnamon','दालचीनी','دارچینی'),'Simon A. Eugster, CC BY-SA 3.0'],
 jamun:['Ripe jamun fruits.jpg',t('Jamun','जामुन','جامن'),'Rajesh dangi, CC BY 2.5']
};
/* strings used outside the programme page */
t('Raised sugar that is not yet diabetes. This is the best time to turn it around.','शुगर बढ़ी हुई, पर अभी डायबिटीज़ नहीं। इसे पलटने का यही सबसे अच्छा समय है।','شوگر بڑھی ہوئی، مگر ابھی ذیابیطس نہیں۔ اسے پلٹنے کا یہی بہترین وقت ہے۔');
t('HbA1c 5.7–6.4% or fasting sugar 100–125 mg/dL usually means pre-diabetes. Losing 5–7% of body weight and 150 minutes of activity a week cut the risk of diabetes by more than half in a large trial.','HbA1c 5.7–6.4% या खाली पेट शुगर 100–125 mg/dL का मतलब आम तौर पर प्रीडायबिटीज़ है। एक बड़े ट्रायल में 5–7% वज़न घटाने और हफ़्ते में 150 मिनट एक्टिविटी से डायबिटीज़ का ख़तरा आधे से ज़्यादा घटा।','HbA1c 5.7–6.4% یا نہار منہ شوگر 100–125 mg/dL کا مطلب عموماً پری ڈایابیٹیز ہے۔ ایک بڑے ٹرائل میں 5–7% وزن گھٹانے اور ہفتے میں 150 منٹ سرگرمی سے ذیابیطس کا خطرہ آدھے سے زیادہ کم ہوا۔');
t('Lose 5–7% of body weight if you carry extra weight','ज़्यादा वज़न हो तो 5–7% वज़न घटाएँ','زائد وزن ہو تو 5–7% وزن گھٹائیں');
t('Walk briskly for 150 minutes a week and add strength work','हफ़्ते में 150 मिनट तेज़ चलें और ताक़त की कसरत जोड़ें','ہفتے میں 150 منٹ تیز چلیں اور طاقت کی ورزش شامل کریں');
t('Cut sugary drinks and large portions of rice, roti and sweets','मीठे ड्रिंक और ज़्यादा चावल, रोटी व मिठाई कम करें','میٹھے مشروبات اور زیادہ چاول، روٹی اور مٹھائی کم کریں');
t('Recheck HbA1c every 6–12 months','हर 6–12 महीने HbA1c दोबारा जाँचें','ہر 6–12 مہینے HbA1c دوبارہ جانچیں');
t('Marked thirst, frequent urination, weight loss without trying or blurred vision suggest diabetes: get tested promptly.','बहुत प्यास, बार-बार पेशाब, बिना कोशिश वज़न घटना या धुंधला दिखना डायबिटीज़ का इशारा है: जल्दी जाँच करवाएँ।','شدید پیاس، بار بار پیشاب، بغیر کوشش وزن گھٹنا یا دھندلا نظر آنا ذیابیطس کا اشارہ ہے: فوراً ٹیسٹ کروائیں۔');
t('Taught a whole-food plant diet, water, exercise and sunlight, and cutting out refined sugar.','साबुत पौधों वाला खाना, पानी, कसरत, धूप और रिफ़ाइंड चीनी छोड़ना सिखाती हैं।','ثابت نباتاتی خوراک، پانی، ورزش، دھوپ اور ریفائنڈ چینی ترک کرنا سکھاتی ہیں۔');
t('Lifestyle change has strong trial evidence in pre-diabetes. No herb or juice has been shown to reverse it on its own.','प्रीडायबिटीज़ में लाइफ़स्टाइल बदलाव का मज़बूत सबूत है। कोई जड़ी-बूटी या जूस अकेले इसे रिवर्स करता साबित नहीं हुआ।','پری ڈایابیٹیز میں طرزِ زندگی کی تبدیلی کا مضبوط ثبوت ہے۔ کوئی جڑی بوٹی یا جوس تنہا اسے ریورس کرتا ثابت نہیں ہوا۔');
t('🔁 Open the Diabetes Reversal Programme →','🔁 डायबिटीज़ रिवर्सल प्रोग्राम खोलें →','🔁 ذیابیطس ریورسل پروگرام کھولیں ←');
t('Type 2 diabetes sections','टाइप 2 डायबिटीज़ के हिस्से','ٹائپ 2 ذیابیطس کے حصے');
t('Pre-diabetes sections','प्रीडायबिटीज़ के हिस्से','پری ڈایابیٹیز کے حصے');
t('Methi · Dalchini · Jamun/Amla · Millets','मेथी · दालचीनी · जामुन/आँवला · मिलेट','میتھی · دارچینی · جامن/آملہ · باجرہ');
t('Confirm with HbA1c or fasting sugar and recheck every 6–12 months. Food helps most alongside weight loss and daily activity: see the Diabetes Reversal Programme.','HbA1c या खाली पेट शुगर से पक्का करें और हर 6–12 महीने दोबारा जाँचें। खाना तब सबसे ज़्यादा काम करता है जब वज़न घटे और रोज़ चलें-फिरें: डायबिटीज़ रिवर्सल प्रोग्राम देखें।','HbA1c یا نہار منہ شوگر سے تصدیق کریں اور ہر 6–12 مہینے دوبارہ جانچیں۔ خوراک تب سب سے زیادہ کام کرتی ہے جب وزن گھٹے اور روزانہ حرکت ہو: ذیابیطس ریورسل پروگرام دیکھیں۔');
})();

/* The library now lists thirteen guides: reuse the existing translations with the new count. */
(function(){var P=window.P2X;['hi','ur'].forEach(function(l){Object.keys(P[l]).forEach(function(k){
 var m=k.replace('Twelve common conditions. Six','Thirteen common conditions. Six').replace('The twelve in-depth guides','The thirteen in-depth guides');
 if(m!==k&&!P[l][m])P[l][m]=P[l][k].replace(/बारह|12|بارہ/,function(x){return x==='बारह'?'तेरह':x==='بارہ'?'تیرہ':'13'})})})})();
