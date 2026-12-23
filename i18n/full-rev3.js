/* Diabetes Reversal: adult exercise module, calorie calculator and meal planner. */
(function(){
var P=window.P2X;function t(en,hi,ur){if(!P.hi[en])P.hi[en]=hi;if(!P.ur[en])P.ur[en]=ur;return en}
var R=window.REV;

/* ---------- Module 3: working-age adults, harder training ---------- */
Object.assign(R.img,{
 exrun:['Woman jogging in the park during daytime with trees in the background.jpg',t('Running or jogging','दौड़ना या जॉगिंग','دوڑنا یا جاگنگ'),'Shixart1985, CC BY 2.0'],
 exsquat:['A woman engages in a challenging workout, performing weighted squats with a heavy ball in a modern gym.jpg',t('Weighted squats','वज़न के साथ स्क्वॉट','وزن کے ساتھ اسکواٹ'),'Shixart1985, CC BY 2.0'],
 exlunge:['Fitness enthusiast performing a lunge exercise with a weight plate in a gym environment.jpg',t('Lunges','लंज','لنجز'),'Shixart1985, CC BY 2.0'],
 expush:['Man performs push-ups in a gym during a fitness session in the early evening, demonstrating strength and determination.jpg',t('Push-ups','पुश-अप','پش اپ'),'Shixart1985, CC BY 2.0'],
 exdead:['Fit young man doing deadlift exercise in gym.jpg',t('Deadlift','डेडलिफ़्ट','ڈیڈ لفٹ'),'Nenad Stojkovic, CC BY 2.0'],
 exropes:['Battle rope exercise by a young man at Kanu Sports centre, Owerri, Imo State.jpg',t('Battle ropes: hard intervals','बैटल रोप: तेज़ इंटरवल','بیٹل روپ: سخت وقفہ وار ورزش'),'Dolphyb, CC BY-SA 4.0']
});
var m=R.mods[2];
m.img=['muscle','exrun','exsquat','exlunge','expush','exdead','exropes'];
m.b=[
 [t('Weekly target','हफ़्ते का लक्ष्य','ہفتہ وار ہدف'),[
  t('150–300 minutes of brisk walking, running, cycling or swimming, or half that time at hard effort.','150–300 मिनट तेज़ चाल, दौड़, साइकिल या तैराकी, या कड़ी मेहनत हो तो इससे आधा समय।','150–300 منٹ تیز چہل قدمی، دوڑ، سائیکل یا تیراکی، یا سخت محنت ہو تو اس سے آدھا وقت۔'),
  t('Strength training on 3 separate days: squats, lunges, push-ups, deadlifts and rows.','3 अलग दिन ताक़त की कसरत: स्क्वॉट, लंज, पुश-अप, डेडलिफ़्ट और रो।','3 الگ دن طاقت کی ورزش: اسکواٹ، لنجز، پش اپ، ڈیڈ لفٹ اور رو۔'),
  t('Hard intervals once or twice a week: 1 minute fast, 2 minutes easy, 8 times.','हफ़्ते में 1–2 बार इंटरवल: 1 मिनट तेज़, 2 मिनट हल्का, 8 बार।','ہفتے میں 1–2 بار وقفہ وار ورزش: 1 منٹ تیز، 2 منٹ ہلکا، 8 بار۔'),
  t('Walk 10–15 minutes after your main meals.','मुख्य खानों के बाद 10–15 मिनट टहलें।','بڑے کھانوں کے بعد 10–15 منٹ ٹہلیں۔')]],
 [t('Build up in three steps','तीन क़दम में आगे बढ़ें','تین قدموں میں آگے بڑھیں'),[
  t('Weeks 1–2: brisk walking 30 minutes, and 2 sets of 10 squats, lunges and incline push-ups.','हफ़्ते 1–2: 30 मिनट तेज़ चाल, और स्क्वॉट, लंज व टेक वाले पुश-अप के 10 के 2 सेट।','ہفتہ 1–2: 30 منٹ تیز چہل قدمی، اور اسکواٹ، لنجز اور سہارے والے پش اپ کے 10 کے 2 سیٹ۔'),
  t('Weeks 3–6: 3 sets of 10–12, add dumbbells, and start jogging or cycling intervals.','हफ़्ते 3–6: 10–12 के 3 सेट, डंबल जोड़ें, और जॉगिंग या साइकिल के इंटरवल शुरू करें।','ہفتہ 3–6: 10–12 کے 3 سیٹ، ڈمبل شامل کریں، اور جاگنگ یا سائیکل کے وقفے شروع کریں۔'),
  t('Week 7 onwards: add weight gradually, and learn the deadlift with a trainer.','हफ़्ते 7 से: वज़न धीरे-धीरे बढ़ाएँ, और डेडलिफ़्ट ट्रेनर से सीखें।','ہفتہ 7 سے: وزن آہستہ آہستہ بڑھائیں، اور ڈیڈ لفٹ ٹرینر سے سیکھیں۔')]],
 [t('Check before training hard','कड़ी कसरत से पहले जाँचें','سخت ورزش سے پہلے دیکھ لیں'),[
  t('Heart disease, chest pain, high blood pressure, numb feet or diabetic eye disease: get medical clearance first.','दिल की बीमारी, सीने में दर्द, हाई ब्लड प्रेशर, सुन्न पैर या डायबिटीज़ से आँख की बीमारी: पहले डॉक्टर से इजाज़त लें।','دل کی بیماری، سینے میں درد، ہائی بلڈ پریشر، سن پاؤں یا ذیابیطس سے آنکھ کی بیماری: پہلے ڈاکٹر سے اجازت لیں۔'),
  t('On insulin or a sulfonylurea: check sugar before and after, and carry fast sugar.','इंसुलिन या सल्फोनिलयूरिया पर हों तो कसरत से पहले और बाद शुगर जाँचें, और तेज़ शुगर साथ रखें।','انسولین یا سلفونائل یوریا لیتے ہوں تو ورزش سے پہلے اور بعد شوگر جانچیں، اور تیز شوگر ساتھ رکھیں۔'),
  t('Older, or joint problems? Use the gentle exercises in the Seniors section.','उम्रदराज़ हैं या जोड़ों की तकलीफ़ है? Seniors वाले हिस्से की हल्की कसरत करें।','عمر رسیدہ ہیں یا جوڑوں کی تکلیف ہے؟ Seniors والے حصے کی ہلکی ورزشیں کریں۔')]]];
R.day.walk=t('Run, cycle or brisk walk, 40 minutes','40 मिनट दौड़, साइकिल या तेज़ चाल','40 منٹ دوڑ، سائیکل یا تیز چہل قدمی');
R.day.str=t('Full-body strength training','पूरे शरीर की ताक़त की कसरत','پورے جسم کی طاقت کی ورزش');
R.day.hiit=t('Hard intervals, 25 minutes','तेज़ इंटरवल, 25 मिनट','سخت وقفہ وار ورزش، 25 منٹ');

/* food photos */
Object.assign(R.img,{
 dishchilla:['Gram flour Chilla (Besan ka Cheela).JPG',t('Besan chilla with curd','दही के साथ बेसन चीला','دہی کے ساتھ بیسن چیلا'),'Mdsmds0, CC BY-SA 4.0'],
 dishtikka:['Paneer Tikka.jpg',t('Paneer tikka with mint chutney','पुदीना चटनी के साथ पनीर टिक्का','پودینہ چٹنی کے ساتھ پنیر ٹکہ'),'Charles Haynes, CC BY-SA 2.0'],
 dishtofu:['Stir Fry with Tofu.JPG',t('Tofu and snow pea stir-fry','टोफ़ू और मटर फली स्टर-फ़्राई','ٹوفو اور مٹر پھلی اسٹر فرائی'),'ParentingPatch, CC BY-SA 3.0'],
 dishchia:['Chia Seed Pudding in a cup.jpg',t('Chia pudding','चिया पुडिंग','چیا پڈنگ'),'Gogerr, CC BY-SA 4.0'],
 dishgreek:['Greece Food Horiatiki.JPG',t('Greek salad with feta','फ़ेटा वाला ग्रीक सलाद','فیٹا والا یونانی سلاد'),'Jpatokal, CC BY-SA 4.0'],
 dishyog:['Blueberry Almond Yogurt Bowl.jpg',t('Blueberry almond yoghurt bowl','ब्लूबेरी-बादाम योगर्ट बाउल','بلیو بیری بادام دہی پیالہ'),'Sannidhishetty, CC BY-SA 4.0'],
});
R.meal={photos:{indian:['dishchilla','dishtikka'],asian:['dishtofu','dishchia'],cont:['dishgreek','dishyog']}};

/* ---------- Meal planner: type 2 diabetes remission tracks ---------- */
R.jump.splice(4,0,['rvMeal',t('My meal plan','मेरा खाने का प्लान','میرا کھانے کا پلان')]);
var units={pc:t('pc','नग','عدد'),kat:t('katori','कटोरी','کٹوری'),cup:t('cup','कप','کپ'),bowl:t('bowl','बाउल','پیالہ'),g:t('g','ग्राम','گرام'),tbsp:t('tbsp','बड़ा चम्मच','کھانے کا چمچ'),tsp:t('tsp','छोटा चम्मच','چائے کا چمچ'),glass:t('glass','गिलास','گلاس'),slice:t('slice','स्लाइस','سلائس'),scoop:t('scoop','स्कूप','اسکوپ')};
/* per unit: kcal, net carbs g, protein g, fibre g; role P protein, G starch (Track C), L low-carb side (A, B), B fruit, F fat, V fixed */
var F={};function f(k,en,hi,ur,u,step,kc,nc,pr,fb,role){F[k]={n:t(en,hi,ur),u:u,step:step,v:[kc,nc,pr,fb],role:role}}
f('egg','Eggs','अंडे','انڈے','pc',1,75,.5,6.3,0,'P');
f('paneer','Low-fat paneer','लो-फ़ैट पनीर','کم چکنائی والا پنیر','g',10,2.0,.03,.2,0,'P');
f('tofu','Firm tofu','सख़्त टोफ़ू','سخت ٹوفو','g',10,1.4,.02,.15,.01,'P');
f('tempeh','Tempeh','टेम्पेह','ٹیمپے','g',10,1.9,.04,.19,.05,'P');
f('soya','Soya chunks (dry weight)','सोया चंक्स (सूखा वज़न)','سویا چنکس (خشک وزن)','g',5,3.45,.2,.52,.13,'P');
f('chick','Chicken, cooked','पका चिकन','پکا ہوا چکن','g',10,1.65,0,.31,0,'P');
f('fish','White fish or sea bass, cooked','पकी सफ़ेद मछली या सी बास','پکی سفید مچھلی یا سی باس','g',10,1.3,0,.24,0,'P');
f('salmon','Salmon, cooked','पकी सालमन','پکی سالمن','g',10,2.0,0,.22,0,'P');
f('prawn','Prawns, cooked','पके झींगे','پکے ہوئے جھینگے','g',10,1.0,0,.22,0,'P');
f('mutton','Lean mutton, cooked','बिना चर्बी का पका मटन','بغیر چربی کا پکا مٹن','g',10,2.0,0,.27,0,'P');
f('tuna','Tuna, drained','टूना (पानी निकालकर)','ٹونا (پانی نکال کر)','g',10,1.3,0,.26,0,'P');
f('gyog','Plain Greek yoghurt','सादा ग्रीक योगर्ट','سادہ یونانی دہی','cup',.25,120,6,17,0,'P');
f('hcurd','Hung curd','गाढ़ा दही (हंग कर्ड)','گاڑھا دہی','kat',.25,130,6,13,0,'P');
f('cottage','Cottage cheese or ricotta','कॉटेज चीज़ या रिकोटा','کاٹیج چیز یا ریکوٹا','g',10,.9,.04,.12,0,'P');
f('halloumi','Halloumi','हलूमी चीज़','حلومی پنیر','g',10,3.2,.02,.21,0,'P');
f('feta','Feta','फ़ेटा चीज़','فیٹا پنیر','g',10,2.7,.04,.14,0,'P');
f('whey','Whey or soy protein, unsweetened','व्हे या सोया प्रोटीन (बिना चीनी)','وہے یا سویا پروٹین (بغیر چینی)','scoop',.25,115,2,25,1,'P');
f('side','Side protein drink: unsweetened whey or soy powder in water','साथ में प्रोटीन ड्रिंक: बिना चीनी का व्हे या सोया पाउडर पानी में','ساتھ میں پروٹین ڈرنک: بغیر چینی کا وہے یا سویا پاؤڈر پانی میں','scoop',.5,115,2,25,1,'P');
f('edam','Edamame','एडामामे','ایڈامامے','kat',.25,120,4,11,5,'P');
f('moong','Moong dal chilla','मूंग दाल चीला','مونگ دال چیلا','pc',.5,125,15,8,4,'P');
f('besan','Besan chilla','बेसन चीला','بیسن چیلا','pc',.5,140,16,8,4,'P');
f('dal','Dal','दाल','دال','kat',.25,140,16,9,5,'V');
f('chana','Chana curry','चना करी','چنے کا سالن','kat',.25,160,18,8,7,'V');
f('rajma','Rajma','राजमा','راجما','kat',.25,160,19,9,8,'V');
f('beans','Black or white beans','काली या सफ़ेद बीन्स','کالی یا سفید پھلیاں','kat',.25,140,17,9,8,'V');
f('lentil','Lentils, cooked','पकी मसूर','پکی مسور','kat',.25,140,15,11,7,'V');
f('sambar','Mixed vegetable sambar','मिक्स सब्ज़ी सांभर','مکس سبزی سانبھر','kat',.5,100,10,5,4,'V');
f('milk','Unsweetened soya milk','बिना चीनी का सोया दूध','بغیر چینی کا سویا دودھ','glass',.5,80,2,7,1.5,'V');
f('amilk','Unsweetened almond milk','बिना चीनी का बादाम दूध','بغیر چینی کا بادام دودھ','glass',.5,35,1,1.5,1,'V');
f('curd','Plain curd','सादा दही','سادہ دہی','kat',.5,90,7,5,0,'V');
f('raita','Cucumber-mint raita','खीरा-पुदीना रायता','کھیرا پودینہ رائتہ','kat',.5,70,5,4,1,'V');
f('chutney','Mint-coriander chutney','पुदीना-धनिया चटनी','پودینہ دھنیا چٹنی','tbsp',1,8,1,.3,.5,'V');
f('salad','Green salad','हरा सलाद','ہرا سلاد','bowl',.5,35,4,2,3,'V');
f('sabzi','Non-starchy vegetable sabzi','बिना स्टार्च वाली सब्ज़ी','بغیر نشاستے والی سبزی','kat',.5,70,5,3,4,'V');
f('spinach','Palak or saag','पालक या साग','پالک یا ساگ','kat',.5,80,4,4,4,'V');
f('stir','Stir-fried vegetables','स्टर-फ़्राई सब्ज़ियाँ','ہلکی تلی سبزیاں','bowl',.5,80,7,4,4,'V');
f('bokchoy','Bok choy and greens','बॉक चोय और हरी पत्तियाँ','بوک چوئے اور ہرے پتے','bowl',.5,45,3,3,3,'V');
f('broc','Broccoli and cauliflower','ब्रोकली और फूलगोभी','بروکلی اور پھول گوبھی','bowl',.5,60,5,5,5,'V');
f('asparagus','Asparagus or green beans','ऐस्पैरेगस या हरी फलियाँ','ایسپیراگس یا ہری پھلیاں','bowl',.5,50,5,4,4,'V');
f('zoodle','Zucchini noodles','ज़ुकीनी नूडल्स','زکینی نوڈلز','bowl',.5,45,5,3,3,'V');
f('zucchini','Zucchini and peppers','ज़ुकीनी और शिमला मिर्च','زکینی اور شملہ مرچ','bowl',.5,55,6,3,3,'V');
f('miso','Miso soup with wakame','वाकामे वाला मिसो सूप','واکامے والا میسو سوپ','bowl',.5,50,4,4,1,'V');
f('broth','Clear bone broth','हड्डी का शोरबा','ہڈی کی یخنی','bowl',.5,50,1,9,0,'V');
f('vsoup','Clear vegetable soup','सब्ज़ी का पतला सूप','سبزی کی یخنی','bowl',.5,55,6,3,3,'V');
f('sticks','Cucumber sticks','खीरे के टुकड़े','کھیرے کے ٹکڑے','bowl',.5,30,4,1,2,'V');
f('cauli','Cauliflower rice','फूलगोभी के चावल','پھول گوبھی کے چاول','cup',.5,40,3,3,3,'L');
f('konjac','Konjac (shirataki) noodles','कोन्जैक (शिराताकी) नूडल्स','کونجیک (شیراتاکی) نوڈلز','cup',.5,15,0,0,4,'L');
f('afroti','Almond-flax roti','बादाम-अलसी रोटी','بادام السی روٹی','pc',.5,120,2,5,4,'L');
f('roti','Wholewheat roti','आटे की रोटी','گندم کی روٹی','pc',.5,100,15,3,3,'G');
f('jroti','Jowar or bajra roti','ज्वार या बाजरा रोटी','جوار یا باجرے کی روٹی','pc',.5,110,19,3,4,'G');
f('brice','Cooked brown rice','पके ब्राउन चावल','پکے براؤن چاول','cup',.25,215,42,5,3.5,'G');
f('quinoa','Cooked quinoa','पका क्विनोआ','پکا ہوا کینوا','cup',.25,220,34,8,5,'G');
f('soba','Cooked soba or wholewheat noodles','पके सोबा या आटा नूडल्स','پکے ہوئے سوبا یا آٹے کے نوڈلز','cup',.25,200,36,8,3,'G');
f('rye','Rye or sourdough bread','राई या सावरडो ब्रेड','رائی یا سار ڈو ڈبل روٹی','slice',.5,85,13,3,3,'G');
f('spud','Baked sweet potato','भुना शकरकंद','بھنی ہوئی شکرقندی','pc',.5,120,23,2,4,'G');
f('oats','Steel-cut or rolled oats (dry)','ओट्स (सूखा वज़न)','جئی (خشک وزن)','g',5,3.8,.56,.13,.1,'G');
f('apple','Apple or guava','सेब या अमरूद','سیب یا امرود','pc',.5,80,17,.5,4,'B');
f('berry','Berries','बेरी','بیریز','cup',.25,60,10,1,4,'B');
f('oil','Olive, mustard or sesame oil','ज़ैतून, सरसों या तिल का तेल','زیتون، سرسوں یا تل کا تیل','tsp',.5,40,0,0,0,'F');
f('nuts','Almonds or walnuts','बादाम या अखरोट','بادام یا اخروٹ','g',5,6.2,.08,.18,.1,'F');
f('avo','Avocado','एवोकाडो','ایووکاڈو','pc',.25,240,3,3,10,'F');
f('pesto','Basil pesto','बेसिल पेस्टो','بیزل پیسٹو','tbsp',.5,80,1,2,.5,'F');
f('pine','Pine nuts','चिलगोज़ा','چلغوزے','g',5,6.7,.09,.14,.04,'F');
f('coco','Coconut milk','नारियल का दूध','ناریل کا دودھ','tbsp',1,30,.4,.3,0,'F');
f('satay','Peanut satay sauce, no sugar','बिना चीनी की पीनट साटे सॉस','بغیر چینی کی مونگ پھلی ساتے ساس','tbsp',.5,90,2,4,1,'F');
f('chia','Chia seeds','चिया सीड्स','چیا بیج','g',5,4.9,.08,.17,.34,'V');
f('flax','Ground flaxseed','पिसी अलसी','پسی السی','g',5,5.3,.02,.18,.27,'V');
f('psy','Psyllium husk (isabgol)','इसबगोल','اسپغول','tsp',1,18,0,0,4,'V');
f('cocoa','Unsweetened cocoa','बिना चीनी का कोको','بغیر چینی کا کوکو','tsp',1,8,.5,1,1.5,'V');
f('rchana','Roasted chana','भुना चना','بھنے ہوئے چنے','g',5,3.8,.45,.2,.17,'V');

function D(e,en,hi,ur,items){return [e,t(en,hi,ur),items]}
var B={},L={},N={},S_={};
/* Indian */
B.indian={veg:[
 D('🥞','Moong dal chilla with paneer filling','पनीर भरा मूंग दाल चीला','پنیر بھرا مونگ دال چیلا','moong 1.5, paneer 80, chutney 1, oil 1'),
 D('🫓','Besan chilla with hung curd','गाढ़े दही के साथ बेसन चीला','گاڑھے دہی کے ساتھ بیسن چیلا','besan 1.5, hcurd 1, chutney 1, oil 1'),
 D('🍳','Paneer bhurji with almond-flax roti','बादाम-अलसी रोटी के साथ पनीर भुर्जी','بادام السی روٹی کے ساتھ پنیر بھرجی','paneer 120, sabzi 0.5, oil 1, afroti 1, roti 1'),
 D('🥣','Greek yoghurt bowl with flax and walnuts','अलसी-अखरोट वाला ग्रीक योगर्ट बाउल','السی اخروٹ والا یونانی دہی پیالہ','gyog 1.5, flax 10, nuts 15, berry 0.5')],
non:[
 D('🍳','Masala egg bhurji','मसाला अंडा भुर्जी','مسالہ انڈا بھرجی','egg 3, sabzi 1, oil 1, afroti 1, roti 1'),
 D('🥚','Boiled eggs with cucumber-mint raita','खीरा-पुदीना रायते के साथ उबले अंडे','کھیرا پودینہ رائتے کے ساتھ ابلے انڈے','egg 3, raita 1, salad 1, afroti 0.5, jroti 0.5'),
 D('🍗','Chicken keema besan chilla','चिकन कीमा भरा बेसन चीला','چکن قیمہ بھرا بیسن چیلا','besan 1, chick 80, chutney 1, oil 1'),
 D('🧀','Masala omelette with paneer','पनीर वाला मसाला ऑमलेट','پنیر والا مسالہ آملیٹ','egg 2, paneer 50, salad 1, oil 1, afroti 1, rye 1')]};
L.indian={veg:[
 D('🌿','Palak paneer','पालक पनीर','پالک پنیر','paneer 120, spinach 1.5, salad 1, oil 1, afroti 1, roti 1'),
 D('🍲','Soya chunk curry with vegetables','सब्ज़ियों वाली सोया चंक करी','سبزیوں والا سویا چنک سالن','soya 45, sabzi 1, salad 1, curd 0.5, oil 1, cauli 1, brice 0.5'),
 D('🥘','Tandoori paneer with mixed sambar','मिक्स सांभर के साथ तंदूरी पनीर','مکس سانبھر کے ساتھ تندوری پنیر','paneer 100, sambar 1, salad 1, oil 1, cauli 1, brice 0.5'),
 D('🍢','Tandoori tofu tikka with dal','दाल के साथ तंदूरी टोफ़ू टिक्का','دال کے ساتھ تندوری ٹوفو ٹکہ','tofu 150, dal 0.75, salad 1, oil 1, afroti 0.5, jroti 1')],
non:[
 D('🍗','Tandoori chicken tikka','तंदूरी चिकन टिक्का','تندوری چکن ٹکہ','chick 120, sabzi 1, salad 1, chutney 1, oil 1, afroti 1, roti 1'),
 D('🐟','Grilled fish masala','ग्रिल्ड फ़िश मसाला','گرلڈ مچھلی مسالہ','fish 140, spinach 1, salad 1, oil 1.5, cauli 1, brice 0.5'),
 D('🥬','Palak chicken','पालक चिकन','پالک چکن','chick 110, spinach 1.5, salad 1, oil 1, afroti 1, jroti 1'),
 D('🍛','Egg curry with cauliflower rice','फूलगोभी चावल के साथ अंडा करी','پھول گوبھی چاول کے ساتھ انڈا سالن','egg 3, sabzi 1, salad 1, curd 0.5, oil 1.5, cauli 1.5, brice 0.5')]};
N.indian={veg:[
 D('🔥','Paneer tikka salad plate','पनीर टिक्का सलाद प्लेट','پنیر ٹکہ سلاد پلیٹ','paneer 110, salad 1.5, chutney 1, vsoup 1, oil 1, roti 1'),
 D('🫕','Soya chunk bhurji','सोया चंक भुर्जी','سویا چنک بھرجی','soya 45, sabzi 1, salad 1, oil 1.5, afroti 1, jroti 1'),
 D('🌶️','Chilli tofu with greens','हरी सब्ज़ियों के साथ चिली टोफ़ू','سبزیوں کے ساتھ چلی ٹوفو','tofu 180, stir 1.5, oil 1.5, cauli 1, brice 0.5'),
 D('🥄','Rajma bowl with hung curd','गाढ़े दही वाला राजमा बाउल','گاڑھے دہی والا راجما پیالہ','rajma 0.75, hcurd 1, salad 1, oil 1, cauli 1, brice 0.25')],
non:[
 D('🍲','Chicken bone broth soup with tikka','चिकन टिक्का और हड्डी शोरबा सूप','چکن ٹکہ اور ہڈی کی یخنی','broth 1, chick 100, sabzi 1, salad 1, oil 1, afroti 1, roti 1'),
 D('🍖','Mutton bone broth soup','मटन हड्डी शोरबा सूप','مٹن ہڈی کی یخنی','broth 1, mutton 90, spinach 1, salad 1, oil 1, afroti 1, jroti 1'),
 D('🐠','Tawa fish with palak','पालक के साथ तवा मछली','پالک کے ساتھ توا مچھلی','fish 140, spinach 1.5, vsoup 1, oil 1.5, cauli 1, brice 0.5'),
 D('🍗','Pepper chicken with vegetables','सब्ज़ियों के साथ पेपर चिकन','سبزیوں کے ساتھ کالی مرچ چکن','chick 110, sabzi 1.5, raita 0.5, oil 1.5, afroti 1, roti 1')]};
/* Asian */
B.asian={veg:[
 D('🥥','Chia-coconut pudding with soya protein','सोया प्रोटीन वाली चिया-नारियल पुडिंग','سویا پروٹین والی چیا ناریل پڈنگ','chia 20, milk 1, coco 2, whey 0.75, berry 0.5'),
 D('🍳','Ginger tofu scramble with greens','हरी सब्ज़ियों वाली अदरक टोफ़ू भुर्जी','سبزیوں والی ادرک ٹوفو بھرجی','tofu 200, bokchoy 1, oil 1, cauli 0.5, soba 0.5'),
 D('🫛','Edamame and tofu miso bowl','एडामामे-टोफ़ू मिसो बाउल','ایڈامامے ٹوفو میسو پیالہ','edam 1, tofu 100, miso 1, oil 0.5, konjac 0.5, brice 0.25'),
 D('🥛','Soya yoghurt-style protein bowl','प्रोटीन योगर्ट बाउल','پروٹین دہی پیالہ','gyog 1.5, chia 10, nuts 15, apple 0.5')],
non:[
 D('🥚','Boiled eggs with sesame greens','तिल वाली सब्ज़ियों के साथ उबले अंडे','تل والی سبزیوں کے ساتھ ابلے انڈے','egg 3, bokchoy 1, miso 1, oil 0.5, konjac 0.5, brice 0.25'),
 D('🍳','Spring-onion omelette','हरे प्याज़ वाला ऑमलेट','ہری پیاز والا آملیٹ','egg 3, stir 1, oil 1, cauli 0.5, rye 1'),
 D('🥣','Egg drop soup with chicken','चिकन वाला एग ड्रॉप सूप','چکن والا ایگ ڈراپ سوپ','broth 1, egg 2, chick 50, bokchoy 1, oil 0.5, konjac 0.5, soba 0.25'),
 D('🥥','Chia-coconut pudding with protein','प्रोटीन वाली चिया-नारियल पुडिंग','پروٹین والی چیا ناریل پڈنگ','chia 20, milk 1, coco 2, whey 0.75, berry 0.5')]};
L.asian={veg:[
 D('🥬','Tofu and bok choy stir-fry','टोफ़ू-बॉक चोय स्टर-फ़्राई','ٹوفو بوک چوئے اسٹر فرائی','tofu 200, bokchoy 1.5, edam 0.5, oil 1, cauli 1, brice 0.5'),
 D('🍢','Tempeh satay with salad','सलाद के साथ टेम्पेह साटे','سلاد کے ساتھ ٹیمپے ساتے','tempeh 120, satay 1, salad 1.5, miso 1, konjac 1, soba 0.5'),
 D('🍜','Shirataki noodle soup with tofu','टोफ़ू वाला शिराताकी नूडल सूप','ٹوفو والا شیراتاکی نوڈل سوپ','tofu 150, edam 0.75, miso 1, bokchoy 1, oil 1, konjac 1.5, soba 0.5'),
 D('🍚','Egg-free cauliflower fried rice','बिना अंडे का गोभी फ़्राइड राइस','بغیر انڈے کے گوبھی فرائیڈ رائس','tofu 150, edam 0.5, stir 1.5, oil 1.5, cauli 1.5, brice 0.5')],
non:[
 D('🐟','Ginger-scallion steamed sea bass','अदरक-हरे प्याज़ वाली भाप मछली','ادرک ہری پیاز والی بھاپ مچھلی','fish 140, bokchoy 1.5, miso 1, oil 1.5, cauli 1, brice 0.5'),
 D('🍗','Chicken and broccoli stir-fry','चिकन-ब्रोकली स्टर-फ़्राई','چکن بروکلی اسٹر فرائی','chick 120, broc 1.5, salad 0.5, oil 1.5, cauli 1, brice 0.5'),
 D('🍤','Prawn and zucchini stir-fry','प्रॉन-ज़ुकीनी स्टर-फ़्राई','جھینگا زکینی اسٹر فرائی','prawn 140, zucchini 1.5, miso 1, oil 1.5, konjac 1, soba 0.5'),
 D('🍜','Chicken shirataki noodle soup','चिकन शिराताकी नूडल सूप','چکن شیراتاکی نوڈل سوپ','chick 110, broth 1, bokchoy 1, stir 0.5, oil 1, konjac 1.5, soba 0.5')]};
N.asian={veg:[
 D('🍲','Miso soup with wakame and tofu','वाकामे-टोफ़ू मिसो सूप','واکامے ٹوفو میسو سوپ','tofu 180, miso 1, edam 0.75, bokchoy 1, oil 1, konjac 1, brice 0.5'),
 D('🔥','Chilli-basil tempeh','चिली-बेसिल टेम्पेह','چلی بیزل ٹیمپے','tempeh 130, stir 1.5, oil 1, cauli 1, brice 0.5'),
 D('🫕','Green curry tofu hotpot','ग्रीन करी टोफ़ू हॉटपॉट','گرین کری ٹوفو ہاٹ پاٹ','tofu 200, coco 3, broc 1.5, edam 0.5, cauli 1, brice 0.5'),
 D('🥗','Sesame edamame tofu salad','तिल वाला एडामामे-टोफ़ू सलाद','تل والا ایڈامامے ٹوفو سلاد','edam 1, tofu 130, salad 1.5, miso 1, oil 1, konjac 1, soba 0.5')],
non:[
 D('🍱','Miso-glazed salmon','मिसो वाली सालमन','میسو والی سالمن','salmon 130, bokchoy 1.5, miso 1, cauli 1, brice 0.5'),
 D('🍤','Thai basil prawns and tofu','थाई बेसिल प्रॉन-टोफ़ू','تھائی بیزل جھینگے اور ٹوفو','prawn 100, tofu 80, stir 1.5, oil 1.5, cauli 1, brice 0.5'),
 D('🥢','Lemongrass chicken with greens','लेमनग्रास चिकन और हरी सब्ज़ियाँ','لیمن گراس چکن اور سبزیاں','chick 120, broc 1, bokchoy 1, oil 1.5, konjac 1, soba 0.5'),
 D('🐠','Ginger fish soup','अदरक वाली मछली का सूप','ادرک والا مچھلی سوپ','fish 140, broth 1, bokchoy 1, stir 0.5, oil 1, konjac 1, brice 0.5')]};
/* Continental */
B.cont={veg:[
 D('🥣','Greek yoghurt with chia and walnuts','चिया-अखरोट वाला ग्रीक योगर्ट','چیا اخروٹ والا یونانی دہی','gyog 1.5, chia 10, nuts 15, berry 0.5'),
 D('🧀','Cottage cheese or ricotta bowl','कॉटेज चीज़ / रिकोटा बाउल','کاٹیج چیز / ریکوٹا پیالہ','cottage 200, flax 10, nuts 15, berry 0.5'),
 D('🍳','Tofu and spinach scramble','टोफ़ू-पालक भुर्जी','ٹوفو پالک بھرجی','tofu 200, spinach 1, avo 0.25, oil 1, rye 1'),
 D('🥑','Halloumi and avocado plate','हलूमी-एवोकाडो प्लेट','حلومی ایووکاڈو پلیٹ','halloumi 100, avo 0.25, salad 1, rye 1')],
non:[
 D('🍳','Three-egg spinach and feta omelette','पालक-फ़ेटा वाला 3 अंडे का ऑमलेट','پالک فیٹا والا 3 انڈوں کا آملیٹ','egg 3, feta 30, spinach 1, oil 1, rye 1'),
 D('🫐','Greek yoghurt with berries and flaxseed','बेरी-अलसी वाला ग्रीक योगर्ट','بیریز السی والا یونانی دہی','gyog 1.75, flax 10, nuts 10, berry 0.75'),
 D('🥚','Scrambled eggs with smoked-style fish','मछली के साथ स्क्रैम्बल्ड एग','مچھلی کے ساتھ اسکرمبلڈ انڈے','egg 2, salmon 50, salad 1, oil 0.5, rye 1'),
 D('🥬','Tuna lettuce wraps','टूना लेट्यूस रैप','ٹونا لیٹیوس ریپ','tuna 110, salad 1.5, avo 0.25, oil 1, rye 1')]};
L.cont={veg:[
 D('🥗','Halloumi and avocado salad','हलूमी-एवोकाडो सलाद','حلومی ایووکاڈو سلاد','halloumi 100, avo 0.25, salad 2, lentil 0.5, quinoa 0.5'),
 D('🍝','Zucchini noodles with pesto and tofu','पेस्टो-टोफ़ू वाले ज़ुकीनी नूडल्स','پیسٹو ٹوفو والے زکینی نوڈلز','zoodle 2, tofu 180, pesto 1, pine 10, rye 1'),
 D('🥦','Roasted cauliflower steak with white beans','सफ़ेद बीन्स के साथ भुना गोभी स्टेक','سفید پھلیوں کے ساتھ بھنا گوبھی اسٹیک','broc 2, beans 0.75, feta 60, oil 1.5, quinoa 0.5'),
 D('🍲','Lentil and cottage cheese salad','मसूर-कॉटेज चीज़ सलाद','مسور کاٹیج چیز سلاد','lentil 0.75, cottage 150, salad 1.5, oil 1.5, spud 0.5')],
non:[
 D('🐟','Grilled salmon with asparagus','ऐस्पैरेगस के साथ ग्रिल्ड सालमन','ایسپیراگس کے ساتھ گرلڈ سالمن','salmon 130, asparagus 1.5, salad 1, oil 1, quinoa 0.5'),
 D('🥗','Herb-roasted chicken and avocado salad','हर्ब चिकन-एवोकाडो सलाद','ہرب چکن ایووکاڈو سلاد','chick 110, avo 0.25, salad 2, oil 1, quinoa 0.5'),
 D('🥬','Tuna and olive oil lettuce wraps','ज़ैतून तेल वाले टूना लेट्यूस रैप','زیتون تیل والے ٹونا لیٹیوس ریپ','tuna 130, salad 2, broc 1, oil 2, rye 1'),
 D('🍋','Lemon fish with roast broccoli','भुनी ब्रोकली के साथ नींबू मछली','بھنی بروکلی کے ساتھ لیموں مچھلی','fish 140, broc 1.5, salad 1, oil 1.5, spud 0.5')]};
N.cont={veg:[
 D('🫑','Roast broccoli steak with halloumi','हलूमी के साथ भुना ब्रोकली स्टेक','حلومی کے ساتھ بھنا بروکلی اسٹیک','broc 2, halloumi 100, salad 1, oil 1, spud 0.5'),
 D('🍄','Herb tofu with roast vegetables','भुनी सब्ज़ियों के साथ हर्ब टोफ़ू','بھنی سبزیوں کے ساتھ ہرب ٹوفو','tofu 220, zucchini 1.5, pesto 1, quinoa 0.5'),
 D('🥘','Spinach and ricotta bake','पालक-रिकोटा बेक','پالک ریکوٹا بیک','cottage 180, spinach 1.5, feta 30, salad 1, oil 1, rye 1'),
 D('🍅','Tuscan lentil bowl with feta','फ़ेटा वाला टस्कन दाल बाउल','فیٹا والا ٹسکن دال پیالہ','lentil 0.75, feta 60, zoodle 1, vsoup 1, oil 1.5, rye 1')],
non:[
 D('🍗','Rosemary chicken with roast vegetables','भुनी सब्ज़ियों के साथ रोज़मेरी चिकन','بھنی سبزیوں کے ساتھ روزمیری چکن','chick 120, broc 1.5, salad 1, oil 1.5, spud 0.5'),
 D('🥩','Pepper mutton steak with greens','हरी सब्ज़ियों के साथ पेपर मटन स्टेक','سبزیوں کے ساتھ پیپر مٹن اسٹیک','mutton 110, asparagus 1.5, salad 1, oil 1.5, spud 0.5'),
 D('🐠','Pesto fish with zucchini noodles','ज़ुकीनी नूडल्स के साथ पेस्टो मछली','زکینی نوڈلز کے ساتھ پیسٹو مچھلی','fish 140, zoodle 1.5, pesto 1, salad 0.5, quinoa 0.5'),
 D('🍤','Garlic prawns with avocado salad','एवोकाडो सलाद के साथ लहसुन झींगे','ایووکاڈو سلاد کے ساتھ لہسن جھینگے','prawn 140, avo 0.25, salad 2, oil 1, quinoa 0.5')]};
/* snacks and puddings (vegetarian, used for both) */
S_.indian=[D('🍮','Saffron shrikhand with pistachio','पिस्ता वाला केसर श्रीखंड','پستہ والا زعفرانی شری کھنڈ','hcurd 0.5, nuts 10'),D('🌶️','Roasted chana with cucumber','खीरे के साथ भुना चना','کھیرے کے ساتھ بھنے چنے','rchana 25, sticks 1'),D('🍫','Chocolate chia pudding','चॉकलेट चिया पुडिंग','چاکلیٹ چیا پڈنگ','chia 15, amilk 0.5, cocoa 1')];
S_.asian=[D('🥥','Coconut chia pudding cup','नारियल चिया पुडिंग','ناریل چیا پڈنگ','chia 15, amilk 0.5, coco 1'),D('🫛','Steamed edamame with chilli salt','चिली-सॉल्ट एडामामे','مرچ نمک ایڈامامے','edam 0.75'),D('🥜','Cucumber with peanut dip','पीनट डिप के साथ खीरा','مونگ پھلی ڈِپ کے ساتھ کھیرا','sticks 1, satay 1')];
S_.cont=[D('🍫','Chocolate yoghurt mousse','चॉकलेट योगर्ट मूस','چاکلیٹ دہی موس','gyog 0.5, cocoa 2, nuts 10'),D('🍓','Berry chia pudding','बेरी चिया पुडिंग','بیریز چیا پڈنگ','chia 15, amilk 0.5, berry 0.25'),D('🥒','Cucumber with walnuts and feta','अखरोट-फ़ेटा वाला खीरा','اخروٹ فیٹا والا کھیرا','sticks 1, nuts 10, feta 20')];
/* Track B: shakes and high-protein soups */
var SHAKE=[D('🥤','Chocolate protein shake','चॉकलेट प्रोटीन शेक','چاکلیٹ پروٹین شیک','whey 1.25, amilk 1, cocoa 1, chia 10, psy 1'),D('🍓','Berry protein smoothie','बेरी प्रोटीन स्मूदी','بیریز پروٹین اسموتھی','whey 1.25, amilk 1, berry 0.25, flax 10, psy 1'),D('🌰','Almond-cardamom protein shake','बादाम-इलायची प्रोटीन शेक','بادام الائچی پروٹین شیک','whey 1.25, amilk 1, nuts 10, chia 10, psy 1')];
var SOUP={indian:{veg:[D('🍲','Sambar soup with tofu','टोफ़ू वाला सांभर सूप','ٹوفو والا سانبھر سوپ','sambar 1, tofu 150, sabzi 0.5'),D('🥣','Palak-paneer soup','पालक-पनीर सूप','پالک پنیر سوپ','spinach 1.5, paneer 70, vsoup 1, whey 0.25'),D('🍜','Soya keema soup','सोया कीमा सूप','سویا قیمہ سوپ','soya 40, vsoup 1, spinach 1')],non:[D('🍗','Chicken shorba','चिकन शोरबा','چکن شوربہ','broth 1, chick 100, sabzi 1'),D('🍖','Mutton yakhni soup','मटन यख़नी सूप','مٹن یخنی سوپ','broth 1, mutton 90, spinach 1'),D('🐟','Fish rasam soup','फ़िश रसम सूप','مچھلی رسم سوپ','vsoup 1, fish 120, spinach 1')]},
asian:{veg:[D('🍲','Miso tofu soup','मिसो टोफ़ू सूप','میسو ٹوفو سوپ','miso 1, tofu 160, bokchoy 1, konjac 1'),D('🫛','Edamame-greens soup','एडामामे-साग सूप','ایڈامامے ساگ سوپ','vsoup 1, edam 1, tofu 80, bokchoy 1'),D('🍜','Konjac noodle tofu broth','कोन्जैक नूडल टोफ़ू सूप','کونجیک نوڈل ٹوفو سوپ','vsoup 1, tofu 150, stir 0.5, konjac 1.5')],non:[D('🥚','Chicken egg drop soup','चिकन एग ड्रॉप सूप','چکن ایگ ڈراپ سوپ','broth 1, egg 1, chick 80, bokchoy 1'),D('🍤','Prawn miso soup','प्रॉन मिसो सूप','جھینگا میسو سوپ','miso 1, prawn 110, bokchoy 1, konjac 1'),D('🐠','Ginger fish broth','अदरक वाली मछली यख़नी','ادرک والی مچھلی یخنی','broth 1, fish 110, stir 1')]},
cont:{veg:[D('🍅','Lentil soup with yoghurt','योगर्ट वाला मसूर सूप','دہی والا مسور سوپ','lentil 0.75, gyog 0.5, spinach 1, whey 0.25'),D('🥦','Broccoli-cottage cheese soup','ब्रोकली-कॉटेज चीज़ सूप','بروکلی کاٹیج چیز سوپ','broc 1.5, cottage 150, vsoup 1, whey 0.25'),D('🥬','Spinach-tofu soup','पालक-टोफ़ू सूप','پالک ٹوفو سوپ','spinach 1.5, tofu 180, vsoup 1')],non:[D('🍗','Chicken vegetable soup','चिकन सब्ज़ी सूप','چکن سبزی سوپ','broth 1, chick 100, broc 1'),D('🐟','Mediterranean fish soup','मेडिटेरेनियन फ़िश सूप','بحیرۂ روم مچھلی سوپ','broth 1, fish 120, zucchini 1'),D('🍤','Seafood and greens soup','झींगा-साग सूप','جھینگا ساگ سوپ','broth 1, prawn 120, spinach 1')]}};

R.meal=Object.assign(R.meal||{},{units:units,F:F,b:B,l:L,d:N,snack:S_,shake:SHAKE,soup:SOUP,
 h:t('My meal plan and calories','मेरा खाने का प्लान और कैलोरी','میرا کھانے کا پلان اور کیلوریز'),
 sub:t('A type 2 diabetes remission planner based on published diet programmes. Choose your track, food and details.','प्रकाशित डाइट कार्यक्रमों पर आधारित टाइप 2 डायबिटीज़ रिमिशन प्लानर। अपना ट्रैक, खाना और जानकारी चुनें।','شائع شدہ غذائی پروگراموں پر مبنی ٹائپ 2 ذیابیطس ریمشن پلانر۔ اپنا ٹریک، کھانا اور معلومات چنیں۔'),
 stop:t('Do not use this calculator if you are under 18, pregnant or breastfeeding, have or had an eating disorder, or have kidney disease. On insulin or a sulfonylurea, see your doctor before eating less.','अगर आप 18 से कम हैं, गर्भवती हैं या दूध पिला रही हैं, खाने से जुड़ी बीमारी (ईटिंग डिसऑर्डर) है या रही है, या किडनी की बीमारी है तो यह कैलकुलेटर इस्तेमाल न करें। इंसुलिन या सल्फोनिलयूरिया पर हों तो खाना घटाने से पहले डॉक्टर से मिलें।','اگر آپ 18 سال سے کم ہیں، حاملہ ہیں یا دودھ پلا رہی ہیں، کھانے سے متعلق بیماری (ایٹنگ ڈس آرڈر) ہے یا رہی ہے، یا گردے کی بیماری ہے تو یہ کیلکولیٹر استعمال نہ کریں۔ انسولین یا سلفونائل یوریا لیتے ہوں تو کھانا کم کرنے سے پہلے ڈاکٹر سے ملیں۔'),
 trackQ:t('1. Choose your reversal track','1. अपना रिवर्सल ट्रैक चुनें','1. اپنا ریورسل ٹریک چنیں'),
 tracks:[['a',t('Track A: Low-Carb Metabolic Reset','ट्रैक A: लो-कार्ब मेटाबॉलिक रीसेट','ٹریک A: لو کارب میٹابولک ری سیٹ'),t('Recommended','सुझाया गया','تجویز کردہ'),t('Modelled on Virta and the Low Carb Program. Under 65 g net carbs, high protein, healthy fats, 400–500 kcal deficit.','Virta और Low Carb Program पर आधारित। 65 ग्राम से कम नेट कार्ब, ज़्यादा प्रोटीन, अच्छी चर्बी, 400–500 kcal की कमी।','Virta اور Low Carb Program پر مبنی۔ 65 گرام سے کم نیٹ کارب، زیادہ پروٹین، صحت مند چکنائی، 400–500 kcal کی کمی۔')],
  ['b',t('Track B: 8-Week Rapid Reset','ट्रैक B: 8 हफ़्ते का रैपिड रीसेट','ٹریک B: 8 ہفتوں کا ریپڈ ری سیٹ'),t('Doctor supervised','डॉक्टर की निगरानी में','ڈاکٹر کی نگرانی میں'),t('Modelled on Newcastle DiRECT and ReTUNE. 900–1,050 kcal a day from protein shakes, soups and whole food.','Newcastle DiRECT और ReTUNE पर आधारित। प्रोटीन शेक, सूप और साधारण खाने से रोज़ 900–1,050 kcal।','Newcastle DiRECT اور ReTUNE پر مبنی۔ پروٹین شیک، سوپ اور عام خوراک سے روزانہ 900–1,050 kcal۔')],
  ['c',t('Track C: Gentle Mediterranean, High Fibre','ट्रैक C: हल्का मेडिटेरेनियन, ज़्यादा फ़ाइबर','ٹریک C: ہلکا بحیرۂ روم انداز، زیادہ فائبر'),t('Gentlest','सबसे आसान','سب سے آسان'),t('Modelled on Second Nature. 500 kcal deficit, 90–110 g low-GI carbs and at least 35 g fibre.','Second Nature पर आधारित। 500 kcal की कमी, 90–110 ग्राम लो-GI कार्ब और कम से कम 35 ग्राम फ़ाइबर।','Second Nature پر مبنی۔ 500 kcal کی کمی، 90–110 گرام لو-GI کارب اور کم از کم 35 گرام فائبر۔')]],
 q1:t('2. Which food do you prefer?','2. आपको कौन-सा खाना पसंद है?','2. آپ کو کون سا کھانا پسند ہے؟'),
 cui:[['indian','🍛',t('Indian','भारतीय','انڈین')],['asian','🥢',t('Asian','एशियाई','ایشیائی')],['cont','🥗',t('Continental','कॉन्टिनेंटल','کانٹینینٹل')]],
 q2:t('3. Vegetarian or non-vegetarian?','3. शाकाहारी या मांसाहारी?','3. سبزی خور یا گوشت خور؟'),
 diet:[['veg','🥦',t('Vegetarian (no eggs)','शाकाहारी (बिना अंडे)','سبزی خور (انڈے کے بغیر)')],['non','🍗',t('Non-vegetarian','मांसाहारी','گوشت خور')]],
 q3:t('4. About you','4. आपके बारे में','4. آپ کے بارے میں'),
 q4:t('5. Which sugar-lowering medicines do you take?','5. शुगर घटाने की कौन-सी दवा लेते हैं?','5. شوگر کم کرنے کی کون سی دوا لیتے ہیں؟'),
 meds:[['none',t('None / lifestyle only','कोई नहीं / सिर्फ़ जीवनशैली','کوئی نہیں / صرف طرزِ زندگی')],['met',t('Metformin / SGLT2i / GLP-1 only','सिर्फ़ मेटफ़ॉर्मिन / SGLT2i / GLP-1','صرف میٹفارمن / SGLT2i / GLP-1')],['ins',t('Insulin or sulfonylureas (e.g. gliclazide, glimepiride)','इंसुलिन या सल्फोनिलयूरिया (जैसे ग्लिक्लाज़ाइड, ग्लिमेपिराइड)','انسولین یا سلفونائل یوریا (مثلاً گلیکلازائیڈ، گلیمیپرائیڈ)')]],
 alarm:t('Track A and Track B rapidly lower blood glucose and require doctor-supervised medication dose reduction on Day 1 to prevent severe hypoglycemia.','ट्रैक A और ट्रैक B खून की शुगर तेज़ी से घटाते हैं। गंभीर लो शुगर से बचने के लिए पहले दिन से ही डॉक्टर की निगरानी में दवा की डोज़ घटानी पड़ती है।','ٹریک A اور ٹریک B خون کی شوگر تیزی سے گھٹاتے ہیں۔ شدید لو شوگر سے بچنے کے لیے پہلے دن سے ہی ڈاکٹر کی نگرانی میں دوا کی خوراک کم کرنی پڑتی ہے۔'),
 sglt:t('SGLT2 inhibitors (such as dapagliflozin or empagliflozin) with a low-carb or very-low-calorie diet can cause ketoacidosis, even when sugar looks normal. Do not start Track A or B until your doctor has reviewed this medicine.','SGLT2 दवाएँ (जैसे डापाग्लिफ़्लोज़िन या एम्पाग्लिफ़्लोज़िन) लो-कार्ब या बहुत कम कैलोरी वाली डाइट के साथ कीटोएसिडोसिस कर सकती हैं, चाहे शुगर नॉर्मल दिखे। डॉक्टर के इस दवा को देखे बिना ट्रैक A या B शुरू न करें।','SGLT2 دوائیں (جیسے ڈاپاگلیفلوزن یا ایمپاگلیفلوزن) لو کارب یا بہت کم کیلوری والی غذا کے ساتھ کیٹوایسیڈوسس کر سکتی ہیں، چاہے شوگر نارمل لگے۔ ڈاکٹر کے اس دوا کا جائزہ لیے بغیر ٹریک A یا B شروع نہ کریں۔'),
 confirm:t('My doctor has agreed to an 800–1,050 kcal rapid reset for me and has a plan for my diabetes and blood pressure medicines. I do not have gallstones or gout, or my doctor knows that I do.','मेरे डॉक्टर ने मेरे लिए 800–1,050 kcal के रैपिड रीसेट की इजाज़त दी है और मेरी डायबिटीज़ व ब्लड प्रेशर की दवाओं का प्लान बनाया है। मुझे पित्त की पथरी या गाउट नहीं है, या डॉक्टर को इसकी जानकारी है।','میرے ڈاکٹر نے میرے لیے 800–1,050 kcal کے ریپڈ ری سیٹ کی اجازت دی ہے اور میری ذیابیطس اور بلڈ پریشر کی دواؤں کا پلان بنایا ہے۔ مجھے پتے کی پتھری یا گاؤٹ نہیں ہے، یا ڈاکٹر کو اس کا علم ہے۔'),
 phase:t('Weeks 1–8 use this plan. Then add normal meals back step by step over 4–6 weeks, and keep the weight off. Blood pressure medicines may also need reducing.','हफ़्ते 1–8 में यही प्लान चलाएँ। फिर 4–6 हफ़्तों में धीरे-धीरे सामान्य खाना लौटाएँ और वज़न घटा रहने दें। ब्लड प्रेशर की दवा भी घटानी पड़ सकती है।','ہفتہ 1–8 میں یہی پلان چلائیں۔ پھر 4–6 ہفتوں میں آہستہ آہستہ عام کھانا واپس لائیں اور وزن کم رکھیں۔ بلڈ پریشر کی دوا بھی کم کرنی پڑ سکتی ہے۔'),
 sex:[['f',t('Woman','महिला','خاتون')],['m',t('Man','पुरुष','مرد')]],
 age:t('Age (years)','उम्र (साल)','عمر (سال)'),wt:t('Weight (kg)','वज़न (किलो)','وزن (کلو)'),ht:t('Height (cm)','लंबाई (सेमी)','قد (سینٹی میٹر)'),
 actL:t('How active are you?','आप कितने सक्रिय हैं?','آپ کتنے متحرک ہیں؟'),
 act:[[1.2,t('Mostly sitting','ज़्यादातर बैठे रहना','زیادہ تر بیٹھے رہنا')],[1.375,t('Light exercise 1–3 days a week','हफ़्ते में 1–3 दिन हल्की कसरत','ہفتے میں 1–3 دن ہلکی ورزش')],[1.55,t('Exercise 3–5 days a week','हफ़्ते में 3–5 दिन कसरत','ہفتے میں 3–5 دن ورزش')],[1.725,t('Hard exercise 6–7 days a week','हफ़्ते में 6–7 दिन कड़ी कसरत','ہفتے میں 6–7 دن سخت ورزش')]],
 still:t('To see your plan, please add:','प्लान देखने के लिए यह भरें:','پلان دیکھنے کے لیے یہ بھریں:'),
 needTrack:t('Reversal track','रिवर्सल ट्रैक','ریورسل ٹریک'),needCui:t('Food style','खाने का प्रकार','کھانے کی قسم'),needDiet:t('Vegetarian or non-vegetarian','शाकाहारी या मांसाहारी','سبزی خور یا گوشت خور'),needSex:t('Woman or man','महिला या पुरुष','خاتون یا مرد'),needMeds:t('Your medicines','आपकी दवाएँ','آپ کی دوائیں'),needOk:t('The doctor confirmation tick box','डॉक्टर वाली पुष्टि का टिक','ڈاکٹر والی تصدیق کا ٹک'),
 young:t('This calculator is for adults. Please ask a doctor or dietitian for a plan.','यह कैलकुलेटर बड़ों के लिए है। प्लान के लिए डॉक्टर या डायटीशियन से पूछें।','یہ کیلکولیٹر بالغوں کے لیے ہے۔ پلان کے لیے ڈاکٹر یا ماہرِ غذا سے پوچھیں۔'),
 thin:t('Your weight is already low for your height, so a diet plan is not advised. Please see your doctor.','लंबाई के हिसाब से आपका वज़न पहले ही कम है, इसलिए डाइट प्लान की सलाह नहीं है। डॉक्टर से मिलें।','قد کے حساب سے آپ کا وزن پہلے ہی کم ہے، اس لیے ڈائٹ پلان کا مشورہ نہیں۔ ڈاکٹر سے ملیں۔'),
 ageB:t('The 8-week rapid reset is offered here only for ages 20 to 65. Please choose Track A or C, and see your doctor.','8 हफ़्ते का रैपिड रीसेट यहाँ सिर्फ़ 20 से 65 साल की उम्र के लिए है। ट्रैक A या C चुनें और डॉक्टर से मिलें।','8 ہفتے کا ریپڈ ری سیٹ یہاں صرف 20 سے 65 سال کی عمر کے لیے ہے۔ ٹریک A یا C چنیں اور ڈاکٹر سے ملیں۔'),thinB:t('Track B is not suitable at your weight for height. Please choose Track C and see your doctor.','आपकी लंबाई के हिसाब से वज़न पर ट्रैक B ठीक नहीं है। ट्रैक C चुनें और डॉक्टर से मिलें।','آپ کے قد کے حساب سے وزن پر ٹریک B مناسب نہیں۔ ٹریک C چنیں اور ڈاکٹر سے ملیں۔'),
 rec:t('Your daily calorie target (kcal)','आपका रोज़ का कैलोरी लक्ष्य (kcal)','آپ کا روزانہ کیلوری ہدف (kcal)'),
 use:t('You use about (kcal a day)','आप रोज़ लगभग इतनी ख़र्च करते हैं (kcal)','آپ روزانہ تقریباً اتنی خرچ کرتے ہیں (kcal)'),
 pills:[t('Total Calories (kcal)','कुल कैलोरी (kcal)','کل کیلوریز (kcal)'),t('Net Carbs (g)','नेट कार्ब (ग्राम)','نیٹ کارب (گرام)'),t('Protein (g)','प्रोटीन (ग्राम)','پروٹین (گرام)'),t('Fiber (g)','फ़ाइबर (ग्राम)','فائبر (گرام)')],
 netL:t('g net carbs','ग्राम नेट कार्ब','گرام نیٹ کارب'),proL:t('g protein','ग्राम प्रोटीन','گرام پروٹین'),kcal:t('kcal','kcal','kcal'),
 meals:[t('Breakfast','नाश्ता','ناشتہ'),t('Lunch','दोपहर का खाना','دوپہر کا کھانا'),t('Snack','हल्का नाश्ता या मीठा','ہلکا ناشتہ یا میٹھا'),t('Dinner','रात का खाना','رات کا کھانا')],
 order:t('Order: 1. Salad/Fiber → 2. Protein/Fats → 3. Carbs last (cuts glucose spike by ~30%)','क्रम: 1. सलाद/फ़ाइबर → 2. प्रोटीन/चर्बी → 3. कार्ब सबसे आख़िर में (शुगर का उछाल लगभग 30% घटता है)','ترتیب: 1. سلاد/فائبر → 2. پروٹین/چکنائی → 3. کارب سب سے آخر میں (شوگر کا اچھال تقریباً 30% گھٹتا ہے)'),
 move:t('Remission tip: Take a 10–15 minute brisk walk within 30 minutes of finishing this meal.','रिमिशन टिप: खाना ख़त्म करने के 30 मिनट के अंदर 10–15 मिनट तेज़ चलें।','ریمشن ٹپ: کھانا ختم کرنے کے 30 منٹ کے اندر 10–15 منٹ تیز چلیں۔'),
 swap:t('Swap meal','खाना बदलें','کھانا بدلیں'),
 note:t('Values are estimates. Net carbs means carbohydrate without fibre. A katori is about 150 ml and a cup about 240 ml. Weigh protein foods after cooking. Water, plain tea, spices, herbs and lemon are free. Take isabgol with a full glass of water, apart from your medicines, and not at all if swallowing is difficult or the bowel is narrowed.','ये मान अंदाज़न हैं। नेट कार्ब यानी फ़ाइबर घटाकर बचा कार्ब। एक कटोरी लगभग 150 ml और एक कप लगभग 240 ml। प्रोटीन वाली चीज़ें पकने के बाद तौलें। पानी, सादी चाय, मसाले, हरी पत्तियाँ और नींबू की गिनती नहीं। इसबगोल पूरे गिलास पानी के साथ, दवाओं से अलग लें, और निगलने में दिक़्क़त या आँत में रुकावट हो तो बिल्कुल न लें।','یہ اعداد اندازاً ہیں۔ نیٹ کارب یعنی فائبر نکال کر باقی کارب۔ ایک کٹوری تقریباً 150 ml اور ایک کپ تقریباً 240 ml۔ پروٹین والی چیزیں پکنے کے بعد تولیں۔ پانی، سادہ چائے، مسالے، جڑی بوٹیاں اور لیموں شمار نہیں۔ اسپغول پورے گلاس پانی کے ساتھ، دواؤں سے الگ لیں، اور نگلنے میں دشواری یا آنت میں رکاوٹ ہو تو بالکل نہ لیں۔')
});
})();
