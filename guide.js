/* Condition-First Kitchen & Pantry Guide.
   Data first, then rendering. Uses $, $$, esc, evBadge from the main page script.
   Everything the visitor chooses stays in localStorage on this device. */
(function(){
'use strict';

/* ---------- photos (Wikimedia Commons; author and licence shown on each card) ---------- */
const PH={
 ragi:['Finger millet 3 11-21-02.jpg','J. Wilson, USDA-ARS','Public domain'],
 til:['Sa white sesame seeds.jpg','Sanjay ach','CC BY-SA 3.0'],
 makhana:['Phool Makhana (Roasted Fox Nuts).jpg','Sannidhishetty','CC BY-SA 4.0'],
 moringa:['Moringa oleifera drumstick pods.JPG','Erector','CC BY-SA 4.0'],
 curd:['Curd in a traditional Manipuri earthen pot.JPG','Goumisao','CC BY-SA 4.0'],
 haldi:['Kunyit Bubuk.jpg','Herusutimbul','CC BY-SA 4.0'],
 methi:['Fenugreek Seeds 01.jpg','சந்திரகலா','CC BY-SA 4.0'],
 ginger:['Ginger rhizome.jpg','Mk2010','CC BY 4.0'],
 walnut:['Walnuts - whole and open with halved kernel.jpg','Ivar Leidus','CC BY-SA 4.0'],
 coconut:['Young Coconut Drink.jpg','Shameelnurani313','CC BY-SA 4.0'],
 garlic:['Garlic bulbs and cloves.jpg','Ivar Leidus','CC BY-SA 4.0'],
 hibiscus:['Roselle Calyces.jpg','SarKaLay','CC0'],
 banana:['Ripe bananas.jpg','Kellychard kariuki','CC BY-SA 4.0'],
 cinnamon:['Cinnamomum verum spices.jpg','Simon A. Eugster','CC BY-SA 3.0'],
 jamun:['Ripe jamun fruits.jpg','Rajesh dangi','CC BY 2.5'],
 jowar:['Zunka Bhakar.jpg','Satyajit Dhawale','CC BY-SA 4.0'],
 chaas:['Masala Buttermilk.JPG','Amarnujju','CC BY 3.0'],
 papaya:['Half a papaya showing the seeds 2016.jpg','AWOLish','CC BY-SA 4.0'],
 khichdi:['MoongDal Khichdi.jpg','Mrudit161187','CC BY-SA 4.0'],
 amla:['Gooseberries Amla Amalaki ZeePhyuTee.jpg','SarKaLay','CC BY-SA 4.0'],
 palak:['Liat Portal for Foodie Disorder - Fresh spinach leaves.jpg','HaJunkiyada','CC BY-SA 4.0'],
 almond:['Cut almonds, cut cashews and raisins.jpg','Muzammil','CC BY-SA 4.0'],
 milk:['Golden Milk.jpg','మురళీకృష్ణ ముసునూరి','CC BY-SA 4.0'],
 tulsi:['Ocimum tenuiflorum (holy basil, tulsi), leaves and flower spikes (SaatPilot).jpg','Steffen Bauer','CC BY 4.0']
};

/* ---------- safety filter ---------- */
const CHECKS={thy:'Thyroid medicine',kid:'Kidney disease',bleed:'Blood thinners',dia:'Diabetes medicine',preg:'Pregnancy',bp:'BP medicines',nut:'Nut/seed allergy'};

const SLOTS=['Morning, empty stomach','With breakfast','Mid-morning','With lunch','Evening snack','With dinner','Before bed','Only when needed'];

/* Safety entries: [level, text]. level 'avoid' = do not add without a doctor; 'care' = read first. */
const care=t=>['care',t], avoid=t=>['avoid',t];

/* Remedy: id, ing (one-per-plan group), ph, en, hi, why, how[], amt, slot, when, dur, ev, w{}, note */
const COND=[
{id:'bones',tab:'senior',icon:'🦴',ph:'ragi',n:'Weak Bones & Osteopenia',pick:'Ragi · Til · Makhana · Moringa · Sunlight + Curd',
 doctor:'Ask for a bone density (DEXA) scan and vitamin D and calcium blood tests. Food supports bones but does not replace osteoporosis medicine. A fall, sudden back pain or loss of height needs a doctor soon.',
 r:[
 {id:'b-ragi',ing:'ragi',ph:'ragi',en:'Finger Millet',hi:'Ragi / Nachni',
  why:'This traditional “strong bones” grain is one of the richest cereals in calcium, although the body absorbs only part of it.',
  how:['Whisk the ragi flour into half a cup of cold water so no lumps form.','Add one cup of water and cook on low, stirring, for 5–7 minutes.','Finish with milk or curd; or knead the flour into roti dough instead.'],
  amt:'2 tablespoons of flour (about 30 g), once a day',slot:'With breakfast',when:'With breakfast',dur:'Bones change slowly: keep it up for 6–12 months',ev:'limited',
  w:{kid:care('Contains phosphorus and potassium. Ask your kidney team first.'),dia:care('It is still a starch: swap it for part of your roti or rice, do not add it on top.'),thy:care('Eat at least 4 hours away from your thyroid tablet.')}},
 {id:'b-til',ing:'til',ph:'til',en:'Whole Sesame Seeds',hi:'Safed Til (sabut, unpolished)',
  why:'Sesame has long been a winter bone food; whole seeds with the skin on carry far more calcium than polished white til, though not all of it is absorbed.',
  how:['Buy unpolished (unhulled) til: polished bright-white til has lost most of its calcium.','Dry-roast on low heat until it smells nutty, then cool.','Grind coarsely and sprinkle on dal, sabzi or curd.'],
  amt:'1 tablespoon (about 10 g), once a day',slot:'With lunch',when:'With lunch',dur:'6–12 months as part of a calcium-rich diet',ev:'limited',
  w:{kid:care('High in oxalate and phosphorus. Avoid regular use with kidney stones unless your doctor agrees.'),thy:care('Eat at least 4 hours away from your thyroid tablet.')},note:'Sesame is a common allergen.'},
 {id:'b-makhana',ing:'makhana',ph:'makhana',en:'Fox Nuts',hi:'Makhana',
  why:'A light roasted snack that adds a little calcium and magnesium in place of fried namkeen; it is a helper, not a main calcium source.',
  how:['Dry-roast in a heavy pan on low heat for 6–8 minutes until crisp.','Toss with half a teaspoon of ghee, black pepper and very little salt.','Store in an airtight jar.'],
  amt:'1 katori (about 20 g), once a day',slot:'Evening snack',when:'As the evening snack',dur:'An everyday habit; no separate effect to expect',ev:'limited',
  w:{kid:care('Contains potassium and phosphorus. Check your allowance.'),bp:care('Keep it almost unsalted.')},note:'Chew well; frail elders can choke on dry snacks.'},
 {id:'b-moringa',ing:'moringa',ph:'moringa',en:'Drumstick Leaves & Pods',hi:'Sahjan / Moringa',
  why:'The leaves, a long-standing home food for strength, supply calcium, magnesium, protein and vitamin K that bone needs.',
  how:['Strip the leaves from the stalks and wash well.','Cook into dal, or sauté with garlic and jeera for 5–7 minutes.','Add drumstick pods to sambar for variety (the leaves carry more calcium than the pods).'],
  amt:'Half a katori of cooked leaves, 3–4 times a week',slot:'With lunch',when:'With lunch',dur:'3–6 months and onwards',ev:'limited',
  w:{bleed:care('Rich in vitamin K. On warfarin, keep the amount the same each week and tell your INR clinic.'),kid:care('High in potassium. Ask your kidney team.'),thy:care('Eat at least 4 hours away from your thyroid tablet.'),preg:care('Cooked leaves and pods as food only. No root, bark, flower extracts or capsules.'),dia:care('May add a little to sugar lowering; check your readings.')}},
 {id:'b-curd',ing:'curd',ph:'curd',en:'Morning Sunlight + Curd',hi:'Dhoop + Dahi',
  why:'Curd gives well-absorbed calcium and protein, and sunlight on the skin makes the vitamin D that helps you absorb it.',
  how:['Sit with forearms and lower legs uncovered in mild morning sun for 15–20 minutes; never long enough to redden.','Set curd at home or buy plain unsweetened curd.','Eat the curd with your lunch.'],
  amt:'1 katori of curd (about 150 g) daily, plus 15–20 minutes of sun on most days',slot:'With lunch',when:'Sun in the morning (avoid harsh heat); curd with lunch',dur:'Recheck vitamin D after 3 months; bones need 12 months or more',ev:'some',
  w:{kid:care('Dairy adds phosphorus and potassium. Check your allowance.'),thy:care('Eat at least 4 hours away from your thyroid tablet.'),preg:care('Use curd made from pasteurised or well-boiled milk.')},
  note:'Early sun and darker skin often make too little vitamin D, so a tested level and a supplement may still be needed.'}
]},
{id:'joints',tab:'senior',icon:'🦵',ph:'haldi',n:'Joint Stiffness & Arthritis',pick:'Haldi + Kali Mirch · Methi · Adrak · Walnuts',
 doctor:'A hot, red or suddenly swollen joint, fever, or morning stiffness lasting over an hour needs a doctor soon. Keep moving gently and keep prescribed arthritis medicines.',
 r:[
 {id:'j-haldi',ing:'haldi',ph:'haldi',en:'Turmeric + Black Pepper',hi:'Haldi + Kali Mirch',
  why:'Haldi is the classic home remedy for aching joints, and concentrated curcumin has eased knee arthritis pain in trials; pepper improves absorption, but kitchen amounts are much gentler than trial doses.',
  how:['Warm one cup of milk, or use your daily dal.','Stir in the haldi and a pinch of freshly crushed kali mirch.','Simmer for 3–5 minutes and take with a meal that has a little fat.'],
  amt:'Half a teaspoon of haldi + 1 pinch of pepper, once a day',slot:'With dinner',when:'With a meal, such as dinner',dur:'8–12 weeks',ev:'limited',
  w:{bleed:care('May add to bleeding risk. Food amounts only; report bruising.'),dia:care('May add a little to sugar lowering.'),kid:care('High in oxalate; take care with kidney stones.'),preg:care('Normal cooking amounts only.')},
  note:'Avoid extra amounts with gallbladder disease. Turmeric capsules have caused liver injury; this card is for kitchen use only.'},
 {id:'j-methi',ing:'methi',ph:'methi',en:'Soaked Fenugreek Seeds',hi:'Bhigi Methi Dana',
  why:'Methi is a traditional remedy for stiff, painful joints; early studies suggest an anti-inflammatory effect, but joint evidence is still thin.',
  how:['Soak the seeds in half a cup of water overnight.','In the morning, drink the water.','Chew the softened seeds thoroughly.'],
  amt:'1 teaspoon of seeds, once a day',slot:'Morning, empty stomach',when:'Morning, empty stomach',dur:'4–8 weeks',ev:'limited',
  w:{preg:avoid('Do not take in medicinal amounts in pregnancy.'),dia:care('Can lower sugar. With insulin or sulfonylureas, check sugars and tell your doctor.'),bleed:care('May add to bleeding risk.'),thy:care('Its fibre can block absorption: keep 4 hours from the thyroid tablet.')},
  note:'Take other medicines 2 hours apart. Avoid if allergic to chickpea or peanut. Can cause gas.'},
 {id:'j-ginger',ing:'ginger',ph:'ginger',en:'Fresh Ginger',hi:'Adrak',
  why:'Adrak has long been used to warm stiff joints, and ginger extracts have shown modest arthritis pain relief in trials.',
  how:['Grate a small piece of fresh ginger.','Simmer in one cup of water for 5–8 minutes.','Strain and sip warm, or add the ginger to sabzi and dal.'],
  amt:'A 1-inch piece (about 5 g), once a day',slot:'Mid-morning',when:'Mid-morning, or with food if it burns',dur:'4–8 weeks',ev:'limited',
  w:{bleed:care('May add to bleeding risk. Keep to food amounts.'),dia:care('May add a little to sugar lowering.'),preg:care('Small food amounts only; ask your obstetrician.')},note:'Can worsen heartburn in some people.'},
 {id:'j-walnut',ing:'walnut',ph:'walnut',en:'Walnuts',hi:'Akhrot',
  why:'Walnuts give plant omega-3 fat that supports a less inflammatory diet, though they are not a pain treatment on their own.',
  how:['Soak overnight if you find them easier to chew.','Eat whole, or grind into porridge for those with weak teeth.'],
  amt:'4–5 halves (2 whole walnuts), once a day',slot:'With breakfast',when:'With breakfast',dur:'8–12 weeks',ev:'limited',
  w:{kid:care('Contains phosphorus, potassium and oxalate. Check your allowance.')},note:'Do not use with a tree-nut allergy.'}
]},
{id:'bp',tab:'senior',icon:'❤️',ph:'coconut',n:'High Blood Pressure (DASH Kitchen)',pick:'Coconut Water · Lasun · Hibiscus · Banana/Papaya · Low-Salt Curd',
 doctor:'Never stop or reduce BP tablets on your own. A reading of 180/120 or higher with headache, chest pain, breathlessness, weakness or vision change is an emergency. Keep total salt under 1 level teaspoon a day, counting pickle, papad and namkeen.',
 r:[
 {id:'h-coconut',ing:'coconut',ph:'coconut',en:'Tender Coconut Water',hi:'Nariyal Pani',
  why:'This cooling drink is rich in potassium, which helps balance salt and can modestly support healthy blood pressure.',
  how:['Choose a fresh tender coconut.','Drink soon after opening; do not add salt or sugar.'],
  amt:'1 small glass (200 ml), once a day',slot:'Mid-morning',when:'Mid-morning',dur:'4–6 weeks, with less salt',ev:'limited',
  w:{kid:avoid('High potassium can be dangerous in kidney disease.'),bp:avoid('With ACE inhibitors, ARBs or spironolactone, potassium can rise. Use only if your doctor has checked your potassium.'),dia:care('Has natural sugar; count it and check readings.')}},
 {id:'h-garlic',ing:'garlic',ph:'garlic',en:'Garlic',hi:'Lasun / Lehsun',
  why:'A kitchen heart remedy that, in trials mostly of garlic preparations, lowered blood pressure by a few points in people with high readings.',
  how:['Crush one small clove.','Leave it for 10 minutes so its active compound forms.','Mix into dal, chutney or curd rather than swallowing it dry.'],
  amt:'1 small clove, once a day',slot:'With lunch',when:'With lunch',dur:'8–12 weeks',ev:'some',
  w:{bleed:care('Adds to bleeding risk. Food amounts only, and tell your surgeon before any operation.'),bp:care('May add to your tablets; check for dizziness or low readings.')},note:'Raw garlic can irritate the stomach.'},
 {id:'h-hibiscus',ing:'hibiscus',ph:'hibiscus',en:'Red Hibiscus (Roselle) Tea',hi:'Lal Ambari / “Gudhal” tea',
  why:'Tea made from red roselle hibiscus has lowered blood pressure by several points in clinical trials.',
  how:['Use dried roselle calyces sold as hibiscus tea, not flowers from a garden gudhal plant.','Steep 1 teaspoon in a cup of hot water for 5–8 minutes.','Strain and drink without added sugar.'],
  amt:'1 cup, once a day',slot:'Evening snack',when:'Late afternoon',dur:'4–6 weeks',ev:'some',
  w:{preg:avoid('Not advised in pregnancy or while trying to conceive.'),bp:avoid('Adds to BP tablets and can drop pressure too low. Only with your doctor’s agreement.'),kid:care('Ask your kidney team first.'),dia:care('May add a little to sugar lowering.')},note:'Rinse the mouth afterwards; it is acidic.'},
 {id:'h-banana',ing:'banana',ph:'banana',en:'Banana or Ripe Papaya',hi:'Kela / Pakka Papita',
  why:'These everyday fruits give potassium and fibre, central to the DASH eating pattern proven to lower blood pressure.',
  how:['Take one small banana, or cut a bowl of fully ripe papaya.','Eat the whole fruit rather than juicing it.'],
  amt:'1 small banana OR 1 katori of papaya, once a day',slot:'Mid-morning',when:'Mid-morning',dur:'4–8 weeks as part of the DASH pattern',ev:'some',
  w:{kid:avoid('Potassium may be restricted. Do not add without your kidney team.'),bp:care('With ACE inhibitors, ARBs or spironolactone, have your potassium checked.'),dia:care('Count the portion; papaya or half a banana with a few nuts.'),preg:care('Papaya must be fully ripe; avoid raw or semi-ripe papaya.')}},
 {id:'h-curd',ing:'curd',ph:'curd',en:'Low-Salt Curd',hi:'Bina Namak Dahi',
  why:'Low-fat dairy is a core part of the DASH diet, giving calcium, potassium and protein without much salt.',
  how:['Use plain curd made from toned or low-fat milk.','Flavour with roasted jeera, mint or cucumber instead of salt.'],
  amt:'1 katori (about 150 g), once a day',slot:'With lunch',when:'With lunch',dur:'4–8 weeks as part of the DASH pattern',ev:'some',
  w:{kid:care('Dairy adds phosphorus and potassium. Check your allowance.'),thy:care('Eat at least 4 hours away from your thyroid tablet.'),preg:care('Use curd made from pasteurised or well-boiled milk.')}}
]},
{id:'sugar',tab:'senior',icon:'🩸',ph:'methi',n:'Blood Sugar & Diabetes Control',pick:'Methi · Dalchini · Jamun/Amla · Ragi & Jowar',
 doctor:'Keep your diabetes medicines and check HbA1c every 3 months while changing your diet. Sweating, shakiness or confusion can mean low sugar: take fast sugar and get help. Very high thirst, vomiting or drowsiness is urgent.',
 r:[
 {id:'s-methi',ing:'methi',ph:'methi',en:'Soaked Fenugreek Seeds',hi:'Bhigi Methi Dana',
  why:'The soluble fibre in methi slows sugar absorption; small studies show lower fasting sugar, mostly at larger doses than this gentle start.',
  how:['Soak the seeds in half a cup of water overnight.','Drink the water in the morning.','Chew the seeds well, then wait 30 minutes before breakfast.'],
  amt:'1 teaspoon of seeds, once a day',slot:'Morning, empty stomach',when:'Morning, empty stomach',dur:'8–12 weeks, then check HbA1c',ev:'limited',
  w:{dia:care('Can add to your medicine and cause low sugar, especially with insulin or sulfonylureas. Monitor and tell your doctor.'),preg:avoid('Do not take in medicinal amounts in pregnancy.'),bleed:care('May add to bleeding risk.'),thy:care('Its fibre can block absorption: keep 4 hours from the thyroid tablet.')},
  note:'Take other medicines 2 hours apart. Avoid if allergic to chickpea or peanut.'},
 {id:'s-dalchini',ing:'dalchini',ph:'cinnamon',en:'Cinnamon',hi:'Dalchini (prefer Ceylon)',
  why:'A warming spice that has lowered fasting sugar slightly in some studies, but results are inconsistent.',
  how:['Prefer thin, layered Ceylon cinnamon; the common thick bark (cassia) has much more coumarin, which can harm the liver.','Sprinkle the powder on porridge or curd, or simmer in water.'],
  amt:'A quarter teaspoon, once a day (do not exceed)',slot:'With breakfast',when:'With breakfast',dur:'8–12 weeks',ev:'limited',
  w:{dia:care('May add to your sugar medicine. Check readings.'),bleed:care('Avoid extra amounts; cassia can affect warfarin through the liver.'),preg:care('Normal cooking amounts only.')},note:'Avoid extra cinnamon if you have liver disease.'},
 {id:'s-jamun',ing:'amla',ph:'jamun',en:'Java Plum or Indian Gooseberry',hi:'Jamun / Amla',
  why:'Both sour fruits are traditional “sugar” foods with fibre and polyphenols; early studies are encouraging but small.',
  how:['In season, eat fresh jamun; otherwise take one fresh amla.','Avoid sweetened juice, murabba and candy.'],
  amt:'6–8 jamun OR 1 amla, once a day',slot:'Mid-morning',when:'Between meals',dur:'8–12 weeks',ev:'limited',
  w:{dia:care('May add a little to sugar lowering.'),kid:care('Amla is high in vitamin C and oxalate; take care with stones or kidney disease.'),bleed:care('Amla may add slightly to bleeding risk.')}},
 {id:'s-millet',ing:'ragi',ph:'jowar',en:'Finger Millet & Sorghum',hi:'Ragi & Jowar',
  why:'Whole millet rotis give more fibre than refined flour or white rice, which can soften the sugar rise when they replace them.',
  how:['Knead jowar or ragi flour with warm water.','Pat out a roti and cook on a hot tawa.','Eat with dal and a large helping of vegetables.'],
  amt:'1 medium roti, in place of 1 wheat roti or a katori of rice',slot:'With lunch',when:'With lunch',dur:'8–12 weeks',ev:'limited',
  w:{dia:care('Still a starch: swap, do not add. Check your after-meal sugar.'),kid:care('Millets carry phosphorus and potassium. Ask your kidney team.'),thy:care('Keep high-fibre meals 4 hours from your thyroid tablet.')}}
]},
{id:'gut',tab:'adult',icon:'🔥',ph:'ajwain',n:'Acidity, Gas & Constipation',pick:'Ajwain + Black Salt · Jeera Chaas · Papaya · Moong Dal',
 doctor:'See a doctor for black or bloody stool, weight loss, trouble swallowing, repeated vomiting, a new change in bowel habit after age 50, or symptoms lasting over 2 weeks. Chest pain is not always “gas”: get emergency care.',
 r:[
 {id:'g-ajwain',ing:'ajwain',ph:'ajwain',en:'Carom Seed + Black Salt Water',hi:'Ajwain + Kala Namak Pani',
  why:'The household answer to gas: ajwain’s aromatic oil may relax the gut and ease bloating, although human studies are few.',
  how:['Simmer the ajwain in one cup of water for 5 minutes.','Strain, add the pinch of black salt and sip warm.'],
  amt:'Half a teaspoon of ajwain + a small pinch of black salt, at most once a day',slot:'Only when needed',when:'After a heavy meal, when gassy',dur:'Relief within an hour or so; not for daily long-term use',ev:'limited',
  w:{bp:care('Black salt is still salt. Leave it out.'),kid:care('Leave out the salt.'),preg:avoid('Avoid ajwain drinks in pregnancy.'),bleed:care('May affect clotting; occasional small amounts only.')},note:'Does not treat true acid reflux; stop if burning gets worse.'},
 {id:'g-chaas',ing:'chaas',ph:'chaas',en:'Roasted Cumin Buttermilk',hi:'Bhuna Jeera Chaas',
  why:'Chaas with roasted jeera is a cooling, light drink that can aid digestion and supplies friendly bacteria.',
  how:['Whisk 3 tablespoons of curd into a glass of water.','Add the roasted, crushed jeera and a few mint leaves.','Add little or no salt.'],
  amt:'1 glass with half a teaspoon of jeera, once a day',slot:'With lunch',when:'With or after lunch',dur:'1–2 weeks',ev:'limited',
  w:{bp:care('Make it without salt.'),kid:care('Counts towards fluid, phosphorus and potassium limits.'),thy:care('Keep dairy 4 hours from your thyroid tablet.'),preg:care('Use pasteurised or well-boiled milk curd.')}},
 {id:'g-papaya',ing:'banana',ph:'papaya',en:'Ripe Papaya',hi:'Pakka Papita',
  why:'Its fibre and water help soften stool, which is why it is the usual home fruit for sluggish bowels.',
  how:['Use only fully ripe, orange papaya.','Cut into cubes and eat plain, with a squeeze of lemon if you like.'],
  amt:'1 katori (about 150 g), once a day',slot:'Mid-morning',when:'Morning or mid-morning',dur:'3–7 days for regularity',ev:'limited',
  w:{preg:care('Fully ripe only; avoid raw or semi-ripe papaya.'),kid:care('Contains potassium. Check your allowance.'),dia:care('Count the portion.'),bp:care('With ACE inhibitors, ARBs or spironolactone, have your potassium checked.')}},
 {id:'g-moong',ing:'moong',ph:'khichdi',en:'Soft Split Green Gram',hi:'Moong Dal / Khichdi',
  why:'Well-cooked moong dal is gentle on an upset stomach and gives easy protein and some fibre.',
  how:['Rinse and soak dal (with rice for khichdi) for 20 minutes.','Cook until very soft with haldi, jeera and a pinch of hing.','Keep chilli and ghee light.'],
  amt:'1 katori of dal or 1 bowl of khichdi, once a day',slot:'With dinner',when:'Lunch or an early dinner',dur:'A few days to settle; fine as everyday food',ev:'limited',
  w:{kid:care('Protein and potassium may be limited. Check your allowance.'),dia:care('In khichdi, use more dal than rice.')}}
]},
{id:'iron',tab:'adult',icon:'⚡',ph:'amla',n:'Fatigue, Low Iron & Immunity',pick:'Amla + Dates/Jaggery · Palak/Moringa · Almonds & Raisins',
 doctor:'Get haemoglobin, ferritin, B12, vitamin D and thyroid tests: food alone rarely corrects true iron deficiency, and the cause must be found. Heavy periods, black stool, weight loss or breathlessness need a doctor. Keep tea and coffee an hour away from iron-rich meals.',
 r:[
 {id:'i-amla',ing:'amla',ph:'amla',en:'Gooseberry + Dates or Jaggery',hi:'Amla + Khajoor / Gur',
  why:'Amla’s vitamin C helps you absorb iron from plant foods, while dates or gur add a little iron and quick energy.',
  how:['Chop one fresh amla (or use 1 teaspoon of amla powder in water).','Eat with 2 dates or a small piece of gur.'],
  amt:'1 amla + 2 dates (or about 10 g gur), once a day',slot:'Mid-morning',when:'Mid-morning, or with an iron-rich meal',dur:'8–12 weeks, then recheck blood tests',ev:'limited',
  w:{dia:care('Skip the gur and take at most 1 date.'),kid:care('Dates and gur carry potassium; amla carries oxalate. Ask first.'),bleed:care('Amla may add slightly to bleeding risk.'),thy:care('Keep iron-containing foods 4 hours from your thyroid tablet.')}},
 {id:'i-greens',ing:'moringa',ph:'palak',en:'Spinach or Drumstick Leaves',hi:'Palak / Sahjan (Moringa)',
  why:'Dark greens supply iron and folate for making blood, and absorb better with lemon or tomato.',
  how:['Wash well and chop.','Cook lightly with garlic, jeera and tomato, or into dal.','Squeeze lemon over just before eating.'],
  amt:'1 katori cooked, 3–4 times a week',slot:'With lunch',when:'With lunch',dur:'8–12 weeks, then recheck blood tests',ev:'limited',
  w:{bleed:care('Rich in vitamin K. On warfarin, keep the amount the same each week and tell your INR clinic.'),kid:care('High in potassium and oxalate. Avoid with oxalate stones unless your doctor agrees.'),thy:care('Eat at least 4 hours away from your thyroid tablet.'),preg:care('Cooked leaves as food only; no moringa capsules or root.')}},
 {id:'i-almond',ing:'almond',ph:'almond',en:'Soaked Almonds & Raisins',hi:'Bhige Badam aur Kishmish',
  why:'A traditional morning tonic that adds vitamin E, magnesium, a little iron and steady energy.',
  how:['Soak almonds and raisins separately or together overnight.','Peel the almonds if you prefer.','Chew well in the morning.'],
  amt:'5 almonds + 10 raisins, once a day',slot:'Morning, empty stomach',when:'Morning',dur:'6–8 weeks',ev:'limited',
  w:{dia:care('Raisins are concentrated sugar: take 4–5 or skip them.'),kid:care('Contains potassium, phosphorus and oxalate.')},note:'Do not use with a nut allergy.'}
]},
{id:'sleep',tab:'adult',icon:'🌙',ph:'milk',n:'Stress, Anxiety & Poor Sleep',pick:'Jaiphal-Haldi Milk · Tulsi Tea · Almonds',
 doctor:'Talk to a doctor if poor sleep, worry or low mood lasts more than 2 weeks, or if you snore loudly and wake gasping. If you have thoughts of harming yourself, call your local emergency number or a crisis line now.',
 r:[
 {id:'z-milk',ing:'milk',ph:'milk',en:'Warm Nutmeg-Turmeric Milk',hi:'Jaiphal wala Haldi Doodh',
  why:'A warm, familiar bedtime drink helps the body wind down; the sleep evidence for these spices themselves is weak.',
  how:['Warm one cup of milk.','Stir in a quarter teaspoon of haldi and only a tiny pinch of nutmeg.','Do not add sugar. Sip 30–60 minutes before bed.'],
  amt:'1 cup with a tiny pinch of nutmeg (never more than that), once a night',slot:'Before bed',when:'30–60 minutes before bed',dur:'1–3 weeks, with a fixed bedtime',ev:'limited',
  w:{preg:care('Leave out the nutmeg.'),thy:care('Keep milk 4 hours from your thyroid tablet.'),bleed:care('Haldi may add to bleeding risk.'),kid:care('Milk counts towards fluid and phosphorus limits.')},
  note:'Too much nutmeg is poisonous. Do not combine extra nutmeg with sleeping pills.'},
 {id:'z-tulsi',ing:'tulsi',ph:'tulsi',en:'Holy Basil Tea',hi:'Tulsi Chai (bina patti)',
  why:'Tulsi is a household calming herb, and small studies suggest it may ease feelings of stress.',
  how:['Rinse 5–6 fresh leaves.','Steep in a cup of just-boiled water for 5 minutes, covered.','Drink without tea leaves, so it stays caffeine-free.'],
  amt:'1 cup, once a day',slot:'Evening snack',when:'Early evening',dur:'4–6 weeks',ev:'limited',
  w:{preg:avoid('Avoid in pregnancy or while trying to conceive.'),bleed:care('May add to bleeding risk.'),dia:care('May add to sugar lowering.'),thy:care('Animal studies suggest it may lower thyroid hormone; ask first.')}},
 {id:'z-almond',ing:'almond',ph:'almond',en:'Soaked Almonds',hi:'Bhige Badam',
  why:'Almonds give magnesium and a steadying bedtime-friendly snack, though they are not a sleep medicine.',
  how:['Soak overnight or for a few hours.','Peel if you like and chew well.'],
  amt:'5 almonds, once a day',slot:'Evening snack',when:'Early evening',dur:'3–4 weeks',ev:'limited',
  w:{kid:care('Contains potassium, phosphorus and oxalate.')},note:'Do not use with a nut allergy.'}
]}
];

/* Pre-diabetes uses the same kitchen foods as blood sugar, listed first under Everyday & Adult Health. */
(()=>{const src=COND.find(c=>c.id==='sugar');COND.splice(COND.findIndex(c=>c.tab==='adult'),0,{id:'prediab',tab:'adult',icon:'🔁',ph:'jowar',n:'Pre-diabetes',pick:'Methi · Dalchini · Jamun/Amla · Millets',
 doctor:'Confirm with HbA1c or fasting sugar and recheck every 6–12 months. Food helps most alongside weight loss and daily activity: see the Diabetes Reversal Programme.',
 r:src.r.map(r=>Object.assign({},r,{id:'p'+r.id}))})})();

const TABS=[['senior','👵 For Parents & Seniors'],['adult','🧑 Everyday & Adult Health']];
const ALL={};COND.forEach(c=>c.r.forEach(r=>{r.c=c;ALL[r.id]=r}));

/* ---------- storage ---------- */
const mem={};
const get=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):(k in mem?mem[k]:d)}catch(e){return k in mem?mem[k]:d}};
const set=(k,v)=>{mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const PLAN='nha:kitchen',TICK='nha:kitchen:ticks',CHK='nha:kitchen:checks';
const planIds=()=>{const a=get(PLAN,[]);return Array.isArray(a)?a.filter(id=>ALL[id]):[]};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

/* Thyroid, pregnancy and BP are optional highlights here; the other four come from the shared safety check. */
const OWN=['thy','preg','bp'],FROM={thin:'bleed',dm:'dia',ckd:'kid',nut:'nut'};
const own=new Set((get(CHK,[])||[]).filter(k=>OWN.includes(k)));
let sel=new Set();
const sync=()=>{sel=new Set([...own,...Object.keys(FROM).filter(k=>window.Safe&&Safe.has(k)).map(k=>FROM[k])])};
/* Automatic swaps by remedy. Kidney rules win over allergy, then diabetes medicines, then blood thinners. */
const SWAPS={
 'b-ragi':{ckd:'aRice'},'b-til':{ckd:'aAsk',nut:'aProt'},'b-makhana':{ckd:'aSnack',nut:'aProt'},'b-moringa':{ckd:'aVeg'},'b-curd':{ckd:'aSmallPro'},
 'j-haldi':{ckd:'aCook',thin:'aCook'},'j-methi':{ckd:'aAsk',nut:'aNoSeed',dm:'aWater',thin:'aWater'},'j-ginger':{ckd:'aCook',thin:'aCook'},'j-walnut':{ckd:'aSnack',nut:'aProt'},
 'h-coconut':{ckd:'aDrink'},'h-garlic':{thin:'aCook'},'h-hibiscus':{ckd:'aDrink'},'h-banana':{ckd:'aFruit'},'h-curd':{ckd:'aSmallPro'},
 's-methi':{ckd:'aAsk',nut:'aNoSeed',dm:'aWater',thin:'aWater'},'s-dalchini':{ckd:'aCook',dm:'aCook',thin:'aCook'},'s-jamun':{ckd:'aFruit'},'s-millet':{ckd:'aRice'},
 'g-ajwain':{ckd:'aAsk',thin:'aCook'},'g-chaas':{ckd:'aDrink'},'g-papaya':{ckd:'aFruit'},'g-moong':{ckd:'aSmallPro'},
 'i-amla':{ckd:'aFruit',dm:'aAmla'},'i-greens':{ckd:'aVeg'},'i-almond':{ckd:'aSnack',nut:'aProt'},
 'z-milk':{ckd:'aDrink',nut:'aPlainMilk',thin:'aCook'},'z-tulsi':{ckd:'aDrink',thin:'aDrink'},'z-almond':{ckd:'aSnack',nut:'aProt'}};
function swapOf(r){
 const t=SWAPS[r.id.replace(/^ps-/,'s-')];if(!t||!window.Safe)return null;
 const k=['ckd','nut','dm','thin'].find(k=>t[k]&&Safe.has(k));
 if(!k)return null;
 const badge=t[k]==='aCook'?'bPinch':{ckd:'bKidney',nut:'bNut',dm:'bSugar',thin:'bBleed'}[k];
 return {text:WL_S[t[k]][0],badge:WL_S[badge][0]};
}
const swapHTML=s=>`<p><span class="inline-block px-3 py-1 rounded-full bg-[#8c2318] text-white text-sm font-bold">${s.badge}</span></p><p class="kg-why"><b>${WL_S.instead[0]}</b> <span>${esc(s.text)}</span></p>`;
let hide=false,tab='senior',cur=null;

const flags=r=>[...sel].filter(k=>r.w[k]);
const blocked=r=>flags(r).some(k=>r.w[k][0]==='avoid');

/* ---------- view ---------- */
const photo=(key,cls,credit)=>{
 if(key==='ajwain')return `<figure class="kg-ph ${cls}"><img src="images/guide/ajwain.webp" alt="" loading="lazy" decoding="async">${credit?'<figcaption><span>Photo provided by the site author</span></figcaption>':''}</figure>`;
 const p=PH[key];if(!p)return `<figure class="kg-ph kg-noph ${cls}" aria-hidden="true">🌿</figure>`;const file=encodeURIComponent(p[0]);
 return `<figure class="kg-ph ${cls}"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=500" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">${credit?`<figcaption><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p[0].replace(/ /g,'_'))}" target="_blank" rel="noopener">Photo: ${p[1]} · ${p[2]}</a></figcaption>`:''}</figure>`};

function drawTabs(){
 $('#kgTabs').innerHTML=TABS.map(([k,l])=>`<button type="button" role="tab" id="kgTab-${k}" aria-selected="${tab===k}" aria-controls="kgConds" class="kg-tab ${tab===k?'on':''}" data-kgtab="${k}">${l}</button>`).join('');
 $('#kgConds').setAttribute('aria-labelledby','kgTab-'+tab);
 $('#kgConds').innerHTML=COND.filter(c=>c.tab===tab).map(c=>`<button type="button" class="kg-cond ${cur===c.id?'on':''}" data-kgcond="${c.id}" aria-pressed="${cur===c.id}">${photo(c.ph,'kg-cph')}<span class="kg-ct"><span aria-hidden="true">${c.icon}</span> ${esc(c.n)}</span><span class="kg-cs">${esc(c.pick)}</span></button>`).join('');
}
function drawChecks(){
 $('#kgChecks').innerHTML=Object.entries(CHECKS).filter(([k])=>OWN.includes(k)).map(([k,l])=>`<button type="button" class="pill-btn ${sel.has(k)?'on':''}" data-kgchk="${k}" aria-pressed="${sel.has(k)}">${l}</button>`).join('');
}
function addBtn(r){
 const ids=planIds();
 if(swapOf(r)&&!ids.includes(r.id))return '';
 if(ids.includes(r.id))return `<button type="button" class="kg-add added" data-kgremove="${r.id}">✓ In My Plan · tap to remove</button>`;
 if(blocked(r))return `<button type="button" class="kg-add" disabled>Not advised with your selection</button>`;
 const same=ids.map(i=>ALL[i]).find(x=>x.ing===r.ing);
 if(same)return `<button type="button" class="kg-add" disabled><span>Similar food already in My Plan</span> (<span>${esc(same.hi)}</span>)</button>`;
 return `<button type="button" class="kg-add" data-kgadd="${r.id}">+ Add to My Plan</button>`;
}
function safety(r){
 const mine=flags(r),rest=Object.keys(CHECKS).filter(k=>r.w[k]&&!sel.has(k));
 const row=k=>`<li class="${r.w[k][0]==='avoid'?'kg-av':''}"><b>${r.w[k][0]==='avoid'?'<span>⛔ Avoid</span> · ':''}<span>${CHECKS[k]}</span>:</b> <span>${esc(r.w[k][1])}</span></li>`;
 return `<div class="kg-safe"><div class="kg-h">Safety &amp; medicine check</div>
 ${mine.length?`<ul class="kg-mine">${mine.map(row).join('')}</ul>`:sel.size?'<p class="kg-ok">No listed caution for your selection. That is not a guarantee of safety.</p>':''}
 ${r.note?`<p>${esc(r.note)}</p>`:''}
 ${rest.length?`<details><summary><span>${mine.length?'Other cautions':'Check first if you have'}</span>: ${rest.map(k=>`<span>${CHECKS[k]}</span>`).join(', ')}</summary><ul>${rest.map(row).join('')}</ul></details>`:''}</div>`;
}
function card(r){
 const s=swapOf(r);
 if(s)return `<article class="kg-card kg-flag" id="kg-${r.id}">
 <div class="kg-body">
  <h3>${esc(r.en)} <span>/ ${esc(r.hi)}</span></h3>
  ${swapHTML(s)}
  ${safety(r)}
  ${addBtn(r)}
 </div></article>`;
 const f=flags(r);
 return `<article class="kg-card ${f.length?(blocked(r)?'kg-block':'kg-flag'):''}" id="kg-${r.id}">
 ${photo(r.ph,'kg-rph',true)}
 <div class="kg-body">
  <h3>${esc(r.en)} <span>/ ${esc(r.hi)}</span></h3>
  <div>${evBadge(r.ev)}</div>
  <p class="kg-why"><b>Why it helps:</b> ${esc(r.why)}</p>
  <dl class="kg-facts"><div><dt>🥄 How much, how often</dt><dd>${esc(r.amt)}</dd></div><div><dt>🕒 Best time</dt><dd>${esc(r.when)}</dd></div><div><dt>📅 Give it</dt><dd>${esc(r.dur)}</dd></div></dl>
  <div class="kg-h">How to prepare &amp; eat</div><ol>${r.how.map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
  ${safety(r)}
  ${addBtn(r)}
 </div></article>`;
}
function drawRemedies(){
 const box=$('#kgStep2');
 const c=COND.find(x=>x.id===cur);
 if(!c){box.innerHTML='<p class="kg-hint">👆 Tap a condition above to see its kitchen remedies.</p>';return}
 const list=hide?c.r.filter(r=>!flags(r).length):c.r,n=c.r.filter(r=>flags(r).length).length;
 if(!window.Safe||!Safe.ready()){box.innerHTML=`<h2 class="kg-title" tabindex="-1" id="kgTitle"><span aria-hidden="true">${c.icon}</span> <span>${esc(c.n)}</span></h2><p class="kg-doc"><b>🩺 See a doctor:</b> ${esc(c.doctor)} <a class="underline font-semibold" href="#get-help">Get help now</a></p>${window.Safe?Safe.gate():''}`;return}
 box.innerHTML=`${Safe.gate()}<h2 class="kg-title" tabindex="-1" id="kgTitle"><span aria-hidden="true">${c.icon}</span> <span>Step 2: Kitchen protocol for</span> <span>${esc(c.n)}</span></h2>
 <p class="kg-doc"><b>🩺 See a doctor:</b> ${esc(c.doctor)} <a class="underline font-semibold" href="#get-help">Get help now</a></p>
 <p class="kg-sum" aria-live="polite">${sel.size?`<span>${n} of ${c.r.length} remedies carry a caution for your selection.</span>${hide&&n?' <span>They are hidden.</span>':''}`:'<span>Choose any that apply in the safety check above to highlight your warnings.</span>'} <span>You do not need all of them: start with one or two.</span></p>
 <div class="kg-grid">${list.map(card).join('')||'<p class="kg-hint">Every remedy here carries a caution for your selection. Please speak to your doctor or dietitian.</p>'}</div>`;
}

/* ---------- My Plan panel ---------- */
function drawPlan(){
 const box=$('#kgPlan');if(!box)return;
 const ids=planIds(),t=get(TICK,{}),done=t.date===today()?t.done||{}:{};
 const bar=$('#kgBar');
 if(bar)bar.innerHTML=ids.length?`<a href="#plan" class="kg-go">📋 My Plan has ${ids.length} kitchen remed${ids.length===1?'y':'ies'} →</a>`:'';
 if(!ids.length){box.innerHTML=`<div class="card p-5 mb-6"><h2 class="text-2xl font-bold text-obsidian-900">My Kitchen Remedies</h2><p class="text-sm text-stone-700 mt-1">Nothing added yet. Pick a condition in the <a class="underline font-semibold" href="#guide">Condition Guide</a> and press “+ Add to My Plan”.</p></div>`;return}
 if(!window.Safe||!Safe.ready()){box.innerHTML=`<div class="card p-5 mb-6"><h2 class="text-2xl font-bold text-obsidian-900">My Kitchen Remedies</h2>${window.Safe?Safe.gate():''}</div>`;return}
 const groups=SLOTS.map(s=>[s,ids.map(i=>ALL[i]).filter(r=>r.slot===s)]).filter(g=>g[1].length);
 box.innerHTML=`<div class="card p-5 mb-6 kg-planbox"><div class="flex flex-wrap items-center justify-between gap-2"><h2 class="text-2xl font-bold text-obsidian-900">My Kitchen Remedies · today</h2><div class="flex gap-2 no-print"><a class="pill-btn" href="#guide">+ Add more</a><button type="button" class="pill-btn" data-kgprint>🖨 Print</button></div></div>
 <p class="text-xs text-stone-600 mt-1">Saved only in this browser. Ticks reset each day. Show this list to your doctor or pharmacist.</p>
 ${groups.map(([s,rs])=>`<h3 class="kg-slot">${s}</h3><ul>${rs.map(r=>{const s=swapOf(r);return s?`<li class="kg-item kg-block"><div><b><span>${esc(r.en)}</span> <span>/ ${esc(r.hi)}</span></b>${swapHTML(s)}</div><button type="button" class="pill-btn no-print" data-kgremove="${r.id}" aria-label="Remove">Remove</button></li>`:`<li class="kg-item ${blocked(r)?'kg-block':''}"><label><input type="checkbox" data-kgtick="${r.id}" ${done[r.id]?'checked':''}><span><b><span>${esc(r.en)}</span> <span>/ ${esc(r.hi)}</span></b><br><span>${esc(r.amt)}</span><br><span class="kg-for"><span>For</span> <span>${esc(r.c.n)}</span> · <span>${esc(r.dur)}</span></span>${flags(r).map(k=>`<br><span class="kg-warn">⚠ <span>${CHECKS[k]}</span>: <span>${esc(r.w[k][1])}</span></span>`).join('')}</span></label><button type="button" class="pill-btn no-print" data-kgremove="${r.id}" aria-label="Remove">Remove</button></li>`}).join('')}</ul>`).join('')}</div>`;
}

function redraw(){sync();drawTabs();drawChecks();drawRemedies();drawPlan()}

/* Redrawing replaces the buttons, so put keyboard focus back on the one that was used. */
function keepFocus(q){redraw();const el=q&&document.querySelector(q);if(el)el.focus({preventScroll:true})}

document.addEventListener('click',e=>{
 const b=e.target.closest('[data-kgtab],[data-kgcond],[data-kgchk],[data-kgadd],[data-kgremove],[data-kgprint]');
 if(!b)return;const d=b.dataset;
 if(d.kgtab){tab=d.kgtab;cur=null;keepFocus(`[data-kgtab="${tab}"]`)}
 else if(d.kgcond){cur=d.kgcond;redraw();const h=$('#kgTitle');h.focus({preventScroll:true});h.scrollIntoView({behavior:'smooth',block:'start'})}
 else if(d.kgchk){own.has(d.kgchk)?own.delete(d.kgchk):own.add(d.kgchk);set(CHK,[...own]);keepFocus(`[data-kgchk="${d.kgchk}"]`)}
 else if(d.kgadd){const r=ALL[d.kgadd],ids=planIds();if(!blocked(r)&&!ids.some(i=>ALL[i].ing===r.ing)){ids.push(r.id);set(PLAN,ids)}keepFocus(`[data-kgremove="${r.id}"]`)}
 else if(d.kgremove){set(PLAN,planIds().filter(i=>i!==d.kgremove));keepFocus(`[data-kgadd="${d.kgremove}"]`)}
 else window.print();
});
document.addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='kgHide'){hide=el.checked;drawRemedies()}
 else if(el.dataset&&el.dataset.kgtick){const t=get(TICK,{}),done=t.date===today()?t.done||{}:{};done[el.dataset.kgtick]=el.checked;set(TICK,{date:today(),done})}
});
window.addEventListener('hashchange',()=>{sync();drawPlan()});
document.addEventListener('safety-change',redraw);

/* lets the translation checks reach every string the guide can show */
window.kgData={COND,CHECKS,SLOTS,TABS};

/* home search box: open the matching condition, if the guide has one */
window.kgSearch=q=>{
 const words=[q,...q.split(/\s+/).filter(w=>w.length>2&&!['care','pain','for','and','the','high','low'].includes(w))];
 const tr=s=>window.I18N&&I18N.has(s)||'';
 const text=[c=>c.n+' '+c.id+' '+tr(c.n),c=>c.pick+' '+tr(c.pick),c=>c.r.map(r=>[r.en,r.hi,tr(r.en),tr('/ '+r.hi)].join(' ')).join(' ')];
 for(const w of words)for(const t of text){
  const c=COND.find(x=>new RegExp((/^[a-z]/i.test(w)?'\\b':'')+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i').test(t(x)));
  if(c){tab=c.tab;cur=c.id;redraw();location.hash='guide';setTimeout(()=>{const h=$('#kgTitle');if(h)h.scrollIntoView()},80);return true}
 }
 return false;
};

/* "Condition Library" cards link here with data-kgopen */
document.addEventListener('click',e=>{const a=e.target.closest('[data-kgopen]');if(!a)return;const c=COND.find(x=>x.id===a.dataset.kgopen);if(!c)return;tab=c.tab;cur=c.id;redraw();setTimeout(()=>{const h=$('#kgTitle');if(h)h.scrollIntoView()},60)});

redraw();
})();
