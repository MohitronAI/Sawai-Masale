window.SAWAI_SHOP_CONFIG = Object.freeze({
  whatsappNumber: "918329094957"
});

window.SAWAI_PRODUCT_CATEGORIES = Object.freeze([
  { id: "basic", label: "मूलभूत मसाले" },
  { id: "special", label: "स्पेशल मसाले" },
  { id: "whole", label: "अख्खे मसाले" },
  { id: "ground", label: "पावडर मसाले" },
  { id: "kitchen", label: "चटण्या व स्वयंपाक साहित्य" },
  { id: "other", label: "इतर उत्पादने" }
]);

window.SAWAI_MENU_SECTIONS = Object.freeze([
  { id: "premium", label: "प्रीमियम मसाले" },
  { id: "kolhapuri", label: "कोल्हापुरी मसाले" },
  { id: "malvani", label: "मालवणी मसाले" },
  { id: "khandeshi", label: "खान्देशी मसाले" },
  { id: "savji-varhadi", label: "सावजी व वऱ्हाडी" },
  { id: "regional", label: "इतर प्रादेशिक मसाले" },
  { id: "vatan", label: "वाटण" },
  { id: "chutneys", label: "चटणी व ठेचा" },
  { id: "pickles", label: "लोणची" },
  { id: "papad", label: "उडीद पापड" },
  { id: "gift-boxes", label: "सवाई गिफ्ट बॉक्स" },
  { id: "soham", label: "सोहम" },
  { id: "shreya", label: "श्रेया" },
  { id: "gajraj", label: "गजराज" },
  { id: "rasoi-magic", label: "रसोई मॅजिक" },
  { id: "kokan-vasudha", label: "कोकण वसुधा" },
  { id: "konkani", label: "कोकणी" },
  { id: "dedhiya", label: "देढिया" },
  { id: "other", label: "इतर उत्पादने" }
]);

function getMenuSectionId(baseId, category) {
  if (category === "basic" || category === "ground" || category === "whole") return "premium";
  if (baseId.startsWith("kolhapuri-") && baseId !== "kolhapuri-thecha") return "kolhapuri";
  if (baseId.startsWith("malvani-")) return "malvani";
  if (baseId.startsWith("khandeshi-")) return "khandeshi";
  if (baseId.startsWith("savji-") || baseId.startsWith("varhadi-")) return "savji-varhadi";
  if (category === "special") return "regional";
  if (baseId.startsWith("maharashtrian-")) return "vatan";
  if (baseId.endsWith("-chutney") || baseId === "kolhapuri-thecha") return "chutneys";
  if (baseId.startsWith("shreya-")) return "shreya";
  if (baseId.endsWith("-pickle")) return "pickles";
  if (baseId.startsWith("sawai-")) return "gift-boxes";
  if (baseId.startsWith("soham-")) return "soham";
  if (baseId.endsWith("-papad")) return "papad";
  if (baseId.startsWith("gajraj-")) return "gajraj";
  if (baseId.startsWith("rasoi-magic-")) return "rasoi-magic";
  if (baseId.startsWith("kokan-vasudha-")) return "kokan-vasudha";
  if (baseId.startsWith("konkani-")) return "konkani";
  if (baseId.startsWith("dedhiya-")) return "dedhiya";
  return "other";
}

const productDefinitions = [
  ["chatpat-masala", "चटपट मसाला", "basic", ["500g", "200g"]],
  ["onion-garlic-masala", "कांदा लसूण मसाला", "basic", ["500g", "200g"]],
  ["chilli-powder", "मिरची पावडर", "ground", ["500g", "200g"]],
  ["turmeric-powder", "हळद पावडर", "ground", ["500g", "200g"]],
  ["goda-masala", "गोडा मसाला", "basic", ["500g", "200g"]],
  ["sunday-special-garam-masala", "संडे स्पेशल गरम मसाला", "basic", ["500g", "200g"]],
  ["coriander-powder", "धने पावडर", "ground", ["200g"]],
  ["black-masala", "काळा मसाला", "basic", ["200g"]],
  ["cumin-powder", "जिरे पावडर", "ground", ["100g"]],
  ["cumin-whole", "जिरे", "whole", ["100g"]],
  ["mustard-seeds", "मोहरी", "whole", ["100g"]],

  ["kolhapuri-mutton-rassa", "कोल्हापुरी मटण रस्सा", "special", ["500g", "200g", "25g"]],
  ["kolhapuri-chicken-rassa", "कोल्हापुरी चिकन रस्सा", "special", ["500g", "200g", "25g"]],
  ["kolhapuri-misal", "कोल्हापुरी मिसळ", "special", ["500g", "25g"]],
  ["kolhapuri-mutton-sukka", "कोल्हापुरी मटण सुक्का", "special", ["500g", "25g"]],
  ["kolhapuri-chicken-sukka", "कोल्हापुरी चिकन सुक्का", "special", ["500g", "25g"]],
  ["kolhapuri-mutton-biryani", "कोल्हापुरी मटण बिर्याणी", "special", ["500g", "25g"]],
  ["kolhapuri-chicken-biryani", "कोल्हापुरी चिकन बिर्याणी", "special", ["500g", "25g"]],
  ["kolhapuri-bharli-vangi", "कोल्हापुरी भरली वांगी", "special", ["500g", "25g"]],
  ["kolhapuri-akha-masur", "कोल्हापुरी अख्खा मसूर", "special", ["25g"]],
  ["kolhapuri-anda-rassa", "कोल्हापुरी अंडा रस्सा", "special", ["25g"]],
  ["kolhapuri-pandhra-rassa", "कोल्हापुरी पांढरा रस्सा", "special", ["25g"]],
  ["kolhapuri-tambda-rassa", "कोल्हापुरी तांबडा रस्सा", "special", ["25g"]],

  ["malvani-fish-rassa", "मालवणी फिश रस्सा", "special", ["500g", "25g"]],
  ["malvani-fish-fry", "मालवणी फिश फ्राय", "special", ["500g", "25g"]],
  ["malvani-chicken-rassa", "मालवणी चिकन रस्सा", "special", ["500g", "25g"]],
  ["khandeshi-shevbhaji", "खान्देशी शेवभाजी", "special", ["500g", "25g"]],
  ["khandeshi-mutton-rassa", "खान्देशी मटण रस्सा", "special", ["500g", "25g"]],
  ["khandeshi-chicken-rassa", "खान्देशी चिकन रस्सा", "special", ["25g"]],
  ["savji-mutton-rassa", "सावजी मटण रस्सा", "special", ["500g", "25g"]],
  ["savji-chicken-rassa", "सावजी चिकन रस्सा", "special", ["500g", "25g"]],
  ["varhadi-mutton-rassa", "वऱ्हाडी मटण रस्सा", "special", ["500g", "25g"]],
  ["varhadi-chicken-rassa", "वऱ्हाडी चिकन रस्सा", "special", ["25g"]],

  ["mumbai-pavbhaji-masala", "मुंबई पावभाजी", "special", ["500g", "25g"]],
  ["dhangari-mutton-kalvan", "धनगरी मटण कालवण", "special", ["500g", "25g"]],
  ["puneri-misal", "पुणेरी मिसळ", "special", ["25g"]],
  ["nashik-misal", "नाशिक मिसळ", "special", ["25g"]],
  ["mumbai-prawn-rassa", "मुंबई कोळंबी रस्सा", "special", ["25g"]],
  ["agri-mutton-rassa", "आगरी मटण रस्सा", "special", ["25g"]],
  ["vegetable-biryani-masala", "व्हेज बिर्याणी", "special", ["25g"]],
  ["maharashtrian-lal-vatan", "महाराष्ट्रीयन लाल वाटण", "kitchen", ["50g"]],
  ["maharashtrian-kala-vatan", "महाराष्ट्रीयन काळं वाटण", "kitchen", ["50g"]],

  ["garlic-chutney", "लसूण चटणी", "kitchen", ["100g"]],
  ["peanut-chutney", "शेंगदाणा चटणी", "kitchen", ["100g"]],
  ["curry-leaf-chutney", "कढीपत्ता चटणी", "kitchen", ["100g"]],
  ["karala-chutney", "कारळं चटणी", "kitchen", ["100g"]],
  ["flaxseed-chutney", "जवस चटणी", "kitchen", ["100g"]],
  ["kolhapuri-thecha", "कोल्हापुरी ठेचा", "kitchen", ["100g"]],
  ["mango-pickle", "आंबा लोणचे", "kitchen", ["1kg", "500g", "350g", "200g"]],
  ["sweet-mango-pickle", "गोड आंबा", "kitchen", ["500g", "350g", "200g"]],
  ["lemon-pickle", "लिंबू", "kitchen", ["500g", "350g", "200g"]],
  ["sweet-lemon-pickle", "गोड लिंबू", "kitchen", ["500g", "350g", "200g"]],
  ["chilli-lemon-pickle", "मिरची लिंबू", "kitchen", ["500g", "350g", "200g"]],
  ["green-chilli-pickle", "हिरवी मिरची", "kitchen", ["200g"]],
  ["garlic-chilli-papad", "लसूण मिरची पापड", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["black-pepper-papad", "काळीमिरी पापड", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["sawai-veg-gift-box", "सवाई गिफ्ट बॉक्स - व्हेज", "other", ["स्मॉल", "बिग"]],
  ["sawai-nonveg-gift-box", "सवाई गिफ्ट बॉक्स - नॉन-व्हेज", "other", ["स्मॉल", "बिग"]],

  ["soham-thalipeeth-bhajani", "सोहम थालीपीठ भाजणी", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-upvas-bhajani", "सोहम उपवास भाजणी", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-ghavan-flour", "सोहम घावण पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-gharage-flour", "सोहम घारगे पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-modak-flour", "सोहम सुवासिक मोदक पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-satu-flour", "सोहम सातू पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-horsegram-flour", "सोहम कुळीथ पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-ragi-flour", "सोहम नाचणी पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-sorghum-flour", "सोहम ज्वारी पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-pearl-millet-flour", "सोहम बाजरी पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-ragi-satva", "सोहम नाचणी सत्त्व", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-dry-date-powder", "सोहम खारीक पावडर", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-metkoot", "सोहम मेतकूट", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-sandgi-chilli", "सोहम सांडगी मिरची", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-poha-mirgund", "सोहम पोहा मिरगुंड", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-potato-mirgund", "सोहम बटाटा मिरगुंड", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-ragi-mirgund", "सोहम नाचणी मिरगुंड", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["soham-ragi-papad", "सोहम नाचणी पापड", "other", ["पॅक आकार पुष्टी बाकी"]],

  ["shreya-green-thecha", "श्रेया हिरवा ठेचा", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["shreya-amla-pickle", "श्रेया आवळा लोणचे", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["shreya-garlic-pickle", "श्रेया लसूण लोणचे", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["shreya-turmeric-pickle", "श्रेया हळद लोणचे", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["gajraj-market-amti", "गजराज बाजार आमटी", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["gajraj-gulab-jamun", "गजराज गुलाब जामुन", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["gajraj-kashmiri-chilli", "गजराज काश्मिरी मिरची पावडर", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["rasoi-magic-paneer-tikka", "रसोई मॅजिक पनीर टिक्का", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["rasoi-magic-paneer-butter", "रसोई मॅजिक पनीर बटर", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["rasoi-magic-matar-paneer", "रसोई मॅजिक मटर पनीर", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["kokan-vasudha-kokum-sherbet", "कोकण वसुधा कोकम सरबत", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["kokan-vasudha-kokum-agal", "कोकण वसुधा कोकम आगळ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["konkani-amboli-flour", "कोकणी आंबोळी पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["konkani-vade-flour", "कोकणी वडे पीठ", "other", ["पॅक आकार पुष्टी बाकी"]],
  ["dedhiya-asafoetida-powder", "देढिया हिंग पावडर", "other", ["पॅक आकार पुष्टी बाकी"]]
];

const categoryDescriptions = {
  basic: "सवाई मेनूमधील मूलभूत मसाला.",
  special: "सवाई मेनूमधील प्रादेशिक मसाला.",
  whole: "सवाई मेनूमध्ये नमूद केलेला अख्खा मसाला.",
  ground: "सवाई मेनूमध्ये नमूद केलेला पावडर मसाला.",
  kitchen: "सवाई मेनूमधील चटणी, लोणचे किंवा स्वयंपाक साहित्य.",
  other: "सवाई मेनूमधील इतर ब्रँड किंवा उत्पादन."
};

const productSettings = {
  // Configure confirmed availability by generated product ID; false hides that pack size.
};

const productDetails = {
  // Add image and description overrides by base product ID or generated product ID.
};

window.SAWAI_PRODUCTS = Object.freeze(productDefinitions.flatMap(([baseId, name, category, units]) => {
  return units.map((unit, index) => {
    const unitSlug = unit.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const id = `${baseId}-${unitSlug || `variant-${index + 1}`}`;
    const settings = productSettings[id] || {};
    const details = productDetails[id] || productDetails[baseId] || {};
    return {
      id,
      baseId,
      name,
      category,
      menuSection: getMenuSectionId(baseId, category),
      image: details.image || "assets/product-placeholder.svg",
      description: details.description || categoryDescriptions[category],
      price: Object.prototype.hasOwnProperty.call(settings, "price") ? settings.price : null,
      unit,
      available: Object.prototype.hasOwnProperty.call(settings, "available") ? settings.available : null
    };
  });
}));
