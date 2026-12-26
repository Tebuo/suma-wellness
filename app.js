/* SUMA WELLNESS — shared navigation, product catalogue and cart */
const WHATSAPP_NUMBER = "256774809650";
// Prices are stored in KES as the editable master price. Display currency can be changed by customers.
const EXCHANGE_RATES = { USD_PER_KES: 1 / 135, UGX_PER_KES: 25.5 }; // Reference rates: 13 Nov 2026
const CURRENCY_KEY = "sumaWellnessCurrency";
let selectedCurrency = localStorage.getItem(CURRENCY_KEY) || "UGX";
const money = value => {
  const amount = Number(value) || 0;
  if (selectedCurrency === "USD") return `$${(amount * EXCHANGE_RATES.USD_PER_KES).toLocaleString("en-US", {minimumFractionDigits:2, maximumFractionDigits:2})}`;
  return `USh ${(amount * EXCHANGE_RATES.UGX_PER_KES).toLocaleString("en-UG", {maximumFractionDigits:0})}`;
};

const PRODUCTS = [
  {
    "id": "facial-cleanser",
    "name": "Youth Refreshing Facial Cleanser",
    "category": "beauty",
    "price": 3861,
    "description": "A daily facial cleanser formulated with niacinamide to cleanse while helping maintain the skin’s moisture balance.",
    "ingredients": "Niacinamide; other ingredients not listed in the supplied notes.",
    "benefits": [
      "Helps maintain skin hydration and natural moisture balance",
      "Supports a refreshed, brighter-looking complexion",
      "support for skin elasticity and a more even-looking tone"
    ],
    "usage": "Apply a small amount to the palm and lather with warm water. Gently massage over the skin, then rinse thoroughly. Use in the morning or evening as needed.",
    "package": "100 ml",
    "cautions": "For external use only. Avoid wounded skin and contact with eyes. Stop use if discomfort or an allergic reaction occurs. Keep out of reach of children.",
    "details": "Refer to Liposome Chain Technology and skin-conditioning benefits.",
    "image": "images/facial-cleanser.webp"
  },
  {
    "id": "essence-toner",
    "name": "Youth Essence Toner",
    "category": "beauty",
    "price": 4739,
    "description": "A hydrating toner formulated with Sodium Hyaluronate and Astaxanthin to help leave skin feeling soft, supple and moisturised.",
    "ingredients": "Sodium Hyaluronate; Astaxanthin.",
    "benefits": [
      "Helps hydrate and soften the skin",
      "Supports a firmer, more supple feel",
      "Provides antioxidant support and improved-looking skin tone"
    ],
    "usage": "Apply a small amount to the palm and gently spread over the face and neck. Massage until absorbed. Use morning and night as needed.",
    "package": "80 ml",
    "cautions": "For external use only. Avoid wounded skin and contact with eyes. Stop use if discomfort or an allergic reaction occurs. Keep out of reach of children.",
    "details": "Refer to Liposome Chain Technology and skin-conditioning benefits.",
    "image": "images/essence-toner.jpg"
  },
  {
    "id": "facial-mask",
    "name": "Youth Essence Facial Mask",
    "category": "beauty",
    "price": 3159,
    "description": "A sheet mask formulated with Niacinamide and Sodium Hyaluronate to provide moisture and support a refreshed-looking complexion.",
    "ingredients": "Niacinamide; Sodium Hyaluronate.",
    "benefits": [
      "Helps improve skin hydration",
      "Supports a smoother, firmer-looking appearance",
      "Helps improve the appearance of skin tone and dryness-related fine lines"
    ],
    "usage": "Place the sheet mask on a clean face and adjust evenly. Leave on for 15–20 minutes, remove, then massage remaining essence until absorbed. Rinse with water as directed.",
    "package": "30 ml",
    "cautions": "For external use only. Avoid wounded skin and contact with eyes. Stop use if discomfort or an allergic reaction occurs. Keep out of reach of children.",
    "details": "",
    "image": "images/facial-mask.webp"
  },
  {
    "id": "facial-cream",
    "name": "Youth Essence Facial Cream",
    "category": "beauty",
    "price": 5967,
    "description": "A moisturising facial cream formulated to hydrate and support a smoother, more youthful-looking complexion.",
    "ingredients": "Rhodiola Rosea; Sodium Hyaluronate; Hydrolyzed Yeast Protein. ",
    "benefits": [
      "Helps moisturise and improve skin hydration",
      "Supports skin firmness and elasticity",
      "Provides support for the appearance of uneven tone and visible signs of ageing"
    ],
    "usage": "Apply morning and evening as the final step of the skincare routine. Dot two pearl-sized amounts evenly over the face and smooth gently.",
    "package": "50 g",
    "cautions": "For external use only. Avoid wounded skin and contact with eyes. Stop use if discomfort or an allergic reaction occurs. Keep out of reach of children.",
    "details": "",
    "image": "images/facial-cream.webp"
  },
  {
    "id": "anatic-soap",
    "name": "Anatic TM Herbal Essence Soap",
    "category": "living",
    "price": 386,
    "description": "A cleansing soap with a sandalwood fragrance and botanical extracts, presented for everyday skin cleansing.",
    "ingredients": "Wild honey; green tea extract; grapefruit extract; sandalwood fragrance.",
    "benefits": [
      "Cleanses the skin",
      "Honey and botanical extracts are designed to help moisturise and provide antioxidant support",
      "Designed for a gentle daily skincare routine"
    ],
    "usage": "Wet the skin, work the soap into a lather, cleanse gently and rinse thoroughly.",
    "package": "Not specified in the supplied product information.",
    "cautions": "For external use only. Stop use if irritation occurs. Avoid contact with eyes.",
    "details": "",
    "image": "images/anatic-soap.jpg"
  },
  {
    "id": "dr-ts-toothpaste",
    "name": "Dr. Ts Toothpaste",
    "category": "living",
    "price": 966,
    "description": "A daily toothpaste formulated for cleaning teeth and freshening breath.",
    "ingredients": "Cleaning factor; green herbal factor; ginseng essence.",
    "benefits": [
      "Supports daily tooth cleaning",
      "Helps freshen breath",
      "Provides oral-care support for teeth and gums"
    ],
    "usage": "Brush as directed on the product label. Do not swallow. Ask a dental professional about use by young children.",
    "package": "Not specified in the supplied product information.",
    "cautions": "Keep out of reach of young children. Use under adult supervision for children and follow the product label.",
    "details": "",
    "image": "images/dr-ts-toothpaste.jpg"
  },
  {
    "id": "coolroll-dozen",
    "name": "CoolRoll (Dozen Pack)",
    "category": "living",
    "price": 2106,
    "description": "A cooling topical product supplied as a dozen pack. The supplied notes describe cooling and soothing use.",
    "ingredients": "Menthol crystals; methyl salicylate; camphor; eucalyptus oil; essence oil.",
    "benefits": [
      "Provides a cooling sensation",
      "Provides temporary soothing comfort for minor aches and sensations associated with congestion"
    ],
    "usage": "Use externally or inhale only as directed on the product label. Do not apply near eyes, nostrils, mucous membranes or broken skin.",
    "package": "Dozen pack.",
    "cautions": "For external use only unless the label specifically directs otherwise. Keep away from children. Avoid eyes, broken skin and sensitive areas. Stop use if irritation occurs.",
    "details": "",
    "image": "images/coolroll-dozen.jpg"
  },
  {
    "id": "femicare-cleanser",
    "name": "Femicare Feminine Cleanser",
    "category": "living",
    "price": 1931,
    "description": "A feminine hygiene cleanser intended for external intimate-area cleansing and freshness.",
    "ingredients": "Rejuvenating minerals; plant-derived natural essential oils; multiple vitamins; amino acids; vegetable antioxidants.",
    "benefits": [
      "Designed to cleanse the external intimate area",
      "Provides freshness and comfort support"
    ],
    "usage": "Use externally only and follow the directions on the product label. Do not douche or use internally.",
    "package": "Not specified in the supplied product information.",
    "cautions": "External use only. It does not treat vaginal infections. Seek medical advice for unusual discharge, odour, itching, pain or persistent symptoms. Stop use if irritation occurs.",
    "details": "",
    "image": "images/femicare-cleanser.webp"
  },
  {
    "id": "ganoderma-oil-60s",
    "name": "Pure & Broken Ganoderma Oil 60s",
    "category": "immune",
    "price": 22464,
    "description": "Ganoderma spore oil capsules;as a concentrated Reishi-based wellness supplement.",
    "ingredients": "Ganoderma lucidum (Reishi) spore oil. Full ingredient declaration not supplied.",
    "benefits": [
      "Marketed for general immune and cardiovascular wellness support",
      "Provides antioxidant support and support for normal metabolic function",
      "Provides energy, digestion and cognitive wellness"
    ],
    "usage": "Supplier-provided direction: 2 capsules daily, morning or evening. Confirm the serving directions and suitability with the product label or a healthcare professional.",
    "package": "60 capsules.",
    "cautions": "It is not recommended for pregnant or breastfeeding women or children. Consult a healthcare professional before use, especially if taking medication or managing a medical condition.",
    "details": "Health benefits listed are supplier claims and are not established treatment claims.",
    "image": "images/ganoderma-oil-60s.jpg"
  },
  {
    "id": "ganoderma-60s",
    "name": "Pure & Broken Ganoderma 60s",
    "category": "immune",
    "price": 19305,
    "description": "Ganoderma (Reishi) spore capsules presented as a traditional mushroom-based wellness supplement.",
    "ingredients": "Ganoderma lucidum (Reishi) spores. Full ingredient declaration not supplied.",
    "benefits": [
      "Marketed for general immune wellness support",
      "Provides antioxidant and inflammation-response support",
      "Positioned for general wellbeing and vitality"
    ],
    "usage": "Supplier-provided direction: 2 capsules daily, morning or evening. Confirm directions on the label.",
    "package": "60 capsules.",
    "cautions": "It is not recommended for pregnant or breastfeeding women or children. Consult a healthcare professional before use.",
    "details": "",
    "image": "images/ganoderma-60s.jpg"
  },
  {
    "id": "ganoderma-30s",
    "name": "Pure & Broken Ganoderma 30s",
    "category": "immune",
    "price": 10179,
    "description": "A 30-capsule pack of Ganoderma (Reishi) spore capsules presented as a traditional mushroom-based wellness supplement.",
    "ingredients": "Ganoderma lucidum (Reishi) spores. Full ingredient declaration not supplied.",
    "benefits": [
      "Marketed for general immune wellness support",
      "Provides antioxidant and inflammation-response support",
      "Positioned for general wellbeing and vitality"
    ],
    "usage": "Supplier-provided direction: 2 capsules daily, morning or evening. Confirm directions on the label.",
    "package": "30 capsules.",
    "cautions": "It is not recommended for pregnant or breastfeeding women or children. Consult a healthcare professional before use.",
    "details": "",
    "image": "images/ganoderma-30s.webp"
  },
  {
    "id": "quad-reishi",
    "name": "Quad Reishi Capsules",
    "category": "immune",
    "price": 6143,
    "description": "A four-mushroom extract supplement combining Reishi with other mushroom extracts.",
    "ingredients": "Reishi extract; Coriolus versicolor extract; Chaga extract; Antrodia camphorata extract.",
    "benefits": [
      "Marketed for immune wellness and vitality",
      "Provides antioxidant support",
      "Positioned for people interested in general liver and immune wellness"
    ],
    "usage": "Supplier-provided direction: 2 capsules per day. Takeat least for 3 weeks of use; follow the label and seek professional advice.",
    "package": "60 capsules.",
    "cautions": "Not intended for pregnant women or children. Consult a healthcare professional before use.",
    "details": "",
    "image": "images/quad-reishi.jpg"
  },
  {
    "id": "refined-yunzhi",
    "name": "Refined Yunzhi",
    "category": "immune",
    "price": 5090,
    "description": "A Yunzhi extract supplement described as a source of PSP (polysaccharide-peptide).",
    "ingredients": "Yunzhi extract / PSP (polysaccharide-peptide), stated as 300 mg per capsule in the supplied notes.",
    "benefits": [
      "Marketed for immune wellness support",
      "Provides support for energy and vitality"
    ],
    "usage": "Supplier-provided direction: 2 capsules daily. Follow the label. Consult a healthcare professional if pregnant, breastfeeding or taking medication.",
    "package": "60 capsules.",
    "cautions": "It is advised that pregnant or breastfeeding people avoid use unless advised by a healthcare professional.",
    "details": "",
    "image": "images/refined-yunzhi.webp"
  },
  {
    "id": "reishi-coffee",
    "name": "4 in 1 Reishi Coffee",
    "category": "immune",
    "price": 2300,
    "description": "An instant coffee blend containing Reishi extract, designed as a convenient coffee beverage.",
    "ingredients": "Reishi extract and coffee blend; ",
    "benefits": [
      "A coffee beverage for everyday enjoyment",
      "Provides Reishi as a traditional ingredient used in wellness products"
    ],
    "usage": "Dissolve one sachet in approximately 180 ml of hot water. Stir. It may also be served over ice.",
    "package": "20 sachets.",
    "cautions": "Contains coffee. Check the complete pack ingredients for allergens, caffeine content and suitability.",
    "details": "",
    "image": "images/reishi-coffee.jpg"
  },
  {
    "id": "ginseng-coffee",
    "name": "4 in 1 Ginseng Coffee",
    "category": "immune",
    "price": 2300,
    "description": "An instant coffee blend made with ginseng extract and coffee beans.",
    "ingredients": "Ginseng extract; coffee beans; complete ingredient list not supplied.",
    "benefits": [
      "A coffee beverage for everyday enjoyment",
      "Ginseng is traditionally used in products marketed for energy and vitality"
    ],
    "usage": "Dissolve one sachet in approximately 180 ml of hot water. Stir. It may also be served over ice.",
    "package": "20 sachets.",
    "cautions": "Contains coffee. Check the complete pack ingredients for allergens, caffeine content and suitability. Ask a healthcare professional before use if pregnant or taking medication.",
    "details": "",
    "image": "images/ginseng-coffee.jpg"
  },
  {
    "id": "cordyceps-coffee",
    "name": "4 in 1 Cordyceps Coffee",
    "category": "immune",
    "price": 2300,
    "description": "An instant coffee blend combining Cordyceps extract with coffee.",
    "ingredients": "Cordyceps extract; coffee beans; complete ingredient list not supplied.",
    "benefits": [
      "A coffee beverage for everyday enjoyment",
      "It is described as a traditional ingredient used in wellness products"
    ],
    "usage": "Dissolve one sachet in approximately 180 ml of hot water. Stir. It may also be served over ice.",
    "package": "20 sachets.",
    "cautions": "Contains coffee. Check the complete pack ingredients for allergens, caffeine content and suitability.",
    "details": "",
    "image": "images/cordyceps-coffee.png"
  },
  {
    "id": "youth-ever",
    "name": "Youth Ever",
    "category": "premium-selected",
    "price": 17375,
    "description": "A berry-based antioxidant supplement described as combining selected super-berries and antioxidant ingredients.",
    "ingredients": "Resveratrol; anthocyanins; procyanidins; NMN.",
    "benefits": [
      "Marketed for antioxidant support",
      "Positioned for people interested in skin condition and general immune wellness"
    ],
    "usage": "Supplier-provided direction: 1 pouch per day. Confirm the exact serving instructions on the package.",
    "package": "Pouch; quantity/weight not specified.",
    "cautions": "Check the full label for serving size, contraindications and allergen information. Seek professional advice if pregnant, breastfeeding or taking medication.",
    "details": "",
    "image": "images/youth-ever.webp"
  },
  {
    "id": "nmn-sharp-mind",
    "name": "NMN Sharp Mind",
    "category": "premium-selected",
    "price": 28080,
    "description": "A capsule product marketed for people interested in cognitive wellness and healthy ageing.",
    "ingredients": "microcrystalline cellulose, corn starch, hydroxypropyl methylcellulose and Allura Red (E129). Confirm the full active-ingredient panel on the pack.",
    "benefits": [
      "Positioned for people concerned about brain health and healthy ageing"
    ],
    "usage": "Supplier-provided direction: 2 capsules per day. Follow the label.",
    "package": "Not specified in the supplied product information.",
    "cautions": "Not recommended for pregnant women. Consult a healthcare professional before use.",
    "details": "",
    "image": "images/nmn-sharp-mind.png"
  },
  {
    "id": "nmn-duo-release",
    "name": "NMN DUO Release",
    "category": "premium-selected",
    "price": 26150,
    "description": "A tablet product marketed for energy, productivity and healthy-ageing support.",
    "ingredients": "Hydroxypropyl methylcellulose; microcrystalline cellulose; pregelatinized starch; magnesium stearate; silicon dioxide; Sunset Yellow (verify against the physical pack).",
    "benefits": [
      "Positioned for people interested in energy and productivity",
      "Marketed for healthy-ageing support"
    ],
    "usage": "Supplier-provided direction: 1 tablet each morning. Follow the product label.",
    "package": "Not specified in the supplied product information.",
    "cautions": "The supplied notes state it is not recommended for pregnant women. Verify the ingredient declaration and colour additive on the physical label before publishing.",
    "details": "",
    "image": "images/nmn-duo-release.jpg"
  },
  {
    "id": "nmn-coffee",
    "name": "NMN Coffee",
    "category": "premium-selected",
    "price": 4388,
    "description": "An instant coffee beverage containing NMN, marketed for people interested in energy, endurance and healthy ageing.",
    "ingredients": "NMN; instant coffee powder; non-dairy creamer.",
    "benefits": [
      "Marketed for energy and endurance support",
      "Provides metabolic wellness support"
    ],
    "usage": "Dissolve one sachet in approximately 140 ml of hot water. Supplier-provided direction: 1 sachet per serving, twice daily. Confirm the label before use.",
    "package": "Sachet; total pack quantity not specified.",
    "cautions": "Contains coffee and non-dairy creamer. Check allergens and caffeine content. Seek professional advice if pregnant, breastfeeding or taking medication.",
    "details": "",
    "image": "images/nmn-coffee.webp"
  },
  {
    "id": "vitamin-c",
    "name": "Vitamin C",
    "category": "suma-baby",
    "price": 3510,
    "description": "Orange-flavoured chewable Vitamin C tablets intended as a convenient supplement for children and adults.",
    "ingredients": "Vitamin C; flavouring and other excipients not specified.",
    "benefits": [
      "Provides Vitamin C, which contributes to normal immune function",
      "Vitamin C contributes to antioxidant protection"
    ],
    "usage": "Ages 4–13: 1 tablet daily; ages 14–17: 1–2 tablets daily; adults: 1–5 tablets daily. Confirm age-appropriate dosage on the product label or with a healthcare professional.",
    "package": "120 tablets.",
    "cautions": "Keep out of reach of children. Do not exceed the label directions. Supplements are not a substitute for a balanced diet.",
    "details": "",
    "image": "images/vitamin-c.jpg"
  },
  {
    "id": "calcium-vitamin-d3-milk",
    "name": "Calcium & Vitamin D3 Milk Tablet",
    "category": "suma-baby",
    "price": 4212,
    "description": "A strawberry-flavoured milk tablet supplement containing Calcium and Vitamin D3.",
    "ingredients": "Calcium; Vitamin D3; other ingredients not specified in the supplied notes.",
    "benefits": [
      "Calcium and Vitamin D support the maintenance of normal bones and teeth",
      "Calcium is needed for normal growth and development of bones in children"
    ],
    "usage": "Ages 4–13: 1 tablet daily; ages 14–17: 1–2 tablets daily; adults: 1–5 tablets daily. Confirm the serving size on the product label.",
    "package": "60 tablets.",
    "cautions": "Keep out of reach of children. Do not exceed the label directions. Consult a healthcare professional for children, pregnancy or existing medical conditions.",
    "details": "",
    "image": "images/calcium-vitamin-d3-milk.jpg"
  },
  {
    "id": "sharp-vision",
    "name": "Sharp Vision – Eye Health Chewable Tablet",
    "category": "suma-baby",
    "price": 4212,
    "description": "Blueberry-flavoured chewable tablets marketed to support children's eye health.",
    "ingredients": "Blueberry extract; exact vitamin.",
    "benefits": [
      "Marketed for general eye-health support",
      "Provides support for vision comfort and reduced eye strain"
    ],
    "usage": "Supplier-provided direction: 2 tablets daily. Confirm the age suitability and directions on the pack.",
    "package": "90 tablets.",
    "cautions": "Keep out of reach of children. Confirm age suitability and ingredients on the product label. Not a substitute for eye examination or treatment.",
    "details": "",
    "image": "images/sharp-vision.webp"
  },
  {
    "id": "feminergy",
    "name": "Feminergy Capsules",
    "category": "better-life",
    "price": 5265,
    "description": "A grape-seed extract supplement containing OPC (oligomeric proanthocyanidins), described as an antioxidant product.",
    "ingredients": "Grape seed extract sourced from France; 330 mg per capsule.",
    "benefits": [
      "Provides grape-seed-derived antioxidant compounds",
      "Marketed for people interested in skin tone, elasticity and general skin wellness"
    ],
    "usage": "Supplier-provided direction: 1 capsule about 30 minutes after a meal, twice daily. Confirm the label.",
    "package": "60 capsules.",
    "cautions": "Keep out of reach of children. Consult a healthcare professional if pregnant, breastfeeding or taking medication.",
    "details": "",
    "image": "images/feminergy.webp"
  },
  {
    "id": "prostatrelax",
    "name": "Prostatrelax Capsules",
    "category": "better-life",
    "price": 4212,
    "description": "A men's wellness supplement marketed to support prostate and urinary health.",
    "ingredients": "It is refers to a US-patented natural extract but do not identify its name. Check the pack for the complete ingredient list.",
    "benefits": [
      "Marketed for prostate wellness",
      "Supports urinary flow and comfort"
    ],
    "usage": "The supplied notes state 2 capsules per dose, three times daily. This is a high-frequency direction; verify with the product label and a healthcare professional before use.",
    "package": "60 capsules.",
    "cautions": "Not a treatment for urinary infection or prostate disease. Seek medical assessment for urinary symptoms, pain, blood in urine or difficulty urinating. Confirm suitability with a healthcare professional.",
    "details": "",
    "image": "images/prostatrelax.jpg"
  },
  {
    "id": "xpower-coffee-men",
    "name": "Xpower Coffee for Men",
    "category": "better-life",
    "price": 2633,
    "description": "An instant coffee blend marketed for men's vitality and energy.",
    "ingredients": "Ginseng; Tongkat Ali; Maca; Epimedium.",
    "benefits": [
      "Marketed for energy and vitality",
      "Provides support for circulation and men's wellness"
    ],
    "usage": "Dissolve one sachet in approximately 180 ml of hot water. Supplied notes say 1–2 sachets daily and not more than 5 sachets daily; follow the package directions.",
    "package": "8 sachets.",
    "cautions": "Contains coffee. Not recommended forpregnant or breastfeeding women. Men with cardiovascular conditions or taking medication should consult a healthcare professional before use.",
    "details": "",
    "image": "images/xpower-coffee-men.webp"
  },
  {
    "id": "xpower-man-capsules",
    "name": "Xpower Man Capsules – New",
    "category": "better-life",
    "price": 7371,
    "description": "A men's vitality supplement containing a blend of botanical and other ingredients.",
    "ingredients": "Epimedium; Black Ginger; Maca; Taurine; L-Arginine.",
    "benefits": [
      "Marketed for men's vitality and confidence",
      "Provides support for energy and activity"
    ],
    "usage": "Supplier-provided direction: 1–2 capsules daily after a meal. Follow the label.",
    "package": "30 capsules.",
    "cautions": "Not recommended in the supplied notes for pregnant or breastfeeding women. Consult a healthcare professional before use, particularly with heart or blood-pressure medication.",
    "details": "",
    "image": "images/xpower-man-capsules.webp"
  },
  {
    "id": "femi-calcium",
    "name": "Femi Calcium",
    "category": "better-life",
    "price": 5616,
    "description": "A calcium and Vitamin D3 supplement described for women's bone health and nutritional support.",
    "ingredients": "Calcium citrate (630 mg) and Vitamin D3, according to the supplied notes.",
    "benefits": [
      "Calcium and Vitamin D support maintenance of normal bones and teeth",
      "It describes it as gentle on the stomach and intended to support calcium absorption",
      "Marketed for women’s bone-health nutrition"
    ],
    "usage": "Follow the product label or ask a healthcare professional.",
    "package": "Not specified in the supplied product information.",
    "cautions": "Pregnant or breastfeeding women should seek professional advice before use. Do not use as a substitute for a balanced diet or prescribed care.",
    "details": "",
    "image": "images/femi-calcium.webp"
  },
  {
    "id": "femibiotics",
    "name": "Femibiotics",
    "category": "better-life",
    "price": 7020,
    "description": "A women's probiotic and prebiotic supplement marketed to support a healthy vaginal microbiome.",
    "ingredients": "9 probiotic strains; 4 prebiotic fibres; 40 billion live probiotic units .",
    "benefits": [
      "Designed to support a healthy balance of beneficial bacteria",
      "Marketed to support vaginal flora and pH balance",
      "It provides a formula without sucrose, artificial colours or preservatives"
    ],
    "usage": "Follow the package directions.",
    "package": "Not specified in the supplied product information.",
    "cautions": "A supplement, not a replacement for medical treatment. Seek medical advice for persistent itching, unusual discharge, odour, pain or suspected infection.",
    "details": "",
    "image": "images/femibiotics.webp"
  },
  {
    "id": "relivin-tea",
    "name": "Relivin Tea",
    "category": "cardiovascular-health",
    "price": 3159,
    "description": "A tea blend made with green tea and Luobuma (Apocynum) leaf, marketed for general cardiovascular wellness.",
    "ingredients": "Green tea; Folium Apocyni Veneti (Luobuma leaf, as named in the supplied notes).",
    "benefits": [
      "Marketed for cardiovascular wellness",
      "It provides support for relaxation and normal circulation"
    ],
    "usage": "Place one teabag in a cup, add freshly boiled water and steep for 10–15 minutes. A teabag may be brewed 2–3 times and suggest one teabag daily.",
    "package": "20 sachets/teabags.",
    "cautions": "Not a treatment for high blood pressure or cholesterol. Do not stop prescribed medication. Green tea may contain caffeine; check suitability with a healthcare professional.",
    "details": "",
    "image": "images/relivin-tea.webp"
  },
  {
    "id": "cerebrain",
    "name": "Cerebrain Capsules",
    "category": "cardiovascular-health",
    "price": 4388,
    "description": "A Ginkgo leaf extract product marketed for cognitive and brain wellness. ",
    "ingredients": "Ginkgo biloba leaf extract; full ingredient declaration not supplied.",
    "benefits": [
      "It provides support for brain-cell metabolism and circulation",
      "Marketed for antioxidant and cognitive wellness support"
    ],
    "usage": " 2 tablets per dose, three times daily. Confirm the product form and dosage with the physical label before publishing or use.",
    "package": "60 tablets according to the supplied notes; product catalogue name says Capsules—verify.",
    "cautions": "Avoid use during pregnancy, breastfeeding and childhood, and advise people with epilepsy to avoid ginkgo. People with diabetes or those taking blood thinners should consult a healthcare professional.",
    "details": "",
    "image": "images/cerebrain.jpg"
  },
  {
    "id": "gymeffect",
    "name": "Gymeffect Capsules",
    "category": "cardiovascular-health",
    "price": 3510,
    "description": "A supplement containing Gymnema, chromium-rich yeast and PQQ, marketed for glucose metabolism support.",
    "ingredients": "Gymnema sylvestre extract; chromium-rich yeast; Pyrroloquinoline Quinone Disodium Salt (PQQ).",
    "benefits": [
      "Marketed to support healthy glucose metabolism",
      "It provides support for maintaining normal blood glucose levels"
    ],
    "usage": "Supplier-provided direction: 2 capsules daily before meals. Confirm the label.",
    "package": "60 capsules.",
    "cautions": "Not a treatment for diabetes. Do not replace prescribed diabetes medicine. May affect blood glucose; consult a healthcare professional, especially if using glucose-lowering medication. Advise against use by pregnant women and children.",
    "details": "",
    "image": "images/gymeffect.webp"
  },
  {
    "id": "detozlive-pro-oil",
    "name": "Detozlive Pro Oil",
    "category": "cardiovascular-health",
    "price": 3510,
    "description": "The product refers to Detoxilive Capsules containing soy lecithin. Please verify the product's exact name and dosage form against its packaging before publication.",
    "ingredients": "Soy lecithin; supplied notes state 38% soy phosphatidylcholine (PC).",
    "benefits": [
      "It provides support for liver wellness",
      "Contains lecithin, a source of phospholipids"
    ],
    "usage": "1 softgel capsule with a meal, three times daily. Verify that this applies to the product named Detozlive Pro Oil.",
    "package": "60 capsules according to the supplied notes; verify packaging.",
    "cautions": "Contains soy. Check allergen information. Consult a healthcare professional if pregnant, breastfeeding, taking medication or managing a liver condition.",
    "details": "",
    "image": "images/detozlive-pro-oil.webp"
  },
  {
    "id": "micro2-cycle",
    "name": "Micro2 Cycle Tablets",
    "category": "cardiovascular-health",
    "price": 3861,
    "description": "A botanical tablet formula intended for circulation and cardiovascular wellness.",
    "ingredients": "Salvia miltiorrhiza; Panax notoginseng; synthetic borneol (Borneolum syntheticum).",
    "benefits": [
      "Marketed for circulation and cardiovascular wellness",
      "It provides antioxidant support and maintenance of normal blood flow"
    ],
    "usage": "Supplier-provided direction: 3 tablets per dose, three times daily. Confirm with the label and a healthcare professional before use.",
    "package": "100 tablets.",
    "cautions": "Not a treatment for heart disease, blood clots or chest pain. Seek urgent medical attention for chest pain or breathing difficulty. Consult a healthcare professional, especially if taking blood thinners or cardiovascular medication. Avoid use during pregnancy or breastfeeding and for children.",
    "details": "",
    "image": "images/micro2-cycle.jpg"
  },
  {
    "id": "probio3-strawberry",
    "name": "Probio3+ (Strawberry)",
    "category": "digestive-health",
    "price": 5265,
    "description": "A strawberry-flavoured probiotic and prebiotic powder designed to support digestive balance.",
    "ingredients": "7 probiotic strains and 2 prebiotics ; exact strains and prebiotic",
    "benefits": [
      "Designed to support a balanced intestinal microbiome",
      "It provides support for digestive comfort and normal immune function"
    ],
    "usage": "May be consumed directly or mixed with water at approximately 35–40°C. 1–2 sachets daily; 2–3 sachets during digestive upset; children: 1 sachet daily under adult supervision. Confirm label directions.",
    "package": "30 sachets.",
    "cautions": "Not recommended for children under 3 years. People who are immunocompromised or seriously ill should consult a healthcare professional before using probiotics.",
    "details": "",
    "image": "images/probio3-strawberry.jpg"
  },
  {
    "id": "constirelax-solution",
    "name": "Constirelax Solution",
    "category": "digestive-health",
    "price": 5265,
    "description": "A prebiotic fibre solution formulated to support intestinal health and regular bowel movements.",
    "ingredients": "Radix astragali; FOS (fructooligosaccharide).",
    "benefits": [
      "Provides prebiotic ingredients that support beneficial gut bacteria",
      "It is marketed to support regular bowel movements and digestive comfort"
    ],
    "usage": "Supplier-provided direction: 1 sachet before a meal, twice daily; and half dose for children. Confirm age suitability and dosage on the pack or with a healthcare professional.",
    "package": "30 sachets.",
    "cautions": "Not a substitute for assessment of persistent constipation, abdominal pain or bowel changes. Keep out of reach of children and follow label directions.",
    "details": "",
    "image": "images/constirelax-solution.jpg"
  },
  {
    "id": "veggie-veggie",
    "name": "Veggie Veggie",
    "category": "digestive-health",
    "price": 5265,
    "description": "A vegetarian digestive formula made from fermented fruits and vegetables, with enzymes and fibre.",
    "ingredients": "Fermented ingredients from 120 kinds of fruits and vegetables; soluble and insoluble fibre; anthocyanins; phytochemicals. Exact enzyme list not supplied.",
    "benefits": [
      "It is designed to support digestion and nutrient absorption",
      "It provides support for digestive comfort, including bloating and gas",
      "It contains fibre and fermented fruit-and-vegetable ingredients"
    ],
    "usage": "Mix one sachet with 100 ml of warm or cold water below 45°C. Stir thoroughly. Drinking an additional 500 ml of water. Adults: 1 sachet daily; children: half the adult dose under adult supervision. Confirm label directions.",
    "package": "15 sachets.",
    "cautions": "Not recommended for children under 1 year. Increase fibre gradually and drink adequate water. Seek advice for persistent digestive symptoms.",
    "details": "",
    "image": "images/veggie-veggie.webp"
  },
  {
    "id": "elements",
    "name": "Elements",
    "category": "digestive-health",
    "price": 5265,
    "description": "A daily nutrition product marketed for balanced nutrition, metabolism and general wellness.",
    "ingredients": "Refer to the product label.",
    "benefits": [
      "It is marketed for balanced nutrition and general wellness",
      "It provides support for metabolism and use as a meal replacement"
    ],
    "usage": "Follow the package directions, especially if using as a meal replacement.",
    "package": "Not specified in the supplied product information.",
    "cautions": "Check the full nutrition and allergen label. Do not replace a varied balanced diet without appropriate nutritional advice.",
    "details": "",
    "image": "images/elements.jpg"
  },
  {
    "id": "ntdiarr-pills-dozen",
    "name": "NTDiarr Pills (Dozen)",
    "category": "digestive-health",
    "price": 2106,
    "description": "A product marketed for digestive support during episodes of diarrhoea. It describes antibacterial and symptom-relief claims.",
    "ingredients": "Active ingredients were not specified in the supplied notes. Check the pack before use.",
    "benefits": [
      "It provides support for digestive comfort and symptoms associated with diarrhoea"
    ],
    "usage": " over 15 years: 4 pills per dose; ages 11–15: 3 pills per dose; a line for ages “5 to 1 years old” is unclear in the source. It also states three times daily or as directed by a physician. Do not use the unclear age instruction; verify the product label and consult a clinician.",
    "package": "One dozen packs; source notes say 20 pills each—verify pack configuration.",
    "cautions": "Diarrhoea can cause dehydration. Use oral rehydration solution and seek medical care for blood in stool, high fever, severe pain, dehydration or persistent symptoms. Do not give to children based on unclear source directions.",
    "details": "",
    "image": "images/ntdiarr-pills-dozen.png"
  },
  {
    "id": "ez-xlim-capsule",
    "name": "EZ-Xlim Capsule",
    "category": "digestive-health",
    "price": 9126,
    "description": "A weight-management supplement containing ingredients commonly used in products marketed for starch and fat metabolism support.",
    "ingredients": "Chitosan; white kidney bean; Gymnema sylvestre; Citrus aurantium.",
    "benefits": [
      "It is marketed to support weight-management goals",
      "It provides support for metabolism and reduced absorption of some dietary components"
    ],
    "usage": "3 tablets per dose, 15 minutes before a meal, twice daily. The product name says Capsule while the notes say Tablets; verify dosage form and instructions on the pack.",
    "package": "90 tablets according to the supplied notes; verify packaging.",
    "cautions": "Not recommended in the supplied notes for pregnant or breastfeeding people or children. Citrus aurantium may not be suitable for people with high blood pressure, heart conditions or stimulant sensitivity. Consult a healthcare professional before use.",
    "details": "",
    "image": "images/ez-xlim-capsule.jpg"
  },
  {
    "id": "novel-depile-capsules",
    "name": "Novel Depile Capsules",
    "category": "digestive-health",
    "price": 3861,
    "description": "A capsule product marketed to support comfort associated with haemorrhoids and venous circulation.",
    "ingredients": "Citrus extract; citrus extract derivative. Exact botanical names and quantities not supplied.",
    "benefits": [
      "It provides support for haemorrhoid-related discomfort and irritation"
    ],
    "usage": "The supplied notes state: take with meals; 2 capsules three times daily for 4 days, then 2 capsules twice daily for 3 days, followed by 2 capsules thereafter. Confirm exact ongoing dose with the product label or healthcare professional.",
    "package": "60 capsules.",
    "cautions": "Rectal bleeding or persistent pain needs medical assessment. Not a substitute for diagnosis or treatment. Consult a healthcare professional if pregnant, breastfeeding or taking medication.",
    "details": "",
    "image": "images/novel-depile-capsules.jpg"
  },
  {
    "id": "arthroxtra-tablets",
    "name": "ArthroXtra Tablets",
    "category": "bone-joint-care",
    "price": 7020,
    "description": "A joint-care supplement combining glucosamine and chondroitin, two components associated with cartilage structure.",
    "ingredients": "Glucosamine 375 mg and chondroitin 300 mg per tablet, according to the supplied notes.",
    "benefits": [
      "It provides glucosamine and chondroitin for joint and cartilage nutrition",
      "It is marketed for joint flexibility and mobility support",
      "It is positioned for active people and those concerned about age-related joint changes"
    ],
    "usage": "Supplier-provided direction: 2 tablets per dose, twice daily with meals. Take at least for 3 weeks for initial effects. Follow the label.",
    "package": "60 tablets.",
    "cautions": "Consult a healthcare professional before use if allergic to shellfish, pregnant, breastfeeding, taking blood thinners or managing diabetes.",
    "details": "",
    "image": "images/arthroxtra-tablets.webp"
  },
  {
    "id": "gluzojoint-ultra-pro",
    "name": "GluzoJoint-Ultra Pro",
    "category": "bone-joint-care",
    "price": 9828,
    "description": "A joint and bone-care formula featuring glucosamine, chondroitin and collagen peptides.",
    "ingredients": "Glucosamine; chondroitin; collagen peptides. Quantities not provided in the supplied notes.",
    "benefits": [
      "It is marketed to support bone and joint wellness",
      "It provides support for joint flexibility and mobility",
      "It is marketed for cartilage and connective-tissue support"
    ],
    "usage": "Dosage instructions: Follow the product label or contact the supplier.",
    "package": "Not specified in the supplied product information.",
    "cautions": "Consult a healthcare professional before use if pregnant, breastfeeding, allergic to shellfish or taking medication.",
    "details": "",
    "image": "images/gluzojoint-ultra-pro.webp"
  },
  {
    "id": "gluzojoint-f-capsules",
    "name": "GluzoJoint-F Capsules",
    "category": "bone-joint-care",
    "price": 9828,
    "description": "A glucosamine-based supplement designed to support joint wellness.",
    "ingredients": "Glucosamine hydrochloride.",
    "benefits": [
      "It is marketed to support healthy joints",
      "It provides support for joint and connective-tissue nutrition"
    ],
    "usage": "Supplier-provided direction: 1 capsule per dose, twice daily with meals. Take for 6 weeks or longer and 2–3 cycles yearly; confirm with the label.",
    "package": "60 capsules.",
    "cautions": "Consult a healthcare professional before use if allergic to shellfish, pregnant, breastfeeding or taking medication.",
    "details": "",
    "image": "images/gluzojoint-f-capsules.webp"
  },
  {
    "id": "zaminocal-plus-capsules",
    "name": "ZaminoCal™ Plus Capsules",
    "category": "bone-joint-care",
    "price": 4037,
    "description": "A mineral supplement combining four minerals associated with bone and general nutritional health.",
    "ingredients": "Calcium; zinc; magnesium; selenium.",
    "benefits": [
      "Provides four minerals involved in normal bone and cellular functions",
      "Calcium and magnesium contribute to normal bone maintenance",
      "It is designed for combined mineral supplementation"
    ],
    "usage": "Supplier-provided direction: 2 capsules daily with meals. Follow the product label.",
    "package": "60 capsules.",
    "cautions": "Consult a healthcare professional if pregnant, breastfeeding, have kidney disease or take other mineral supplements or medication.",
    "details": "",
    "image": "images/zaminocal-plus-capsules.jpg"
  }
];

const CATEGORY_NAMES = {beauty:"Suma Beauty",living:"Suma Living",immune:"Immune Boosters","premium-selected":"Premium Selected","suma-baby":"Suma Baby","better-life":"Better Life","cardiovascular-health":"Cardiovascular Health","digestive-health":"Digestive Health","bone-joint-care":"Bone & Joint Care"};

function renderShell(){
  const page = document.body.dataset.page || "";
  const navItems = [
    ["index.html","Home","home"],["shop.html","Shop","shop"],["suma-beauty.html","Suma Beauty","beauty"],
    ["suma-living.html","Suma Living","living"],["immune-boosters.html","Immune Boosters","immune"],
    ["about-us.html","About Us","about"],["testimonials.html","Testimonials","testimonials"],["contact.html","Contact","contact"]
  ];
  const header = document.getElementById("site-header");
  if(header){
    header.innerHTML = `<header class="site-header"><div class="nav-wrap">
      <a class="brand-mark" href="index.html" aria-label="Suma Wellness home">Suma <span>Wellness</span></a>
      <button class="mobile-toggle" id="mobile-toggle" aria-label="Open navigation" aria-expanded="false">☰</button>
      <nav class="nav-links" id="nav-links" aria-label="Main navigation">
        ${navItems.map(([href,label,key])=>`<a href="${href}" ${page===key?'aria-current="page"':""}>${label}</a>`).join("")}
        <a class="nav-shop" href="shop.html">Shop Now</a>
        <button class="cart-trigger" type="button" onclick="openModal()" aria-label="Open shopping cart">🛒 Cart <span class="cart-count" id="cart-count">0</span></button>
      </nav></div></header>`;
    document.getElementById("mobile-toggle").addEventListener("click",()=>{
      const nav=document.getElementById("nav-links");
      const open=nav.classList.toggle("open");
      document.getElementById("mobile-toggle").setAttribute("aria-expanded",String(open));
    });
  }
  const footer=document.getElementById("site-footer");
  if(footer){
    footer.innerHTML=`<footer class="footer"><div class="footer-container">
      <div class="brand"><h3>Suma Wellness</h3><p>Providing product collections for beauty, everyday living and personal wellness.</p>
        <div class="social-icons"><a href="https://www.facebook.com/profile.php?id=61574705321054" aria-label="Facebook">f</a><a href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener" aria-label="WhatsApp">✆</a></div></div>
      <div><h3>Quick Links</h3><a href="index.html">Home</a><a href="shop.html">Shop</a><a href="suma-beauty.html">Suma Beauty</a><a href="suma-living.html">Suma Living</a><a href="immune-boosters.html">Immune Boosters</a><a href="premium-selected.html">Premium Selected</a><a href="suma-baby.html">Suma Baby</a><a href="better-life.html">Better Life</a><a href="cardiovascular-health.html">Cardiovascular Health</a><a href="digestive-health.html">Digestive Health</a><a href="bone-joint-care.html">Bone &amp; Joint Care</a><a href="contact.html">Contact</a></div>
      <div><h3>Customer Support</h3><a href="contact.html">FAQs & Enquiries</a><a href="contact.html">Shipping & Delivery</a><a href="contact.html">Returns Policy</a><a href="contact.html">Privacy Policy</a><a href="contact.html">Terms & Conditions</a></div>
        <div class="newsletter"><p>Get updates and exclusive offers</p><form class="newsletter-form" id="newsletter-form"><input type="email" name="email" placeholder="Enter your email" required aria-label="Email address"><button type="submit">Subscribe</button></form></div>
      </div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Suma Wellness. All rights reserved.</span></footer>`;
    document.getElementById("newsletter-form").addEventListener("submit",e=>{
      e.preventDefault(); showToast("Thanks! Newsletter sign-up needs a connected email service to go live."); e.target.reset();
    });
  }
  const cartRoot=document.getElementById("cart-root");
  if(cartRoot){
    cartRoot.innerHTML=`<div class="cart-overlay" id="cart-overlay" aria-hidden="true"><aside class="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <div class="cart-head"><h2 id="cart-title">Your cart</h2><button class="icon-button" type="button" onclick="closeModal()" aria-label="Close cart">×</button></div>
      <div class="cart-items" id="cart-items"></div><div class="cart-total"><div class="total-row"><span>Subtotal</span><strong id="cart-subtotal">USh 0</strong></div>
      <div class="cart-form"><input id="cart-name" placeholder="Your name (optional)" autocomplete="name"><input id="cart-location" placeholder="Delivery location / area" autocomplete="street-address"></div><button class="button button-gold" style="width:100%" type="button" onclick="checkoutWhatsApp()">Send order on WhatsApp</button>
      <p class="cart-note">Payment is arranged with our team. MTN MoMo, Visa and Mastercard are listed as intended payment options; online payment processing is not connected yet.</p></div></aside></div><div class="pm-overlay" id="product-overlay" aria-hidden="true"><div class="pm-panel" role="dialog" aria-modal="true" aria-labelledby="pm-title"><button class="icon-button pm-close" type="button" onclick="closeProduct()" aria-label="Close product details">×</button><div class="pm-image" id="pm-image"></div><div class="pm-body"><span class="product-tag" id="pm-tag"></span><h2 id="pm-title"></h2><div class="price" id="pm-price"></div><div class="pm-details" id="pm-details"></div><div class="pm-actions"><button class="button button-gold" id="pm-add" type="button">Add to cart +</button><a class="button button-light pm-ask" id="pm-ask" target="_blank" rel="noopener">Ask on WhatsApp</a></div></div></div></div><div class="toast" id="toast" role="status" aria-live="polite"></div>`;
  }
}

function productCard(product){
 const benefits=(product.benefits||[]).slice(0,2);
 return `<article class="product-card">
   <div class="product-image" onclick="openProduct('${product.id}')">
     <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy"
       onerror="this.style.display='none';this.parentElement.innerHTML='<span class=&quot;image-missing&quot;>Product photo<br>coming soon:<br>${escapeHTML(product.name)}</span>'">
   </div>
   <div class="product-info">
     <span class="product-tag">${escapeHTML(CATEGORY_NAMES[product.category]||"Suma Wellness")}</span>
     <h3>${escapeHTML(product.name)}</h3>
     <p>${escapeHTML(product.description)}</p>
     ${benefits.length?`<div class="helps-mini"><b>Product highlights:</b>${benefits.map(x=>`<span>${escapeHTML(x)}</span>`).join("")}</div>`:""}
     <button class="details-link" type="button" onclick="openProduct('${product.id}')">View full product information →</button>
     <div class="product-bottom"><span class="price">${money(product.price)}</span><button class="add-button" type="button" onclick="addToCart('${product.id}')">Add to cart +</button></div>
   </div>
 </article>`;
}
function renderProducts(){
  const page=document.body.dataset.page;
  if(page==="home"){
    const target=document.getElementById("featured-products");
    if(target) target.innerHTML=[PRODUCTS[0],PRODUCTS[8],PRODUCTS[36],PRODUCTS[41]].map(productCard).join("");
  }
  if(page==="shop"){
    const target=document.getElementById("shop-products");
    const search=document.getElementById("product-search");
    const filter=document.getElementById("category-filter");
    const update=()=>{
      const term=search.value.trim().toLowerCase(),cat=filter.value;
      const list=PRODUCTS.filter(p=>(cat==="all"||p.category===cat)&&(`${p.name} ${p.description} ${CATEGORY_NAMES[p.category]}`.toLowerCase().includes(term)));
      target.innerHTML=list.length?list.map(productCard).join(""):'<div class="empty-state">No products match your search. Try another name or collection.</div>';
      document.getElementById("results-count").textContent=`${list.length} product${list.length===1?"":"s"} found`;
    };
    search.addEventListener("input",update);filter.addEventListener("change",update);update();
  }
  if(["beauty","living","immune","premium-selected","suma-baby","better-life","cardiovascular-health","digestive-health","bone-joint-care"].includes(page)){
    const target=document.getElementById("category-products");
    target.innerHTML=PRODUCTS.filter(p=>p.category===page).map(productCard).join("");
  }
}

function readCart(){try{return JSON.parse(localStorage.getItem("sumaWellnessCart")||"[]").filter(item=>PRODUCTS.some(p=>p.id===item.id))}catch{return []}}
function saveCart(cart){localStorage.setItem("sumaWellnessCart",JSON.stringify(cart));updateCartUI()}
function addToCart(id,quantity=1){
  const product=PRODUCTS.find(p=>p.id===id);if(!product)return;
  const cart=readCart(),existing=cart.find(item=>item.id===id);
  if(existing)existing.quantity+=quantity;else cart.push({id,quantity});
  saveCart(cart);showToast(`${product.name} added to your cart.`);
}
function updateCartUI(){
  const cart=readCart(),count=cart.reduce((sum,item)=>sum+item.quantity,0);
  const badge=document.getElementById("cart-count");if(badge)badge.textContent=count;
  const items=document.getElementById("cart-items"),subtotal=document.getElementById("cart-subtotal");
  if(!items||!subtotal)return;
  if(!cart.length){items.innerHTML='<div class="cart-empty">Your cart is empty.<br>Explore our collections to add products.</div>';subtotal.textContent=money(0);return}
  let total=0;
  items.innerHTML=cart.map(item=>{
    const p=PRODUCTS.find(product=>product.id===item.id);if(!p)return "";
    total+=p.price*item.quantity;
    return `<div class="cart-line"><div><strong>${p.name}</strong><small>${money(p.price)} each</small><div class="quantity-controls"><button type="button" onclick="changeQuantity('${p.id}',-1)" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" onclick="changeQuantity('${p.id}',1)" aria-label="Increase quantity">+</button></div></div><strong>${money(p.price*item.quantity)}</strong></div>`;
  }).join("");
  subtotal.textContent=money(total);
}
function changeQuantity(id,delta){
  const cart=readCart(),item=cart.find(i=>i.id===id);if(!item)return;
  item.quantity+=delta;const next=cart.filter(i=>i.quantity>0);saveCart(next);
}
function openModal(){const overlay=document.getElementById("cart-overlay");if(!overlay)return;overlay.classList.add("open");overlay.setAttribute("aria-hidden","false");updateCartUI();document.body.style.overflow="hidden"}
function closeModal(){const overlay=document.getElementById("cart-overlay");if(!overlay)return;overlay.classList.remove("open");overlay.setAttribute("aria-hidden","true");document.body.style.overflow=""}
function checkoutWhatsApp(){
  const cart=readCart();if(!cart.length){showToast("Your cart is empty.");return}
  const lines=cart.map(item=>{const p=PRODUCTS.find(x=>x.id===item.id);return p?`${p.name} x ${item.quantity} — ${money(p.price*item.quantity)}`:""}).filter(Boolean);
  const total=cart.reduce((sum,item)=>{const p=PRODUCTS.find(x=>x.id===item.id);return sum+(p?p.price*item.quantity:0)},0);
  const message=`Hello Suma Wellness, I would like to place an order:\n${lines.join("\n")}\nSubtotal: ${money(total)}\nPlease confirm availability and payment instructions.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener");
}
function showToast(message){const toast=document.getElementById("toast");if(!toast)return;toast.textContent=message;toast.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.classList.remove("show"),2600)}
document.addEventListener("click",e=>{const overlay=document.getElementById("cart-overlay");if(overlay&&e.target===overlay)closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
document.addEventListener("DOMContentLoaded",()=>{renderShell();renderProducts();updateCartUI();
  const form=document.getElementById("contact-form");
  if(form)form.addEventListener("submit",e=>{e.preventDefault();const data=new FormData(form);const msg=`Hello Suma Wellness, my name is ${data.get("name")}.\nEmail: ${data.get("email")}\nMessage: ${data.get("message")}`;window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank","noopener")});
});

/* PRODUCT DETAILS POPUP */
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function openProduct(id){
 const p=PRODUCTS.find(x=>x.id===id),overlay=document.getElementById("product-overlay");if(!p||!overlay)return;
 pmQty=1;
 const img=document.getElementById("pm-image");
 img.innerHTML=`<img src="${p.image}" alt="${escapeHTML(p.name)}">`;
 img.firstChild.onerror=function(){img.innerHTML='<span class="image-missing">Product image not available yet</span>'};
 const tag=document.getElementById("pm-tag");tag.textContent=CATEGORY_NAMES[p.category]||"";tag.style.display="inline-block";
 document.getElementById("pm-title").textContent=p.name;
 document.getElementById("pm-price").textContent=money(p.price);
 const section=(title,body)=>body?`<h4 class="pm-h">${title}</h4><p>${escapeHTML(body)}</p>`:"";
 const list=(title,items)=>items&&items.length?`<h4 class="pm-h">${title}</h4><ul class="pm-list">${items.map(x=>`<li>${escapeHTML(x)}</li>`).join("")}</ul>`:"";
 document.getElementById("pm-details").innerHTML=
   section("About this product",p.description)+
   section("Key ingredients",p.ingredients)+
   list("Product benefits",p.benefits)+
   section("How to use",p.usage)+
   section("Package size",p.package)+
   section("Important information",p.cautions)+
   (p.details?section("Additional information",p.details):"")+
   `<p class="pm-note">Product information is based on details supplied to Suma Wellness. It is not medical advice. Product claims have not been independently verified. Always read the product label and consult a qualified healthcare professional before using supplements, especially if pregnant, breastfeeding, taking medication or managing a health condition.</p>`+
   `<div class="pm-qty"><span>Quantity</span><div class="quantity-controls"><button type="button" onclick="pmChange(-1)" aria-label="Decrease">−</button><span id="pm-qty">1</span><button type="button" onclick="pmChange(1)" aria-label="Increase">+</button></div><strong id="pm-line">${money(p.price)}</strong></div>`;
 document.getElementById("pm-add").onclick=()=>{addToCart(p.id,pmQty);closeProduct()};
 document.getElementById("pm-ask").href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Suma Wellness, I would like to know more about "+p.name+" and if it is available.")}`;
 overlay.classList.add("open");overlay.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
 window._pm=p;
}
function pmChange(d){
 pmQty=Math.max(1,pmQty+d);
 document.getElementById("pm-qty").textContent=pmQty;
 document.getElementById("pm-line").textContent=money(window._pm.price*pmQty);
}

function renderProducts(){
 const page=document.body.dataset.page;
 if(page==="home"){
  const t=document.getElementById("featured-products");
  if(t)t.innerHTML=[PRODUCTS[0],PRODUCTS[8],PRODUCTS[36],PRODUCTS[41]].map(productCard).join("");
 }
 if(page==="shop"){
  const target=document.getElementById("shop-products"),search=document.getElementById("product-search"),filter=document.getElementById("category-filter");
  const toolbar=document.querySelector(".shop-toolbar");
  if(!document.getElementById("currency-select")) toolbar.insertAdjacentHTML("beforeend",`<label class="select-wrap currency-wrap"><span class="sr-only">Display currency</span><select id="currency-select" aria-label="Choose currency"><option value="UGX">UGX - Ugandan Shilling</option><option value="USD">USD - US Dollar</option></select></label>`);
  const currencySelect=document.getElementById("currency-select");
  currencySelect.value=selectedCurrency;
  currencySelect.addEventListener("change",()=>{selectedCurrency=currencySelect.value;localStorage.setItem(CURRENCY_KEY,selectedCurrency);update();updateCartUI();if(window._pm)openProduct(window._pm.id)});
  const requestedCategory=new URLSearchParams(location.search).get("category");
  if(requestedCategory && [...filter.options].some(o=>o.value===requestedCategory)) filter.value=requestedCategory;
  const concerns=[];
  toolbar.insertAdjacentHTML("afterend",`<div class="concerns">${concerns.map(([l,t])=>`<button type="button" data-term="${t}">${l}</button>`).join("")}</div>`);
  const update=()=>{
   const term=search.value.trim().toLowerCase(),cat=filter.value;
   const list=PRODUCTS.filter(p=>(cat==="all"||p.category===cat)&&`${p.name} ${p.description} ${p.ingredients} ${CATEGORY_NAMES[p.category]} ${helpsOf(p).join(" ")}`.toLowerCase().includes(term));
   target.innerHTML=list.length?list.map(productCard).join(""):'<div class="empty-state">No products match. Try another name, collection or concern.</div>';
   document.getElementById("results-count").textContent=`${list.length} product${list.length===1?"":"s"} found`;
   document.querySelectorAll(".concerns button").forEach(b=>b.classList.toggle("on",b.dataset.term===term));
  };
  search.addEventListener("input",update);filter.addEventListener("change",update);
  document.querySelector(".concerns").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;search.value=search.value.trim().toLowerCase()===b.dataset.term?"":b.dataset.term;update()});
  update();
 }
 if(["beauty","living","immune","premium-selected","suma-baby","better-life","cardiovascular-health","digestive-health","bone-joint-care"].includes(page)){
  document.getElementById("category-products").innerHTML=PRODUCTS.filter(p=>p.category===page).map(productCard).join("");
 }
}

function checkoutWhatsApp(){
 const cart=readCart();if(!cart.length){showToast("Your cart is empty.");return}
 let total=0;
 const lines=cart.map((item,i)=>{const p=PRODUCTS.find(x=>x.id===item.id);if(!p)return "";const l=p.price*item.quantity;total+=l;return `${i+1}. ${p.name} x ${item.quantity} — ${money(l)}`}).filter(Boolean);
 const name=(document.getElementById("cart-name")||{}).value||"",loc=(document.getElementById("cart-location")||{}).value||"";
 let msg=`Hello Suma Wellness, I would like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}`;
 if(name.trim())msg+=`\nName: ${name.trim()}`;
 if(loc.trim())msg+=`\nDelivery location: ${loc.trim()}`;
 msg+=`\n\nPlease confirm availability, delivery and payment instructions. Thank you!`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
}

document.addEventListener("DOMContentLoaded",()=>{
 const a=document.createElement("a");
 a.className="wa-fab";a.target="_blank";a.rel="noopener";a.setAttribute("aria-label","Chat with Suma Wellness on WhatsApp");a.textContent="💬";
 a.href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Suma Wellness, I would like to ask about your products.")}`;
 document.body.appendChild(a);
});

// CLOSE PRODUCT DETAILS
function closeProduct(){
    const overlay = document.getElementById("product-overlay");

    if (!overlay) return;

    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";
}

/* Add the missing shop elements (app.js is loaded with "defer", so this runs first) */
(function addShopElements(){
  if(document.body.dataset.page!=="shop") return;
  const toolbar=document.querySelector(".shop-toolbar");
  if(!toolbar) return;
  if(!document.getElementById("product-search")){
    toolbar.insertAdjacentHTML("afterbegin",'<input type="search" id="product-search" placeholder="Search products" aria-label="Search products">');
  }
  if(!document.getElementById("results-count")){
    toolbar.insertAdjacentHTML("afterend",'<p id="results-count" aria-live="polite"></p>');
  }
  if(!document.getElementById("shop-products")){
    toolbar.parentElement.insertAdjacentHTML("beforeend",'<div id="shop-products" class="product-grid"></div>');
  }
})();

/* Used by the product search */
function helpsOf(product){ return product.benefits || []; }


/* Shows a product photo on each collection tile. Load after app.js. */
(function addTilePhotos(){
  // Page names that differ from the category names used in app.js
  const special = { "suma-beauty": "beauty", "suma-living": "living", "immune-boosters": "immune" };

  document.querySelectorAll(".category-tile").forEach(tile => {
    const page = tile.getAttribute("href").replace(".html", "");
    const category = special[page] || page;
    const photos = PRODUCTS.filter(p => p.category === category && p.image).map(p => p.image);
    if (!photos.length) return;

    const img = document.createElement("img");
    img.className = "tile-photo";
    img.alt = "";               // the tile already has a text name
    let next = 0;
    img.onerror = () => {       // try the next product's photo, or remove if none load
      next += 1;
      if (next < photos.length) img.src = photos[next];
      else img.remove();
    };
    img.src = photos[0];
    tile.prepend(img);
  });
})();

/* Join Us page. Load after app.js, which provides WHATSAPP_NUMBER. */
document.querySelectorAll("[data-role]").forEach(link => {
  link.addEventListener("click", () => { document.getElementById("join-role").value = link.dataset.role; });
});

document.getElementById("join-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.target);
  const message = `Hello Suma Wellness, I would like to join as a ${data.get("role")}.\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nTown: ${data.get("town")}\nMessage: ${data.get("message") || "-"}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

document.addEventListener("DOMContentLoaded", function () {

    // Select all images
    const images = document.querySelectorAll("img");

    images.forEach(image => {

        // Make images responsive
        image.style.maxWidth = "100%";
        image.style.height = "auto";
        image.style.display = "block";

        // Prevent images from overflowing
        image.style.boxSizing = "border-box";

    });

    // Update images when screen resizes
    window.addEventListener("resize", function () {

        images.forEach(image => {
            image.style.maxWidth = "100%";
        });

    });

});

document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".text-card");

    cards.forEach(card => {

        const description = card.querySelector(".card-description");
        const button = card.querySelector(".read-more-btn");

        if (!description || !button) return;

        button.addEventListener("click", function (event) {

            event.stopPropagation();

            description.classList.toggle("expanded");

            if (description.classList.contains("expanded")) {
                button.textContent = "Read Less";
            } else {
                button.textContent = "Read More";
            }

        });

    });

});