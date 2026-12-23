/* Diabetes Reversal: "Understand your disease", how reversal works, food, routine, lab tests and questions. */
(function(){
var P=window.P2X;function t(en,hi,ur){if(!P.hi[en])P.hi[en]=hi;if(!P.ur[en])P.ur[en]=ur;return en}
var R=window.REV;
R.mods[0].img=['pancreas','type2','control'];
delete R.img.islet;
Object.assign(R.img,{
 type2:['Blausen 0309 Diabetes Type2.png',t('Type 2 diabetes: the pancreas and the cell’s insulin doors','टाइप 2 डायबिटीज़: पैंक्रियास और कोशिका के इंसुलिन वाले दरवाज़े','ٹائپ 2 ذیابیطس: لبلبہ اور خلیے کے انسولین والے دروازے'),'BruceBlaus, CC BY 3.0','contain'],
 insulin:['Type 2 Diabetes Mellitus.jpg',t('Insulin opens a door so sugar can enter the cell','इंसुलिन दरवाज़ा खोलता है ताकि शुगर कोशिका के अंदर जाए','انسولین دروازہ کھولتی ہے تاکہ شوگر خلیے کے اندر جائے'),'scientificanimations.com, CC BY-SA 4.0','contain'],
 fattyliver:['Depiction of a man suffering from fatty liver.png',t('Healthy liver and fatty liver','सेहतमंद लिवर और चर्बी वाला लिवर','صحت مند جگر اور چربی والا جگر'),'myupchar.com, CC BY-SA 4.0','contain'],
 complications:['Diabetes complications.jpg',t('High sugar can harm eyes, kidneys, feet and nerves','हाई शुगर आँख, किडनी, पैर और नसों को नुक़सान पहुँचा सकती है','ہائی شوگر آنکھ، گردے، پاؤں اور اعصاب کو نقصان پہنچا سکتی ہے'),'scientificanimations.com, CC BY-SA 4.0','contain'],
 greens:['Fresh Leafy Greens, Spinach, and Local Vegetables at a Traditional Indian Market.jpg',t('Eat plenty','भरपूर खाएँ','خوب کھائیں'),'Compassfoodie, CC BY-SA 4.0'],
 rice:['A bowl of rice.jpg',t('Measure it','नापकर खाएँ','ناپ کر کھائیں'),'Douglas Perkins, CC0'],
 sweets:['Assorted Indian mithai plate with motichoor laddu, khajur pak, kaju katli, mawa bati, anjeer roll, and balushahi in Vidisha, India 01.jpg',t('Keep for rare occasions','कभी-कभार के लिए','کبھی کبھار کے لیے'),'Dev Jadiya, CC BY-SA 4.0'],
 drinks:['Soft drink shelf.JPG',t('Sugary drinks: the first thing to stop','मीठे ड्रिंक: सबसे पहले यही बंद करें','میٹھے مشروبات: سب سے پہلے یہی بند کریں'),'SMC, public domain'],
 khichdi:['MoongDal Khichdi.jpg',t('Moong dal khichdi: more dal than rice','मूंग दाल खिचड़ी: चावल से ज़्यादा दाल','مونگ دال کھچڑی: چاول سے زیادہ دال'),'Mrudit161187, CC BY-SA 4.0']
});

R.jump=[['rvUnd',t('Understand your disease','अपनी बीमारी को समझें','اپنی بیماری کو سمجھیں')],['rvWork',t('How reversal works','रिवर्सल कैसे काम करता है','ریورسل کیسے کام کرتا ہے')],['rvMods',t('The 5 modules','5 मॉड्यूल','5 ماڈیول')],['rvFood',t('Food made simple','खाना आसान भाषा में','خوراک آسان الفاظ میں')],['rvDay',t('Your day and week','आपका दिन और हफ़्ता','آپ کا دن اور ہفتہ')],['rvLab',t('Lab tests made easy','लैब टेस्ट आसान भाषा में','لیب ٹیسٹ آسان الفاظ میں')],['rvPlan',t('Your reversal plan','आपका रिवर्सल प्लान','آپ کا ریورسل پلان')],['rvFaq',t('Questions and myths','सवाल और ग़लतफ़हमियाँ','سوالات اور غلط فہمیاں')]];

var U=R.und={
 h:t('Understand your disease','अपनी बीमारी को समझें','اپنی بیماری کو سمجھیں'),
 oneT:t('In one minute','एक मिनट में','ایک منٹ میں'),
 one:[['🍚',t('Food turns into sugar, and sugar is your body’s fuel.','खाना शुगर बनता है, और शुगर शरीर का ईंधन है।','خوراک شوگر بنتی ہے، اور شوگر جسم کا ایندھن ہے۔')],
  ['🔑',t('Insulin is the key that lets sugar into your cells.','इंसुलिन वह चाबी है जो शुगर को कोशिकाओं के अंदर जाने देती है।','انسولین وہ چابی ہے جو شوگر کو خلیوں کے اندر جانے دیتی ہے۔')],
  ['🔒',t('In diabetes the lock gets stiff and the key-maker gets tired, so sugar stays in the blood.','डायबिटीज़ में ताला जाम होने लगता है और चाबी बनाने वाला थक जाता है, इसलिए शुगर खून में रह जाती है।','ذیابیطس میں تالا جام ہونے لگتا ہے اور چابی بنانے والا تھک جاتا ہے، اس لیے شوگر خون میں رہ جاتی ہے۔')]],
 whoT:t('Meet the four players','चार किरदारों से मिलें','چار کرداروں سے ملیں'),
 who:[['pancreas',t('Pancreas: the key-maker','पैंक्रियास: चाबी बनाने वाला','لبلبہ: چابی بنانے والا'),t('A small gland behind the stomach. It makes insulin.','पेट के पीछे एक छोटी ग्रंथि। यही इंसुलिन बनाती है।','معدے کے پیچھے ایک چھوٹا غدود۔ یہی انسولین بناتا ہے۔')],
  ['insulin',t('Insulin: the key','इंसुलिन: चाबी','انسولین: چابی'),t('It unlocks the doors on cells so sugar can go in.','यह कोशिकाओं के दरवाज़े खोलता है ताकि शुगर अंदर जाए।','یہ خلیوں کے دروازے کھولتی ہے تاکہ شوگر اندر جائے۔')],
  ['muscle',t('Muscles: the biggest users','मांसपेशियाँ: सबसे बड़ी खपत','پٹھے: سب سے بڑے صارف'),t('They burn sugar, especially when you move.','ये शुगर जलाती हैं, ख़ासकर जब आप चलते-फिरते हैं।','یہ شوگر جلاتے ہیں، خاص طور پر جب آپ حرکت کرتے ہیں۔')],
  ['fattyliver',t('Liver: the storeroom','लिवर: गोदाम','جگر: گودام'),t('It stores sugar and releases it while you sleep.','यह शुगर जमा करता है और सोते समय छोड़ता है।','یہ شوگر ذخیرہ کرتا ہے اور نیند میں خارج کرتا ہے۔')]],
 okT:t('When the body is healthy','जब शरीर सेहतमंद हो','جب جسم صحت مند ہو'),
 ok:[['🍽️',t('You eat. Food breaks down into sugar.','आप खाते हैं। खाना टूटकर शुगर बनता है।','آپ کھاتے ہیں۔ خوراک ٹوٹ کر شوگر بنتی ہے۔')],
  ['🩸',t('Sugar enters the blood and the level rises.','शुगर खून में जाती है और लेवल बढ़ता है।','شوگر خون میں جاتی ہے اور سطح بڑھتی ہے۔')],
  ['🔑',t('The pancreas sends out insulin.','पैंक्रियास इंसुलिन भेजता है।','لبلبہ انسولین بھیجتا ہے۔')],
  ['💪',t('Muscles and liver open their doors and take the sugar in.','मांसपेशियाँ और लिवर दरवाज़े खोलकर शुगर अंदर लेते हैं।','پٹھے اور جگر دروازے کھول کر شوگر اندر لیتے ہیں۔')],
  ['✅',t('Blood sugar comes back down to normal.','खून की शुगर वापस नॉर्मल हो जाती है।','خون کی شوگر واپس نارمل ہو جاتی ہے۔')]],
 badT:t('What goes wrong, step by step','गड़बड़ कैसे होती है, क़दम-क़दम','خرابی کیسے ہوتی ہے، قدم بہ قدم'),
 bad:[['🍩',t('For years the body gets more energy than it uses.','बरसों तक शरीर को ज़रूरत से ज़्यादा ऊर्जा मिलती है।','برسوں تک جسم کو ضرورت سے زیادہ توانائی ملتی ہے۔')],
  ['🧳',t('The safe fat store under the skin fills up.','त्वचा के नीचे चर्बी का सुरक्षित गोदाम भर जाता है।','جلد کے نیچے چربی کا محفوظ گودام بھر جاتا ہے۔')],
  ['🟠',t('Extra fat moves into the liver.','ज़्यादा चर्बी लिवर में जाने लगती है।','اضافی چربی جگر میں جانے لگتی ہے۔')],
  ['🚰',t('The fatty liver stops listening to insulin and keeps pouring out sugar, even overnight.','चर्बी वाला लिवर इंसुलिन की बात नहीं सुनता और रात में भी शुगर छोड़ता रहता है।','چربی والا جگر انسولین کی بات نہیں سنتا اور رات کو بھی شوگر چھوڑتا رہتا ہے۔')],
  ['🔑',t('Fat spills into the pancreas, and the insulin-making cells slow down.','चर्बी पैंक्रियास में पहुँचती है, और इंसुलिन बनाने वाली कोशिकाएँ सुस्त पड़ जाती हैं।','چربی لبلبے میں پہنچتی ہے، اور انسولین بنانے والے خلیے سست پڑ جاتے ہیں۔')],
  ['📈',t('Sugar stays high: first pre-diabetes, then diabetes.','शुगर ऊँची रहती है: पहले प्रीडायबिटीज़, फिर डायबिटीज़।','شوگر اونچی رہتی ہے: پہلے پری ڈایابیٹیز، پھر ذیابیطس۔')]],
 caseT:t('Think of a suitcase','एक सूटकेस की तरह सोचें','ایک سوٹ کیس کی طرح سوچیں'),
 caseD:t('Each person’s safe fat store has its own size. Once it is full, the extra spills into the liver and pancreas. That is why some slim people get diabetes and some heavy people do not.','हर इंसान के चर्बी रखने की सुरक्षित जगह का अपना साइज़ होता है। भर जाने पर बाक़ी चर्बी लिवर और पैंक्रियास में जाती है। इसीलिए कुछ दुबले लोगों को डायबिटीज़ होती है और कुछ भारी लोगों को नहीं।','ہر انسان کی چربی رکھنے کی محفوظ جگہ کا اپنا سائز ہوتا ہے۔ بھر جانے پر باقی چربی جگر اور لبلبے میں جاتی ہے۔ اسی لیے کچھ دبلے لوگوں کو ذیابیطس ہوتی ہے اور کچھ بھاری لوگوں کو نہیں۔'),
 stT:t('The four stages: where are you?','चार पड़ाव: आप कहाँ हैं?','چار مراحل: آپ کہاں ہیں؟'),
 st:[[t('Insulin resistance','इंसुलिन रेज़िस्टेंस','انسولین ریزسٹنس'),t('Sugar is still normal because the pancreas works extra hard.','शुगर अभी नॉर्मल है क्योंकि पैंक्रियास ज़्यादा मेहनत कर रहा है।','شوگر ابھی نارمل ہے کیونکہ لبلبہ زیادہ محنت کر رہا ہے۔'),t('Best time to act','क़दम उठाने का सबसे अच्छा वक़्त','قدم اٹھانے کا بہترین وقت')],
  [t('Pre-diabetes','प्रीडायबिटीज़','پری ڈایابیٹیز'),t('Sugar is a little high. There are usually no symptoms.','शुगर थोड़ी ज़्यादा है। आम तौर पर कोई लक्षण नहीं होते।','شوگر تھوڑی زیادہ ہے۔ عموماً کوئی علامت نہیں ہوتی۔'),t('Can often go back to normal','अक्सर वापस नॉर्मल हो सकती है','اکثر واپس نارمل ہو سکتی ہے')],
  [t('Early type 2 diabetes','शुरुआती टाइप 2 डायबिटीज़','ابتدائی ٹائپ 2 ذیابیطس'),t('Sugar is high. The insulin-making cells are stressed but can often recover.','शुगर ऊँची है। इंसुलिन बनाने वाली कोशिकाएँ दबाव में हैं, पर अक्सर सँभल सकती हैं।','شوگر اونچی ہے۔ انسولین بنانے والے خلیے دباؤ میں ہیں، مگر اکثر سنبھل سکتے ہیں۔'),t('Remission is possible','रिमिशन मुमकिन है','ریمشن ممکن ہے')],
  [t('Long-standing diabetes','पुरानी डायबिटीज़','پرانی ذیابیطس'),t('Many insulin-making cells no longer work, and insulin may be needed.','इंसुलिन बनाने वाली कई कोशिकाएँ काम नहीं करतीं, और इंसुलिन लग सकता है।','انسولین بنانے والے کئی خلیے کام نہیں کرتے، اور انسولین لگ سکتی ہے۔'),t('Control and protect','कंट्रोल करें और अंगों को बचाएँ','کنٹرول کریں اور اعضا کو بچائیں')]],
 hurtT:t('Why bother? What high sugar can damage','फ़िक्र क्यों करें? हाई शुगर किसे नुक़सान पहुँचाती है','فکر کیوں کریں؟ ہائی شوگر کسے نقصان پہنچاتی ہے'),
 hurt:[['👁️',t('Eyes: blurred sight and loss of vision','आँखें: धुंधला दिखना और नज़र जाना','آنکھیں: دھندلا نظر آنا اور بینائی کا نقصان')],['🫘',t('Kidneys: they can slowly fail','किडनी: धीरे-धीरे फ़ेल हो सकती है','گردے: آہستہ آہستہ ناکارہ ہو سکتے ہیں')],['🦶',t('Feet and nerves: numbness and wounds that do not heal','पैर और नसें: सुन्नपन और न भरने वाले घाव','پاؤں اور اعصاب: سن ہونا اور نہ بھرنے والے زخم')],['❤️',t('Heart and brain: heart attack and stroke','दिल और दिमाग़: हार्ट अटैक और स्ट्रोक','دل اور دماغ: دل کا دورہ اور فالج')],['🦷',t('Gums and infections: slower healing','मसूड़े और इन्फ़ेक्शन: घाव देर से भरना','مسوڑھے اور انفیکشن: زخم دیر سے بھرنا')]],
 signT:t('Warning signs to get tested for','इन लक्षणों पर जाँच करवाएँ','ان علامات پر ٹیسٹ کروائیں'),
 signs:[t('Very thirsty','बहुत प्यास','بہت پیاس'),t('Passing urine often','बार-बार पेशाब','بار بار پیشاب'),t('Tiredness','थकान','تھکاوٹ'),t('Blurred sight','धुंधला दिखना','دھندلا نظر آنا'),t('Slow-healing cuts','घाव देर से भरना','زخم دیر سے بھرنا'),t('Tingling feet','पैरों में झनझनाहट','پاؤں میں سنسناہٹ')],
 signN:t('Most people with pre-diabetes feel completely well, so a blood test is the only way to know.','प्रीडायबिटीज़ वाले ज़्यादातर लोग बिल्कुल ठीक महसूस करते हैं, इसलिए पता सिर्फ़ खून की जाँच से चलता है।','پری ڈایابیٹیز والے زیادہ تر لوگ بالکل ٹھیک محسوس کرتے ہیں، اس لیے پتا صرف خون کے ٹیسٹ سے چلتا ہے۔')
};

R.work={
 h:t('How diabetes reversal works','डायबिटीज़ रिवर्सल कैसे काम करता है','ذیابیطس ریورسل کیسے کام کرتا ہے'),
 idea:t('The basic idea: take the extra fat out of the liver and pancreas, and give them a chance to work again.','असली बात: लिवर और पैंक्रियास से फ़ालतू चर्बी निकालें, और उन्हें दोबारा काम करने का मौक़ा दें।','بنیادی بات: جگر اور لبلبے سے فالتو چربی نکالیں، اور انہیں دوبارہ کام کرنے کا موقع دیں۔'),
 chain:[['🍽️',t('Eat less energy than you use','जितनी ऊर्जा ख़र्च हो, उससे कम खाएँ','جتنی توانائی خرچ ہو، اس سے کم کھائیں')],['🔥',t('The body burns stored fat','शरीर जमा चर्बी जलाता है','جسم جمع شدہ چربی جلاتا ہے')],['🟢',t('Liver fat falls first','पहले लिवर की चर्बी घटती है','پہلے جگر کی چربی گھٹتی ہے')],['🔑',t('Pancreas fat falls next','फिर पैंक्रियास की चर्बी घटती है','پھر لبلبے کی چربی گھٹتی ہے')],['✅',t('Sugar comes down','शुगर नीचे आती है','شوگر نیچے آتی ہے')]],
 tlT:t('What happens inside, and when','अंदर क्या होता है, और कब','اندر کیا ہوتا ہے، اور کب'),
 tl:[[t('First 7 days','पहले 7 दिन','پہلے 7 دن'),t('Liver fat drops quickly. Morning (fasting) sugar can become normal.','लिवर की चर्बी तेज़ी से घटती है। सुबह खाली पेट की शुगर नॉर्मल हो सकती है।','جگر کی چربی تیزی سے گھٹتی ہے۔ صبح نہار منہ شوگر نارمل ہو سکتی ہے۔')],
  [t('Weeks 2 to 8','हफ़्ते 2 से 8','ہفتہ 2 سے 8'),t('Pancreas fat slowly falls, and insulin release after food starts to return.','पैंक्रियास की चर्बी धीरे-धीरे घटती है, और खाने के बाद इंसुलिन निकलना लौटने लगता है।','لبلبے کی چربی آہستہ آہستہ گھٹتی ہے، اور کھانے کے بعد انسولین کا اخراج لوٹنے لگتا ہے۔')],
  [t('Months 3 to 6','महीना 3 से 6','مہینہ 3 سے 6'),t('HbA1c, which looks back about 3 months, shows the improvement.','HbA1c, जो लगभग पिछले 3 महीने बताता है, सुधार दिखाता है।','HbA1c، جو تقریباً پچھلے 3 مہینے بتاتا ہے، بہتری دکھاتا ہے۔')],
  [t('Month 6 onwards','महीना 6 के बाद','مہینہ 6 کے بعد'),t('Keeping the weight off keeps the fat out. Regain can bring diabetes back.','वज़न घटा रहे तो चर्बी वापस नहीं आती। वज़न लौटा तो डायबिटीज़ लौट सकती है।','وزن کم رہے تو چربی واپس نہیں آتی۔ وزن لوٹا تو ذیابیطس لوٹ سکتی ہے۔')]],
 tlN:t('These early timings come from research using a supervised very-low-calorie diet in people with shorter-duration diabetes. With gentler changes it takes longer.','ये शुरुआती समय उस रिसर्च से हैं जिसमें कम समय की डायबिटीज़ वालों को निगरानी में बहुत कम कैलोरी वाली डाइट दी गई। हल्के बदलावों से ज़्यादा समय लगता है।','یہ ابتدائی اوقات اس تحقیق سے ہیں جس میں کم مدت کی ذیابیطس والوں کو نگرانی میں بہت کم کیلوری والی غذا دی گئی۔ ہلکی تبدیلیوں سے زیادہ وقت لگتا ہے۔'),
 movT:t('Why movement helps even before the weight drops','वज़न घटने से पहले भी चलना क्यों मदद करता है','وزن گھٹنے سے پہلے بھی حرکت کیوں مدد دیتی ہے'),
 movD:t('A working muscle can pull sugar out of the blood through extra doors that need little insulin. Muscle also stays more sensitive to insulin for hours afterwards.','काम करती मांसपेशी ऐसे अलग दरवाज़ों से भी खून की शुगर खींच लेती है जिन्हें बहुत कम इंसुलिन चाहिए। कसरत के घंटों बाद तक मांसपेशी इंसुलिन की बात बेहतर सुनती है।','کام کرتا پٹھا ایسے اضافی دروازوں سے بھی خون کی شوگر کھینچ لیتا ہے جنہیں بہت کم انسولین چاہیے۔ ورزش کے گھنٹوں بعد تک پٹھا انسولین کا بہتر جواب دیتا ہے۔')
};

R.food={
 h:t('Food made simple','खाना आसान भाषा में','خوراک آسان الفاظ میں'),
 sub:t('Think of a traffic light. Nothing is magic, and amounts matter.','ट्रैफ़िक लाइट की तरह सोचें। कोई चीज़ जादुई नहीं, और मात्रा मायने रखती है।','ٹریفک لائٹ کی طرح سوچیں۔ کوئی چیز جادوئی نہیں، اور مقدار اہم ہے۔'),
 cols:[['go','greens',t('🟢 Green: eat plenty','🟢 हरा: भरपूर खाएँ','🟢 سبز: خوب کھائیں'),[t('Leafy greens: palak, methi, sarson','हरी सब्ज़ियाँ: पालक, मेथी, सरसों','ہرے پتے: پالک، میتھی، سرسوں'),t('Lauki, tinda, bhindi, beans, cabbage, cauliflower','लौकी, टिंडा, भिंडी, फलियाँ, पत्ता गोभी, फूल गोभी','لوکی، ٹنڈے، بھنڈی، پھلیاں، بند گوبھی، پھول گوبھی'),t('Cucumber, tomato, radish, salad','खीरा, टमाटर, मूली, सलाद','کھیرا، ٹماٹر، مولی، سلاد'),t('Water, plain chaas, unsweetened tea','पानी, सादी छाछ, बिना चीनी की चाय','پانی، سادہ لسی، بغیر چینی کی چائے')]],
  ['wait','rice',t('🟡 Yellow: measure it','🟡 पीला: नापकर खाएँ','🟡 پیلا: ناپ کر کھائیں'),[t('Roti, rice, millets, oats: a quarter of the plate','रोटी, चावल, मिलेट, ओट्स: प्लेट का एक चौथाई','روٹی، چاول، باجرہ، جئی: پلیٹ کا ایک چوتھائی'),t('Dal, chana, rajma, curd, paneer, eggs, fish, chicken: a palm-sized share or a katori','दाल, चना, राजमा, दही, पनीर, अंडे, मछली, चिकन: हथेली जितना या एक कटोरी','دال، چنا، راجما، دہی، پنیر، انڈے، مچھلی، چکن: ہتھیلی برابر یا ایک کٹوری'),t('Whole fruit: 1 small piece at a time, not juice','साबुत फल: एक बार में 1 छोटा, जूस नहीं','ثابت پھل: ایک وقت میں 1 چھوٹا، جوس نہیں'),t('Nuts: a small handful. Oil: a few teaspoons a day','मेवे: एक छोटी मुट्ठी। तेल: दिन में कुछ चम्मच','میوے: ایک چھوٹی مٹھی۔ تیل: دن میں چند چمچ')]],
  ['stop','sweets',t('🔴 Red: rarely','🔴 लाल: कभी-कभार','🔴 سرخ: کبھی کبھار'),[t('Sugary drinks and packaged juice','मीठे ड्रिंक और डिब्बे का जूस','میٹھے مشروبات اور ڈبے کا جوس'),t('Mithai, biscuits, cakes, sugar, jaggery and honey','मिठाई, बिस्किट, केक, चीनी, गुड़ और शहद','مٹھائی، بسکٹ، کیک، چینی، گڑ اور شہد'),t('Maida, white bread, naan','मैदा, सफ़ेद ब्रेड, नान','میدہ، سفید ڈبل روٹی، نان'),t('Deep-fried snacks: samosa, pakora, puri','तले स्नैक्स: समोसा, पकौड़ा, पूरी','تلے ہوئے اسنیکس: سموسہ، پکوڑا، پوری')]]],
 hand:t('Your hand is your measuring cup','आपका हाथ ही आपका नाप है','آپ کا ہاتھ ہی آپ کا پیمانہ ہے'),
 hands:[['✋',t('Palm = protein','हथेली = प्रोटीन','ہتھیلی = پروٹین')],['👊',t('Fist = rice or grain','मुट्ठी = चावल या अनाज','مٹھی = چاول یا اناج')],['🤲',t('Two cupped hands = vegetables','दोनों हाथ भर = सब्ज़ी','دونوں ہاتھ بھر = سبزی')],['👍',t('Thumb = oil or ghee','अंगूठा = तेल या घी','انگوٹھا = تیل یا گھی')]],
 weekT:t('7-day meal ideas','7 दिन के खाने के आइडिया','7 دن کے کھانے کے خیالات'),
 weekN:t('Keep portions to the plate guide, start lunch and dinner with salad, and adjust for kidney disease, allergies or your dietitian’s advice.','मात्रा प्लेट वाले तरीक़े से रखें, दोपहर और रात का खाना सलाद से शुरू करें, और किडनी की बीमारी, एलर्जी या डायटीशियन की सलाह के हिसाब से बदलें।','مقدار پلیٹ کے طریقے کے مطابق رکھیں، دوپہر اور رات کا کھانا سلاد سے شروع کریں، اور گردے کی بیماری، الرجی یا ماہرِ غذا کے مشورے کے مطابق بدلیں۔'),
 cols3:[t('Breakfast','नाश्ता','ناشتہ'),t('Lunch','दोपहर का खाना','دوپہر کا کھانا'),t('Dinner','रात का खाना','رات کا کھانا')],
 week:[
  [t('Monday','सोमवार','پیر'),t('Besan chilla and curd','बेसन चीला और दही','بیسن چیلا اور دہی'),t('1 roti, dal, bhindi, salad','1 रोटी, दाल, भिंडी, सलाद','1 روٹی، دال، بھنڈی، سلاد'),t('Vegetable soup, paneer, lauki','सब्ज़ी का सूप, पनीर, लौकी','سبزی کا سوپ، پنیر، لوکی')],
  [t('Tuesday','मंगलवार','منگل'),t('2 eggs or sprouts, 1 small roti','2 अंडे या अंकुरित दाल, 1 छोटी रोटी','2 انڈے یا انکرت دال، 1 چھوٹی روٹی'),t('Small katori rice, rajma, salad, curd','छोटी कटोरी चावल, राजमा, सलाद, दही','چھوٹی کٹوری چاول، راجما، سلاد، دہی'),t('Grilled fish or tofu, mixed vegetables','ग्रिल्ड मछली या टोफ़ू, मिली-जुली सब्ज़ी','گرلڈ مچھلی یا ٹوفو، مکس سبزی')],
  [t('Wednesday','बुधवार','بدھ'),t('Vegetable oats or daliya','सब्ज़ी वाला ओट्स या दलिया','سبزی والا جئی یا دلیہ'),t('1 jowar roti, chana, palak','1 ज्वार रोटी, चना, पालक','1 جوار روٹی، چنا، پالک'),t('Chicken or chana salad with curd','चिकन या चना सलाद, दही के साथ','چکن یا چنا سلاد، دہی کے ساتھ')],
  [t('Thursday','गुरुवार','جمعرات'),t('Moong dal chilla and chutney','मूंग दाल चीला और चटनी','مونگ دال چیلا اور چٹنی'),t('1 roti, fish or soya curry, salad','1 रोटी, मछली या सोया करी, सलाद','1 روٹی، مچھلی یا سویا سالن، سلاد'),t('Moong dal khichdi with vegetables','सब्ज़ी वाली मूंग दाल खिचड़ी','سبزی والی مونگ دال کھچڑی')],
  [t('Friday','शुक्रवार','جمعہ'),t('Curd with nuts and a small fruit','दही, मेवे और एक छोटा फल','دہی، میوے اور ایک چھوٹا پھل'),t('Small katori rice, chicken or dal, sabzi','छोटी कटोरी चावल, चिकन या दाल, सब्ज़ी','چھوٹی کٹوری چاول، چکن یا دال، سبزی'),t('Sarson or methi saag with 1 roti','1 रोटी के साथ सरसों या मेथी का साग','1 روٹی کے ساتھ سرسوں یا میتھی کا ساگ')],
  [t('Saturday','शनिवार','ہفتہ'),t('2 small idli with plenty of sambar','2 छोटी इडली, भरपूर सांभर','2 چھوٹی اڈلی، بھرپور سانبھر'),t('1 bajra roti, kadhi, cabbage sabzi','1 बाजरा रोटी, कढ़ी, पत्ता गोभी','1 باجرے کی روٹی، کڑھی، بند گوبھی'),t('Egg or paneer bhurji, salad, 1 roti','अंडा या पनीर भुर्जी, सलाद, 1 रोटी','انڈا یا پنیر بھرجی، سلاد، 1 روٹی')],
  [t('Sunday','रविवार','اتوار'),t('Vegetable poha with peanuts, more veg than poha','मूंगफली वाला सब्ज़ी पोहा, पोहे से ज़्यादा सब्ज़ी','مونگ پھلی والا سبزی پوہا، پوہے سے زیادہ سبزی'),t('Family meal on the plate rule','घर का खाना, प्लेट के नियम से','گھر کا کھانا، پلیٹ کے اصول سے'),t('Light soup, grilled protein, vegetables','हल्का सूप, ग्रिल्ड प्रोटीन, सब्ज़ी','ہلکا سوپ، گرلڈ پروٹین، سبزی')]]
};

R.day={
 h:t('Your day and week','आपका दिन और हफ़्ता','آپ کا دن اور ہفتہ'),
 slots:[['🌅',t('Wake up','सुबह उठकर','صبح اٹھ کر'),t('Drink water. Check fasting sugar if your doctor has asked you to.','पानी पिएँ। डॉक्टर ने कहा हो तो खाली पेट शुगर जाँचें।','پانی پئیں۔ ڈاکٹر نے کہا ہو تو نہار منہ شوگر جانچیں۔')],
  ['🍳',t('Breakfast','नाश्ता','ناشتہ'),t('Protein first, then a short walk.','पहले प्रोटीन, फिर छोटी वॉक।','پہلے پروٹین، پھر مختصر چہل قدمی۔')],
  ['🥗',t('Lunch','दोपहर का खाना','دوپہر کا کھانا'),t('Half the plate vegetables, then walk 10 minutes.','आधी प्लेट सब्ज़ी, फिर 10 मिनट टहलें।','آدھی پلیٹ سبزی، پھر 10 منٹ ٹہلیں۔')],
  ['🚶',t('Evening','शाम','شام'),t('Your main walk or strength session.','मुख्य वॉक या ताक़त की कसरत।','بڑی چہل قدمی یا طاقت کی ورزش۔')],
  ['🍲',t('Dinner','रात का खाना','رات کا کھانا'),t('Eat early and light, then walk 10 minutes.','जल्दी और हल्का खाएँ, फिर 10 मिनट टहलें।','جلدی اور ہلکا کھائیں، پھر 10 منٹ ٹہلیں۔')],
  ['🛌',t('Night','रात','رات'),t('Screens off. Sleep 7–8 hours.','स्क्रीन बंद। 7–8 घंटे सोएँ।','اسکرین بند۔ 7–8 گھنٹے سوئیں۔')]],
 weekT:t('A simple exercise week','कसरत का आसान हफ़्ता','ورزش کا آسان ہفتہ'),
 walk:t('Brisk walk 30 minutes','30 मिनट तेज़ चाल','30 منٹ تیز چہل قدمی'),
 str:t('Strength exercises and a short walk','ताक़त की कसरत और छोटी वॉक','طاقت کی ورزش اور مختصر چہل قدمی'),
 easy:t('Easy day: gentle walk, stretching or yoga','आराम वाला दिन: हल्की वॉक, स्ट्रेचिंग या योग','آرام کا دن: ہلکی چہل قدمی، اسٹریچنگ یا یوگا'),
 weekN:t('Start with what you can do and build up. Carry fast sugar if you take insulin or a sulfonylurea.','जितना कर सकें उतने से शुरू करें और बढ़ाएँ। इंसुलिन या सल्फोनिलयूरिया लेते हैं तो तेज़ शुगर साथ रखें।','جتنا کر سکیں اتنے سے شروع کریں اور بڑھائیں۔ انسولین یا سلفونائل یوریا لیتے ہیں تو تیز شوگر ساتھ رکھیں۔')
};

R.tests={
 h:t('Lab tests made easy','लैब टेस्ट आसान भाषा में','لیب ٹیسٹ آسان الفاظ میں'),
 a1cT:t('HbA1c is your 3-month sugar report','HbA1c आपकी 3 महीने की शुगर रिपोर्ट है','HbA1c آپ کی 3 مہینے کی شوگر رپورٹ ہے'),
 a1cD:t('Sugar sticks to red blood cells, which live for about 3 months. HbA1c measures how much has stuck, so one good or bad day barely changes it. No fasting is needed.','शुगर लाल खून की कोशिकाओं से चिपकती है, जो लगभग 3 महीने जीती हैं। HbA1c बताता है कि कितनी चिपकी है, इसलिए एक अच्छे या बुरे दिन से ज़्यादा फ़र्क़ नहीं पड़ता। खाली पेट रहना ज़रूरी नहीं।','شوگر خون کے سرخ خلیوں سے چپکتی ہے، جو تقریباً 3 مہینے زندہ رہتے ہیں۔ HbA1c بتاتا ہے کہ کتنی چپکی ہے، اس لیے ایک اچھے یا برے دن سے خاص فرق نہیں پڑتا۔ خالی پیٹ رہنا ضروری نہیں۔'),
 chk:t('Check your number','अपना नंबर जाँचें','اپنا نمبر جانچیں'),
 a1c:t('My HbA1c (%)','मेरा HbA1c (%)','میرا HbA1c (%)'),
 fpg:t('My fasting sugar (mg/dL)','मेरी खाली पेट शुगर (mg/dL)','میری نہار منہ شوگر (mg/dL)'),
 avg:t('Average sugar (mg/dL)','औसत शुगर (mg/dL)','اوسط شوگر (mg/dL)'),
 z:[t('Normal range','नॉर्मल रेंज','نارمل رینج'),t('Pre-diabetes range','प्रीडायबिटीज़ रेंज','پری ڈایابیٹیز رینج'),t('Diabetes range: see your doctor','डायबिटीज़ रेंज: डॉक्टर से मिलें','ذیابیطس رینج: ڈاکٹر سے ملیں')],
 low:t('Low sugar: treat it now and tell your doctor','शुगर लो है: तुरंत इलाज करें और डॉक्टर को बताएँ','شوگر کم ہے: فوراً علاج کریں اور ڈاکٹر کو بتائیں'),
 chkN:t('One number does not make a diagnosis. On diabetes medicine, “normal” on this checker does not mean you no longer have diabetes. Anaemia, kidney disease, pregnancy and some haemoglobin conditions can make HbA1c misleading.','एक नंबर से बीमारी तय नहीं होती। डायबिटीज़ की दवा पर हों तो यहाँ “नॉर्मल” का मतलब यह नहीं कि डायबिटीज़ ख़त्म हो गई। खून की कमी, किडनी की बीमारी, प्रेगनेंसी और कुछ हीमोग्लोबिन की बीमारियों में HbA1c गुमराह कर सकता है।','ایک نمبر سے تشخیص نہیں ہوتی۔ ذیابیطس کی دوا پر ہوں تو یہاں “نارمل” کا مطلب یہ نہیں کہ ذیابیطس ختم ہو گئی۔ خون کی کمی، گردے کی بیماری، حمل اور ہیموگلوبن کی کچھ بیماریوں میں HbA1c گمراہ کر سکتا ہے۔'),
 calT:t('Which test, and when','कौन-सा टेस्ट, कब','کون سا ٹیسٹ، کب'),
 head:[t('When','कब','کب'),t('Tests','टेस्ट','ٹیسٹ')],
 cal:[[t('Before you start','शुरू करने से पहले','شروع کرنے سے پہلے'),t('HbA1c, fasting sugar, cholesterol, kidney and liver tests, urine albumin, blood pressure, weight, waist','HbA1c, खाली पेट शुगर, कोलेस्ट्रॉल, किडनी और लिवर जाँच, पेशाब में एल्ब्यूमिन, ब्लड प्रेशर, वज़न, कमर','HbA1c، نہار منہ شوگر، کولیسٹرول، گردے اور جگر کے ٹیسٹ، پیشاب میں البیومن، بلڈ پریشر، وزن، کمر')],
  [t('Month 3','महीना 3','مہینہ 3'),t('HbA1c (diabetes), weight, waist, blood pressure, medicine review','HbA1c (डायबिटीज़), वज़न, कमर, ब्लड प्रेशर, दवाओं का रिव्यू','HbA1c (ذیابیطس)، وزن، کمر، بلڈ پریشر، دواؤں کا جائزہ')],
  [t('Month 6','महीना 6','مہینہ 6'),t('HbA1c, fasting sugar, cholesterol, blood pressure','HbA1c, खाली पेट शुगर, कोलेस्ट्रॉल, ब्लड प्रेशर','HbA1c، نہار منہ شوگر، کولیسٹرول، بلڈ پریشر')],
  [t('Every year','हर साल','ہر سال'),t('All of the above, plus eye and foot checks if you have or had diabetes','ऊपर के सब टेस्ट, और डायबिटीज़ हो या रही हो तो आँख और पैर की जाँच','اوپر کے تمام ٹیسٹ، اور ذیابیطس ہو یا رہی ہو تو آنکھ اور پاؤں کا معائنہ')]]
};

R.faq={
 h:t('Questions and myths','सवाल और ग़लतफ़हमियाँ','سوالات اور غلط فہمیاں'),
 q:[[t('Is it a permanent cure?','क्या यह पक्का इलाज है?','کیا یہ مستقل علاج ہے؟'),t('No. Remission lasts while the weight and habits last, and sometimes ends despite them. Keep testing.','नहीं। रिमिशन तब तक रहता है जब तक वज़न और आदतें ठीक रहें, और कभी-कभी तब भी ख़त्म हो जाता है। जाँच जारी रखें।','نہیں۔ ریمشن تب تک رہتا ہے جب تک وزن اور عادات ٹھیک رہیں، اور کبھی کبھی تب بھی ختم ہو جاتا ہے۔ ٹیسٹ جاری رکھیں۔')],
  [t('Do I have to stop all rice and roti?','क्या चावल-रोटी पूरी तरह छोड़नी होगी?','کیا چاول روٹی بالکل چھوڑنی ہوگی؟'),t('No. Smaller measured portions with vegetables and protein work for many people.','नहीं। सब्ज़ी और प्रोटीन के साथ छोटी, नपी हुई मात्रा बहुत लोगों के लिए काम करती है।','نہیں۔ سبزی اور پروٹین کے ساتھ چھوٹی، ناپی ہوئی مقدار بہت سے لوگوں کے لیے کارآمد ہے۔')],
  [t('Is jaggery or honey safe instead of sugar?','क्या चीनी की जगह गुड़ या शहद ठीक है?','کیا چینی کی جگہ گڑ یا شہد ٹھیک ہے؟'),t('No. They raise blood sugar much as sugar does.','नहीं। ये भी लगभग चीनी की तरह शुगर बढ़ाते हैं।','نہیں۔ یہ بھی تقریباً چینی کی طرح شوگر بڑھاتے ہیں۔')],
  [t('Can karela juice or methi replace my medicine?','क्या करेले का जूस या मेथी दवा की जगह ले सकते हैं?','کیا کریلے کا جوس یا میتھی دوا کی جگہ لے سکتے ہیں؟'),t('No. Never stop medicine for a home remedy.','नहीं। घरेलू नुस्ख़े के लिए दवा कभी बंद न करें।','نہیں۔ گھریلو نسخے کے لیے دوا کبھی بند نہ کریں۔')],
  [t('I am thin. Why do I have diabetes?','मैं दुबला हूँ, फिर डायबिटीज़ क्यों?','میں دبلا ہوں، پھر ذیابیطس کیوں؟'),t('Your safe fat store may be small, or there may be another type of diabetes. Ask your doctor to check before dieting.','हो सकता है आपका चर्बी का सुरक्षित गोदाम छोटा हो, या डायबिटीज़ किसी और तरह की हो। डाइट से पहले डॉक्टर से जाँच करवाएँ।','ہو سکتا ہے آپ کا چربی کا محفوظ گودام چھوٹا ہو، یا ذیابیطس کسی اور قسم کی ہو۔ ڈائٹ سے پہلے ڈاکٹر سے معائنہ کروائیں۔')],
  [t('I take insulin. Can I still follow this?','मैं इंसुलिन लेता हूँ। क्या यह कर सकता हूँ?','میں انسولین لیتا ہوں۔ کیا یہ کر سکتا ہوں؟'),t('Healthy habits still help, but only with your doctor adjusting the dose. Full remission is less likely.','अच्छी आदतें फिर भी मदद करती हैं, पर डोज़ डॉक्टर ही बदले। पूरा रिमिशन कम संभव है।','اچھی عادات پھر بھی مدد دیتی ہیں، مگر خوراک ڈاکٹر ہی بدلے۔ مکمل ریمشن کم ممکن ہے۔')],
  [t('Is fasting for religious reasons safe?','क्या रोज़ा या व्रत रखना सुरक्षित है?','کیا روزہ یا ورت رکھنا محفوظ ہے؟'),t('It depends on your medicines and health. See your doctor 6–8 weeks before Ramadan and read the Ramadan page.','यह आपकी दवाओं और सेहत पर निर्भर है। रमज़ान से 6–8 हफ़्ते पहले डॉक्टर से मिलें और रमज़ान पेज पढ़ें।','یہ آپ کی دواؤں اور صحت پر منحصر ہے۔ رمضان سے 6–8 ہفتے پہلے ڈاکٹر سے ملیں اور رمضان صفحہ پڑھیں۔')]],
 wT:t('Words made simple','मुश्किल शब्द आसान भाषा में','مشکل الفاظ آسان زبان میں'),
 words:[[t('Glucose','ग्लूकोज़','گلوکوز'),t('The sugar in your blood.','आपके खून की शुगर।','آپ کے خون کی شوگر۔')],[t('Insulin','इंसुलिन','انسولین'),t('The hormone that moves sugar out of the blood.','वह हार्मोन जो शुगर को खून से निकालता है।','وہ ہارمون جو شوگر کو خون سے نکالتا ہے۔')],[t('Insulin resistance','इंसुलिन रेज़िस्टेंस','انسولین ریزسٹنس'),t('The body needs more insulin to do the same job.','वही काम करने के लिए शरीर को ज़्यादा इंसुलिन चाहिए।','وہی کام کرنے کے لیے جسم کو زیادہ انسولین چاہیے۔')],[t('Beta cells','बीटा कोशिकाएँ','بیٹا خلیے'),t('The cells in the pancreas that make insulin.','पैंक्रियास की कोशिकाएँ जो इंसुलिन बनाती हैं।','لبلبے کے وہ خلیے جو انسولین بناتے ہیں۔')],[t('Remission','रिमिशन','ریمشن'),t('Sugar below the diabetes level without diabetes medicine.','डायबिटीज़ की दवा के बिना शुगर डायबिटीज़ के लेवल से नीचे।','ذیابیطس کی دوا کے بغیر شوگر ذیابیطس کی سطح سے نیچے۔')],[t('BMI','BMI','BMI'),t('A number comparing your weight with your height.','वज़न और लंबाई का हिसाब बताने वाला नंबर।','وزن اور قد کا تناسب بتانے والا عدد۔')]]
};
R.more={
 study:t('Read the research','रिसर्च पढ़ें','تحقیق پڑھیں')
};
})();
