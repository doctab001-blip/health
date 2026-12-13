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

/* ---------- Meal planner ---------- */
R.jump.splice(4,0,['rvMeal',t('My meal plan','मेरा खाने का प्लान','میرا کھانے کا پلان')]);
var units={pc:[t('pc','नग','عدد'),.5],egg:[t('pc','नग','عدد'),1],kat:[t('katori','कटोरी','کٹوری'),.5],cup:[t('cup','कप','کپ'),.25],bowl:[t('bowl','बाउल','پیالہ'),.5],g:[t('g','ग्राम','گرام'),10],tbsp:[t('tbsp','बड़ा चम्मच','کھانے کا چمچ'),.5],tsp:[t('tsp','छोटा चम्मच','چائے کا چمچ'),.5],glass:[t('glass','गिलास','گلاس'),.5],slice:[t('slice','स्लाइस','سلائس'),1]};
/* key: [name, unit, kcal per unit, 1 = portion changes with the calorie target] */
var F={};function f(k,en,hi,ur,u,c,s){F[k]=[t(en,hi,ur),u,c,s||0]}
f('roti','Wholewheat roti','आटे की रोटी','گندم کی روٹی','pc',100,1);
f('jroti','Jowar or bajra roti','ज्वार या बाजरा रोटी','جوار یا باجرے کی روٹی','pc',110,1);
f('rice','Cooked rice','पके चावल','پکے چاول','cup',200,1);
f('brice','Cooked brown rice','पके ब्राउन चावल','پکے براؤن چاول','cup',215,1);
f('quinoa','Cooked quinoa','पका क्विनोआ','پکا ہوا کینوا','cup',220,1);
f('noodle','Cooked wholewheat or soba noodles','पके आटा या सोबा नूडल्स','پکے ہوئے آٹے یا سوبا نوڈلز','cup',200,1);
f('pasta','Cooked wholewheat pasta','पका आटा पास्ता','پکا ہوا آٹے کا پاستا','cup',180,1);
f('potato','Boiled potato','उबला आलू','ابلا ہوا آلو','pc',130,1);
f('spud','Baked sweet potato','भुना शकरकंद','بھنی ہوئی شکرقندی','pc',120,1);
f('bread','Wholegrain bread','साबुत अनाज की ब्रेड','ثابت اناج کی ڈبل روٹی','slice',90,1);
f('oats','Oats (dry weight)','ओट्स (सूखा वज़न)','جئی (خشک وزن)','g',3.8,1);
f('daliya','Vegetable daliya','सब्ज़ी वाला दलिया','سبزی والا دلیہ','kat',150,1);
f('poha','Vegetable poha','सब्ज़ी वाला पोहा','سبزی والا پوہا','kat',180,1);
f('idli','Idli','इडली','اڈلی','pc',60,1);
f('besan','Besan chilla','बेसन चीला','بیسن چیلا','pc',130,1);
f('moong','Moong dal chilla','मूंग दाल चीला','مونگ دال چیلا','pc',120,1);
f('khich','Moong dal khichdi with vegetables','सब्ज़ी वाली मूंग दाल खिचड़ी','سبزی والی مونگ دال کھچڑی','kat',180,1);
f('dal','Dal','दाल','دال','kat',150,1);
f('rajma','Rajma','राजमा','راجما','kat',170,1);
f('chana','Chana curry','चना करी','چنے کا سالن','kat',180,1);
f('sambar','Sambar','सांभर','سانبھر','kat',100);
f('kadhi','Kadhi','कढ़ी','کڑھی','kat',130);
f('sprout','Sprout salad','अंकुरित सलाद','انکرت سلاد','kat',100,1);
f('lsoup','Lentil soup','दाल का सूप','دال کا سوپ','bowl',180,1);
f('beans','Beans (white, black or kidney)','बीन्स (सफ़ेद, काली या राजमा)','پھلیاں (سفید، کالی یا راجما)','kat',150,1);
f('edam','Edamame or soya beans','एडामामे या सोयाबीन','ایڈامامے یا سویابین','kat',120,1);
f('paneer','Paneer','पनीर','پنیر','g',2.9,1);
f('tofu','Tofu','टोफ़ू','ٹوفو','g',1.4,1);
f('chick','Chicken, cooked','पका चिकन','پکا ہوا چکن','g',1.65,1);
f('fish','Fish, cooked','पकी मछली','پکی ہوئی مچھلی','g',1.4,1);
f('prawn','Prawns, cooked','पके झींगे','پکے ہوئے جھینگے','g',1.0,1);
f('meat','Lean meat, cooked','बिना चर्बी का पका गोश्त','بغیر چربی کا پکا گوشت','g',2.0,1);
f('egg','Eggs','अंडे','انڈے','egg',75,1);
f('curd','Plain curd','सादा दही','سادہ دہی','kat',90,1);
f('gyog','Plain Greek yoghurt','सादा ग्रीक योगर्ट','سادہ یونانی دہی','cup',130,1);
f('milk','Unsweetened soya or cow milk','बिना चीनी का सोया या गाय का दूध','بغیر چینی کا سویا یا گائے کا دودھ','glass',120,1);
f('chaas','Plain chaas','सादी छाछ','سادہ لسی','glass',50);
f('sabzi','Vegetable sabzi','सब्ज़ी','سبزی','kat',90);
f('saag','Palak, methi or sarson saag','पालक, मेथी या सरसों का साग','پالک، میتھی یا سرسوں کا ساگ','kat',100);
f('salad','Salad','सलाद','سلاد','bowl',40);
f('vsoup','Vegetable soup','सब्ज़ी का सूप','سبزی کا سوپ','bowl',70);
f('msoup','Miso or clear soup','मिसो या पतला सूप','میسو یا پتلا سوپ','bowl',60);
f('stir','Stir-fried vegetables','स्टर-फ़्राई सब्ज़ियाँ','تلی ہلکی سبزیاں','bowl',100);
f('roast','Roasted or steamed vegetables','भुनी या भाप वाली सब्ज़ियाँ','بھنی یا بھاپ والی سبزیاں','bowl',110);
f('sticks','Cucumber and carrot sticks','खीरा और गाजर के टुकड़े','کھیرے اور گاجر کے ٹکڑے','bowl',40);
f('oil','Cooking oil or olive oil','खाने का तेल या ज़ैतून का तेल','کھانا پکانے کا تیل یا زیتون کا تیل','tsp',40);
f('fruit','Whole fruit (apple, guava or orange)','साबुत फल (सेब, अमरूद या संतरा)','ثابت پھل (سیب، امرود یا مالٹا)','pc',70);
f('berry','Berries or chopped fruit','बेरी या कटा फल','بیریز یا کٹا ہوا پھل','cup',70);
f('nuts','Almonds or walnuts','बादाम या अखरोट','بادام یا اخروٹ','g',6,1);
f('pnut','Roasted peanuts','भुनी मूंगफली','بھنی ہوئی مونگ پھلی','g',5.7,1);
f('rchana','Roasted chana','भुना चना','بھنے ہوئے چنے','g',3.8,1);
f('pbut','Peanut butter, no sugar','बिना चीनी का पीनट बटर','بغیر چینی کا پینٹ بٹر','tbsp',95,1);
f('hum','Hummus','हम्मस','حمص','tbsp',35,1);
f('avo','Avocado','एवोकाडो','ایووکاڈو','pc',220);
f('cheese','Feta or cottage cheese','फ़ेटा या कॉटेज चीज़','فیٹا یا کاٹیج چیز','g',2.7,1);

/* each meal is "key qty, key qty"; quantities are for about 1500 kcal */
var LO='oil 1.5',snack=['fruit 1, nuts 20','rchana 30, chaas 1','gyog 1, berry 0.5','hum 3, sticks 1'];
var MENU={
 indian:{
  veg:{b:['besan 2, curd 1, oil 1','moong 2, curd 1, oil 1','idli 3, sambar 1, curd 0.5, pnut 10','daliya 1.5, milk 1, nuts 10'],
       l:['roti 2, dal 1, sabzi 1, salad 1, curd 0.5, '+LO,'rice 1, rajma 1, salad 1, curd 1, '+LO,'jroti 2, chana 1, saag 1, salad 1, '+LO,'roti 2, kadhi 1, sprout 1, sabzi 1, '+LO],
       d:['vsoup 1, paneer 80, roti 1, sabzi 1, '+LO,'khich 2, curd 1, salad 1, '+LO,'roti 2, saag 1, paneer 60, salad 1, '+LO,'vsoup 1, tofu 120, brice 0.75, stir 1, '+LO]},
  non:{b:['egg 2, roti 1, salad 1, oil 1','besan 2, curd 1, oil 1','egg 2, bread 2, fruit 0.5, oil 1','poha 1.5, egg 1, curd 0.5'],
       l:['roti 2, chick 100, sabzi 1, salad 1, '+LO,'rice 1, fish 100, sabzi 1, salad 1, '+LO,'roti 2, dal 1, sabzi 1, curd 1, '+LO,'jroti 2, meat 80, saag 1, salad 1, '+LO],
       d:['vsoup 1, fish 120, roti 1, roast 1, '+LO,'chick 100, khich 1, salad 1, curd 0.5, '+LO,'roti 1, egg 2, sabzi 1, salad 1, '+LO,'vsoup 1, chick 120, roti 1, saag 1, '+LO]}},
 asian:{
  veg:{b:['oats 45, milk 1, berry 0.5, nuts 15','tofu 100, brice 0.75, stir 1, oil 1','gyog 1, berry 1, nuts 25','bread 2, pbut 1, milk 1'],
       l:['brice 1, tofu 120, stir 1, msoup 1, '+LO,'noodle 1.25, edam 1, stir 1, '+LO,'brice 1, beans 1, stir 1, salad 1, '+LO,'quinoa 1, tofu 100, salad 1, msoup 1, '+LO],
       d:['msoup 1, tofu 120, stir 1, brice 0.5, '+LO,'vsoup 1, noodle 1, edam 1, stir 1, '+LO,'tofu 150, roast 1, brice 0.5, salad 1, '+LO,'msoup 1, edam 1, tofu 80, stir 1.5, '+LO]},
  non:{b:['egg 2, brice 0.75, stir 1, oil 1','oats 45, milk 1, egg 1, berry 0.5','gyog 1, berry 1, nuts 25','egg 2, bread 2, salad 1, oil 1'],
       l:['brice 1, chick 100, stir 1, msoup 1, '+LO,'noodle 1.25, prawn 100, stir 1, '+LO,'brice 1, fish 100, stir 1, salad 1, '+LO,'brice 1, meat 80, stir 1, msoup 1, '+LO],
       d:['msoup 1, fish 120, stir 1, brice 0.5, '+LO,'vsoup 1, chick 100, noodle 1, stir 1, '+LO,'prawn 120, tofu 60, stir 1.5, brice 0.5, '+LO,'msoup 1, chick 120, roast 1, brice 0.5, '+LO]}},
 cont:{
  veg:{b:['oats 50, milk 1, berry 0.5, nuts 15','gyog 1, berry 1, oats 25, nuts 15','bread 2, hum 3, salad 1, milk 1','bread 2, pbut 1.5, fruit 1'],
       l:['quinoa 1, beans 1, salad 1, cheese 30, '+LO,'lsoup 1.5, bread 2, salad 1, '+LO,'pasta 1.25, beans 1, roast 1, '+LO,'bread 2, hum 4, cheese 40, salad 1.5, '+LO],
       d:['vsoup 1, tofu 150, spud 1, roast 1, '+LO,'lsoup 1.5, salad 1, bread 1, '+LO,'beans 1, brice 0.5, roast 1, cheese 30, '+LO,'vsoup 1, pasta 1, tofu 100, roast 1, '+LO]},
  non:{b:['egg 2, bread 2, salad 1, oil 1','oats 50, milk 1, berry 0.5, nuts 15','gyog 1, berry 1, oats 25, nuts 15','egg 2, avo 0.25, bread 1, fruit 1'],
       l:['quinoa 1, chick 100, salad 1.5, '+LO,'bread 2, fish 90, salad 1, '+LO,'pasta 1.25, chick 90, roast 1, '+LO,'potato 1.5, egg 2, salad 1.5, '+LO],
       d:['vsoup 1, fish 130, potato 1, roast 1, '+LO,'chick 130, spud 1, roast 1, salad 1, '+LO,'meat 90, potato 1, roast 1, salad 1, '+LO,'lsoup 1, fish 100, salad 1.5, bread 1, '+LO]}}
};

R.meal={units:units,F:F,menu:MENU,snack:snack,
 h:t('My meal plan and calories','मेरा खाने का प्लान और कैलोरी','میرا کھانے کا پلان اور کیلوریز'),
 sub:t('Answer three questions. Your daily calories and a 7-day plan appear below.','तीन सवालों के जवाब दें। नीचे आपकी रोज़ की कैलोरी और 7 दिन का प्लान आ जाएगा।','تین سوالوں کے جواب دیں۔ نیچے آپ کی روزانہ کیلوریز اور 7 دن کا پلان آ جائے گا۔'),
 stop:t('Do not use this calculator if you are under 18, pregnant or breastfeeding, have or had an eating disorder, or have kidney disease. On insulin or a sulfonylurea, see your doctor before eating less.','अगर आप 18 से कम हैं, गर्भवती हैं या दूध पिला रही हैं, खाने से जुड़ी बीमारी (ईटिंग डिसऑर्डर) है या रही है, या किडनी की बीमारी है तो यह कैलकुलेटर इस्तेमाल न करें। इंसुलिन या सल्फोनिलयूरिया पर हों तो खाना घटाने से पहले डॉक्टर से मिलें।','اگر آپ 18 سال سے کم ہیں، حاملہ ہیں یا دودھ پلا رہی ہیں، کھانے سے متعلق بیماری (ایٹنگ ڈس آرڈر) ہے یا رہی ہے، یا گردے کی بیماری ہے تو یہ کیلکولیٹر استعمال نہ کریں۔ انسولین یا سلفونائل یوریا لیتے ہوں تو کھانا کم کرنے سے پہلے ڈاکٹر سے ملیں۔'),
 q1:t('1. Which food do you prefer?','1. आपको कौन-सा खाना पसंद है?','1. آپ کو کون سا کھانا پسند ہے؟'),
 cui:[['indian','🍛',t('Indian','भारतीय','انڈین')],['asian','🥢',t('Asian','एशियाई','ایشیائی')],['cont','🥗',t('Continental','कॉन्टिनेंटल','کانٹینینٹل')]],
 q2:t('2. Vegetarian or non-vegetarian?','2. शाकाहारी या मांसाहारी?','2. سبزی خور یا گوشت خور؟'),
 diet:[['veg','🥦',t('Vegetarian (no eggs)','शाकाहारी (बिना अंडे)','سبزی خور (انڈے کے بغیر)')],['non','🍗',t('Non-vegetarian','मांसाहारी','گوشت خور')]],
 q3:t('3. About you','3. आपके बारे में','3. آپ کے بارے میں'),
 sex:[['f',t('Woman','महिला','خاتون')],['m',t('Man','पुरुष','مرد')]],
 age:t('Age (years)','उम्र (साल)','عمر (سال)'),wt:t('Weight (kg)','वज़न (किलो)','وزن (کلو)'),ht:t('Height (cm)','लंबाई (सेमी)','قد (سینٹی میٹر)'),
 actL:t('How active are you?','आप कितने सक्रिय हैं?','آپ کتنے متحرک ہیں؟'),
 act:[[1.2,t('Mostly sitting','ज़्यादातर बैठे रहना','زیادہ تر بیٹھے رہنا')],[1.375,t('Light exercise 1–3 days a week','हफ़्ते में 1–3 दिन हल्की कसरत','ہفتے میں 1–3 دن ہلکی ورزش')],[1.55,t('Exercise 3–5 days a week','हफ़्ते में 3–5 दिन कसरत','ہفتے میں 3–5 دن ورزش')],[1.725,t('Hard exercise 6–7 days a week','हफ़्ते में 6–7 दिन कड़ी कसरत','ہفتے میں 6–7 دن سخت ورزش')]],
 wait:t('Choose your food style, then fill in your details to see your plan.','अपना खाना चुनें, फिर अपनी जानकारी भरें ताकि प्लान दिखे।','اپنا کھانا چنیں، پھر اپنی معلومات بھریں تاکہ پلان نظر آئے۔'),
 young:t('This calculator is for adults. Please ask a doctor or dietitian for a plan.','यह कैलकुलेटर बड़ों के लिए है। प्लान के लिए डॉक्टर या डायटीशियन से पूछें।','یہ کیلکولیٹر بالغوں کے لیے ہے۔ پلان کے لیے ڈاکٹر یا ماہرِ غذا سے پوچھیں۔'),
 thin:t('Your weight is already low for your height, so a diet plan is not advised. Please see your doctor.','लंबाई के हिसाब से आपका वज़न पहले ही कम है, इसलिए डाइट प्लान की सलाह नहीं है। डॉक्टर से मिलें।','قد کے حساب سے آپ کا وزن پہلے ہی کم ہے، اس لیے ڈائٹ پلان کا مشورہ نہیں۔ ڈاکٹر سے ملیں۔'),
 rec:t('Your daily calories (kcal)','आपकी रोज़ की कैलोरी (kcal)','آپ کی روزانہ کیلوریز (kcal)'),
 use:t('You use about (kcal a day)','आप रोज़ लगभग इतनी ख़र्च करते हैं (kcal)','آپ روزانہ تقریباً اتنی خرچ کرتے ہیں (kcal)'),
 lose:t('This is about 500 kcal less than you use, or the safe minimum, to help you lose weight steadily.','यह आपके ख़र्च से लगभग 500 kcal कम है, या सुरक्षित न्यूनतम, ताकि वज़न धीरे-धीरे घटे।','یہ آپ کے خرچ سے تقریباً 500 kcal کم ہے، یا محفوظ کم از کم حد، تاکہ وزن آہستہ آہستہ گھٹے۔'),
 keep:t('Your weight is in a healthy range, so this plan keeps it steady.','आपका वज़न सेहतमंद दायरे में है, इसलिए यह प्लान वज़न बनाए रखता है।','آپ کا وزن صحت مند حد میں ہے، اس لیے یہ پلان وزن برقرار رکھتا ہے۔'),
 meals:[t('Breakfast','नाश्ता','ناشتہ'),t('Lunch','दोपहर का खाना','دوپہر کا کھانا'),t('Snack','हल्का नाश्ता','ہلکا ناشتہ'),t('Dinner','रात का खाना','رات کا کھانا')],
 kcal:t('kcal','kcal','kcal'),total:t('Day total','दिन का कुल','دن کا کل'),
 note:t('Calories are estimates. A katori is about 150 ml and a cup about 240 ml. Weigh meat, fish, paneer and tofu after cooking. Water, plain tea and black coffee are free. A dietitian can tailor this further.','कैलोरी अंदाज़न हैं। एक कटोरी लगभग 150 ml और एक कप लगभग 240 ml। गोश्त, मछली, पनीर और टोफ़ू पकने के बाद तौलें। पानी, सादी चाय और काली कॉफ़ी की गिनती नहीं। डायटीशियन इसे और आपके हिसाब से ढाल सकते हैं।','کیلوریز اندازاً ہیں۔ ایک کٹوری تقریباً 150 ml اور ایک کپ تقریباً 240 ml۔ گوشت، مچھلی، پنیر اور ٹوفو پکنے کے بعد تولیں۔ پانی، سادہ چائے اور کالی کافی شمار نہیں۔ ماہرِ غذا اسے آپ کے مطابق مزید ڈھال سکتے ہیں۔'),
 go:t('Make my meal plan','मेरा खाने का प्लान बनाएँ','میرا کھانے کا پلان بنائیں')
};
})();
