export interface PlantDetailedInfo {
  id: string;
  name: string;
  botanicalName: string;
  commonName: string;
  familyName: string;
  ayushSystem: string;
  habitats: string;
  methodsOfCultivation: string;
  description: string;
  medicalUses: {
    category: string;
    uses: { name: string; description: string }[];
  }[];
  cultivationInfo: {
    season: string;
    climate: string;
    soilType: string;
    phRange: string;
    wateringSchedule: string;
    fertilizer: string;
    pestControl: string;
    harvestPeriod: string;
    yieldEstimation: string;
  };
}

export const plantDetails: PlantDetailedInfo[] = [
  {
    id: '1',
    name: 'Garlic',
    botanicalName: 'Allium sativum',
    commonName: 'Garlic, Lahsun, Vellulli',
    familyName: 'Amaryllidaceae (Onion family)',
    ayushSystem: 'Ayurveda',
    habitats: 'Native to Central Asia and northeastern Iran, cultivated worldwide in temperate and subtropical climates',
    methodsOfCultivation: 'Grown from cloves planted 2 inches deep, requires well-drained fertile soil, full sun, cool weather for bulb formation',
    description: 'Garlic is one of the oldest cultivated plants and has been used for over 5,000 years for both culinary and medicinal purposes. Known as "Rasona" in Ayurveda, it is considered a powerful rejuvenator and immune booster.',
    medicalUses: [
      {
        category: 'Cardiovascular Health',
        uses: [
          { name: 'Blood Pressure', description: 'Helps reduce high blood pressure naturally' },
          { name: 'Cholesterol', description: 'Lowers LDL cholesterol and total cholesterol levels' },
          { name: 'Blood Circulation', description: 'Improves blood flow and prevents clot formation' },
          { name: 'Heart Disease Prevention', description: 'Reduces risk of heart attacks and strokes' },
        ],
      },
      {
        category: 'Immune System',
        uses: [
          { name: 'Antimicrobial', description: 'Fights bacteria, viruses, fungi, and parasites' },
          { name: 'Cold & Flu', description: 'Reduces severity and duration of common cold' },
          { name: 'Immune Boost', description: 'Enhances immune cell function and response' },
        ],
      },
      {
        category: 'Digestive Health',
        uses: [
          { name: 'Digestion', description: 'Stimulates digestive enzymes and promotes gut health' },
          { name: 'Detoxification', description: 'Helps eliminate toxins and heavy metals from body' },
          { name: 'Anti-parasitic', description: 'Effective against intestinal worms and parasites' },
        ],
      },
      {
        category: 'General Health',
        uses: [
          { name: 'Antioxidant', description: 'Powerful antioxidant that protects cells from damage' },
          { name: 'Anti-inflammatory', description: 'Reduces inflammation throughout the body' },
          { name: 'Cancer Prevention', description: 'May help prevent certain types of cancer' },
        ],
      },
    ],
    cultivationInfo: {
      season: 'October-November (Rabi crop)',
      climate: 'Cool and humid, 12-24°C optimal',
      soilType: 'Well-drained loamy soil rich in organic matter',
      phRange: '6.0 - 7.0',
      wateringSchedule: 'Regular irrigation, reduce before harvest',
      fertilizer: 'FYM 20-25 tonnes/hectare, NPK 100:50:50',
      pestControl: 'Neem oil for thrips, crop rotation for diseases',
      harvestPeriod: '130-180 days after planting',
      yieldEstimation: '10-12 tonnes/hectare',
    },
  },
  {
    id: '2',
    name: 'Amla Tree',
    botanicalName: 'Phyllanthus emblica (syn. Emblica officinalis)',
    commonName: 'Indian Gooseberry, Amla, Amalaki',
    familyName: 'Phyllanthaceae (Leafflower family)',
    ayushSystem: 'Ayurveda',
    habitats: 'Native to tropical southeastern Asia, particularly India, grows in deciduous forests and cultivated areas',
    methodsOfCultivation: 'Propagated through seeds or budding, drought-tolerant once established, prefers subtropical climate with dry winters',
    description: 'Amla is considered the most important medicinal plant in Ayurveda and is known as "Dhatri" (the nurse). It is the richest natural source of Vitamin C and is a key ingredient in the famous Chyawanprash and Triphala formulations.',
    medicalUses: [
      {
        category: 'Immune & Rejuvenation',
        uses: [
          { name: 'Vitamin C Powerhouse', description: 'Contains 20 times more Vitamin C than oranges' },
          { name: 'Rasayana', description: 'Premier rejuvenating herb that promotes longevity' },
          { name: 'Immunity Boost', description: 'Strengthens immune system and fights infections' },
          { name: 'Antioxidant', description: 'Powerful free radical scavenger protecting cells' },
        ],
      },
      {
        category: 'Digestive Health',
        uses: [
          { name: 'Digestion', description: 'Stimulates digestive fire and improves absorption' },
          { name: 'Constipation', description: 'Natural mild laxative that regulates bowel movements' },
          { name: 'Acidity', description: 'Balances stomach acid and reduces hyperacidity' },
          { name: 'Liver Health', description: 'Protects liver and aids in detoxification' },
        ],
      },
      {
        category: 'Hair & Skin',
        uses: [
          { name: 'Hair Growth', description: 'Promotes hair growth and prevents premature graying' },
          { name: 'Hair Strength', description: 'Strengthens hair follicles and reduces hair fall' },
          { name: 'Skin Health', description: 'Improves skin complexion and reduces signs of aging' },
          { name: 'Wound Healing', description: 'Accelerates healing and tissue repair' },
        ],
      },
      {
        category: 'Metabolic Health',
        uses: [
          { name: 'Diabetes', description: 'Helps regulate blood sugar levels naturally' },
          { name: 'Heart Health', description: 'Reduces cholesterol and supports cardiovascular function' },
          { name: 'Eye Health', description: 'Improves vision and prevents eye disorders' },
        ],
      },
    ],
    cultivationInfo: {
      season: 'July-August (monsoon planting)',
      climate: 'Subtropical to tropical, 8-46°C, drought tolerant',
      soilType: 'Wide range of soils, prefers light to medium texture',
      phRange: '6.5 - 9.5 (tolerates alkaline soil)',
      wateringSchedule: 'Young plants need regular water, mature trees are drought hardy',
      fertilizer: '20-25 kg FYM per tree annually',
      pestControl: 'Relatively pest-free, watch for bark-eating caterpillars',
      harvestPeriod: '6-8 years for full bearing, fruits in Nov-Feb',
      yieldEstimation: '50-70 kg fruits per mature tree',
    },
  },
  {
    id: '3',
    name: 'Cannabis Plant',
    botanicalName: 'Cannabis sativa / Cannabis indica',
    commonName: 'Hemp, Bhang, Ganja, Marijuana',
    familyName: 'Cannabaceae (Hemp family)',
    ayushSystem: 'Ayurveda',
    habitats: 'Native to Central Asia and Indian subcontinent, grows in temperate and tropical regions worldwide',
    methodsOfCultivation: 'Grown from seeds, requires well-drained soil, full sun, warm temperatures. Note: Cultivation is regulated/restricted in many regions.',
    description: 'Cannabis has been used in traditional Indian medicine for thousands of years. In Ayurveda, it is known as "Vijaya" and is mentioned in ancient texts for its therapeutic properties. Note: Medical use should be under proper guidance and legal framework.',
    medicalUses: [
      {
        category: 'Pain Management',
        uses: [
          { name: 'Chronic Pain', description: 'Effective for managing chronic pain conditions' },
          { name: 'Neuropathic Pain', description: 'Helps with nerve-related pain and discomfort' },
          { name: 'Muscle Spasms', description: 'Reduces muscle spasms and tension' },
          { name: 'Arthritis', description: 'Alleviates joint pain and inflammation' },
        ],
      },
      {
        category: 'Neurological & Mental Health',
        uses: [
          { name: 'Anxiety', description: 'May help reduce anxiety symptoms (CBD-based)' },
          { name: 'Sleep Disorders', description: 'Aids in managing insomnia and sleep issues' },
          { name: 'Epilepsy', description: 'CBD shown to reduce seizures in certain conditions' },
          { name: 'PTSD', description: 'May help manage post-traumatic stress symptoms' },
        ],
      },
      {
        category: 'Digestive Health',
        uses: [
          { name: 'Appetite Stimulation', description: 'Increases appetite in patients with wasting conditions' },
          { name: 'Nausea Relief', description: 'Reduces nausea and vomiting, especially from chemotherapy' },
          { name: 'IBS', description: 'May help manage irritable bowel syndrome symptoms' },
        ],
      },
      {
        category: 'Ayurvedic Traditional Uses',
        uses: [
          { name: 'Bhang', description: 'Traditional preparation used during Holi festival' },
          { name: 'Digestive Aid', description: 'Used in small doses to improve digestion' },
          { name: 'Relaxation', description: 'Traditional use for stress and tension relief' },
        ],
      },
    ],
    cultivationInfo: {
      season: 'Spring to early summer planting',
      climate: 'Temperate to tropical, 20-30°C optimal',
      soilType: 'Well-drained, nutrient-rich loamy soil',
      phRange: '6.0 - 7.0',
      wateringSchedule: 'Regular watering, avoid waterlogging',
      fertilizer: 'High nitrogen during vegetative, phosphorus during flowering',
      pestControl: 'Integrated pest management, organic methods preferred',
      harvestPeriod: '3-4 months for hemp, varies for medicinal varieties',
      yieldEstimation: 'Varies by variety and purpose (fiber/seed/medicinal)',
    },
  },
  {
    id: '4',
    name: 'Aloe Vera',
    botanicalName: 'Aloe vera (syn. Aloe barbadensis)',
    commonName: 'Aloe Vera, Ghritkumari, Burn Plant',
    familyName: 'Asphodelaceae (Asphodel family)',
    ayushSystem: 'Ayurveda',
    habitats: 'Native to the Arabian Peninsula, grows in tropical, semi-tropical, and arid climates worldwide',
    methodsOfCultivation: 'Grown from offsets/pups, prefers well-drained sandy soil, full sun to partial shade, drought-tolerant, minimal water',
    description: 'Aloe Vera is often called the "Plant of Immortality" and has been used for thousands of years for its healing properties. The clear gel inside its thick, fleshy leaves contains over 75 active compounds with remarkable medicinal benefits.',
    medicalUses: [
      {
        category: 'Skin Health',
        uses: [
          { name: 'Hydration', description: 'Deeply moisturizes and soothes dry skin' },
          { name: 'Burns Treatment', description: 'Provides relief and aids healing of minor burns' },
          { name: 'Wounds', description: 'Helps in the healing of cuts and abrasions' },
          { name: 'Sunburn', description: 'Reduces inflammation and redness from sunburn' },
          { name: 'Acne', description: 'Helps reduce acne and soothe skin inflammation' },
          { name: 'Eczema & Psoriasis', description: 'Alleviates symptoms of these skin conditions' },
        ],
      },
      {
        category: 'Digestive Health',
        uses: [
          { name: 'Constipation', description: 'Acts as a mild laxative to ease constipation' },
          { name: 'Acid Reflux', description: 'Can help reduce symptoms of acid reflux and heartburn' },
          { name: 'Gut Health', description: 'Supports healthy digestive function' },
        ],
      },
      {
        category: 'Hair Care',
        uses: [
          { name: 'Scalp Health', description: 'Moisturizes the scalp and may help reduce dandruff' },
          { name: 'Hair Growth', description: 'May promote hair growth by stimulating circulation' },
          { name: 'Hair Conditioning', description: 'Natural conditioner for soft, shiny hair' },
        ],
      },
      {
        category: 'General Health',
        uses: [
          { name: 'Immune Support', description: 'Boosts the immune system with antioxidant properties' },
          { name: 'Blood Sugar', description: 'May help lower blood sugar levels in type 2 diabetes' },
          { name: 'Detoxification', description: 'Assists in detoxifying by promoting digestion' },
          { name: 'Anti-Inflammatory', description: 'Reduces inflammation in conditions like arthritis' },
        ],
      },
    ],
    cultivationInfo: {
      season: 'Year-round in warm climates',
      climate: 'Warm and dry, 20-30°C',
      soilType: 'Sandy, well-drained soil',
      phRange: '7.0 - 8.5',
      wateringSchedule: 'Moderate, allow soil to dry between watering',
      fertilizer: 'Low fertilizer needs, compost annually',
      pestControl: 'Watch for mealybugs and scale',
      harvestPeriod: '18-24 months for first harvest',
      yieldEstimation: '50-60 tonnes leaves/hectare/year',
    },
  },
  {
    id: '5',
    name: 'Hibiscus',
    botanicalName: 'Hibiscus rosa-sinensis',
    commonName: 'Hibiscus, Gudhal, China Rose, Jaswand',
    familyName: 'Malvaceae (Mallow family)',
    ayushSystem: 'Ayurveda',
    habitats: 'Native to tropical Asia, widely cultivated in tropical and subtropical regions worldwide as ornamental and medicinal plant',
    methodsOfCultivation: 'Propagated through stem cuttings, prefers full sun, regular watering, well-drained fertile soil, responds well to pruning',
    description: 'Hibiscus is known as "Japa" in Ayurveda and is sacred to Goddess Kali. Both the flower and leaves have extensive medicinal uses, particularly for hair care, menstrual health, and heart conditions.',
    medicalUses: [
      {
        category: 'Hair Health',
        uses: [
          { name: 'Hair Growth', description: 'Stimulates hair follicles and promotes hair growth' },
          { name: 'Premature Graying', description: 'Helps prevent and reduce premature graying of hair' },
          { name: 'Dandruff', description: 'Treats dandruff and dry scalp conditions' },
          { name: 'Hair Conditioning', description: 'Natural conditioner that makes hair soft and shiny' },
          { name: 'Hair Fall', description: 'Reduces hair fall and strengthens hair roots' },
        ],
      },
      {
        category: 'Cardiovascular Health',
        uses: [
          { name: 'Blood Pressure', description: 'Helps lower high blood pressure naturally' },
          { name: 'Cholesterol', description: 'May help reduce LDL cholesterol levels' },
          { name: 'Heart Health', description: 'Supports overall cardiovascular function' },
        ],
      },
      {
        category: 'Women\'s Health',
        uses: [
          { name: 'Menstrual Disorders', description: 'Regulates menstrual cycle and reduces cramps' },
          { name: 'Hormone Balance', description: 'Helps balance female hormones naturally' },
          { name: 'PCOS', description: 'May help manage polycystic ovary syndrome symptoms' },
        ],
      },
      {
        category: 'General Health',
        uses: [
          { name: 'Antioxidant', description: 'Rich in antioxidants that protect cells' },
          { name: 'Fever', description: 'Traditional remedy for reducing fever' },
          { name: 'Skin Health', description: 'Improves complexion and treats skin disorders' },
          { name: 'Weight Loss', description: 'May aid in weight management' },
        ],
      },
    ],
    cultivationInfo: {
      season: 'Spring and monsoon (March-August)',
      climate: 'Tropical and subtropical, 15-35°C',
      soilType: 'Well-drained, fertile loamy soil',
      phRange: '6.0 - 7.0',
      wateringSchedule: 'Regular watering, keep soil moist but not waterlogged',
      fertilizer: 'Balanced NPK fertilizer monthly during growing season',
      pestControl: 'Watch for aphids, mealybugs, and hibiscus beetle',
      harvestPeriod: 'Flowers available year-round after establishment',
      yieldEstimation: '200-300 flowers per plant annually',
    },
  },
  {
    id: '6',
    name: 'Lupine',
    botanicalName: 'Lupinus spp.',
    commonName: 'Lupine, Lupin, Bluebonnet',
    familyName: 'Fabaceae (Legume family)',
    ayushSystem: 'Unani',
    habitats: 'Native to Mediterranean region and Americas, grows in temperate climates with cool, moist conditions',
    methodsOfCultivation: 'Grown from seeds, nitrogen-fixing legume, prefers acidic to neutral soil, cool climate, full sun to partial shade',
    description: 'Lupine has been used for centuries as both food and medicine. As a nitrogen-fixing legume, it improves soil fertility. The seeds (after processing to remove alkaloids) are highly nutritious and used in traditional medicine for various conditions.',
    medicalUses: [
      {
        category: 'Nutritional Benefits',
        uses: [
          { name: 'High Protein', description: 'Contains 35-40% protein, excellent plant protein source' },
          { name: 'Fiber Rich', description: 'High fiber content supports digestive health' },
          { name: 'Low Glycemic', description: 'Suitable for diabetic diets due to low GI' },
          { name: 'Mineral Rich', description: 'Good source of iron, zinc, and magnesium' },
        ],
      },
      {
        category: 'Digestive Health',
        uses: [
          { name: 'Gut Health', description: 'Prebiotic properties support beneficial gut bacteria' },
          { name: 'Constipation', description: 'High fiber helps regulate bowel movements' },
          { name: 'Blood Sugar', description: 'Helps stabilize blood sugar after meals' },
        ],
      },
      {
        category: 'Cardiovascular Health',
        uses: [
          { name: 'Cholesterol', description: 'May help reduce LDL cholesterol levels' },
          { name: 'Blood Pressure', description: 'Arginine content may support healthy blood pressure' },
          { name: 'Heart Health', description: 'Overall cardiovascular protective effects' },
        ],
      },
      {
        category: 'Skin & External Uses',
        uses: [
          { name: 'Skin Softening', description: 'Traditional use for softening and beautifying skin' },
          { name: 'Skin Disorders', description: 'Used externally for certain skin conditions' },
          { name: 'Anti-inflammatory', description: 'May reduce skin inflammation' },
        ],
      },
    ],
    cultivationInfo: {
      season: 'Early spring or fall planting',
      climate: 'Cool temperate, 15-25°C optimal',
      soilType: 'Well-drained, sandy to loamy, slightly acidic',
      phRange: '5.5 - 7.0',
      wateringSchedule: 'Moderate, drought tolerant once established',
      fertilizer: 'Minimal (nitrogen-fixing), phosphorus beneficial',
      pestControl: 'Watch for aphids and fungal diseases',
      harvestPeriod: '100-150 days to maturity',
      yieldEstimation: '1.5-2.5 tonnes seeds/hectare',
    },
  },
  {
    id: '7',
    name: 'Neem Tree',
    botanicalName: 'Azadirachta indica',
    commonName: 'Neem, Indian Lilac, Margosa',
    familyName: 'Meliaceae (Mahogany family)',
    ayushSystem: 'Ayurveda',
    habitats: 'Native to Indian subcontinent, grows in tropical and semi-tropical regions, tolerates poor soil and drought conditions',
    methodsOfCultivation: 'Grown from seeds or stem cuttings, extremely hardy, requires minimal care, drought resistant once established',
    description: 'Known as "Sarva Roga Nivarini" (cure for all ailments) and the "Village Pharmacy", Neem is one of the most versatile medicinal plants. Every part of the tree—leaves, bark, flowers, fruits, seeds, and roots—has therapeutic value.',
    medicalUses: [
      {
        category: 'Skin Health',
        uses: [
          { name: 'Acne Treatment', description: 'Antibacterial properties help clear acne and pimples' },
          { name: 'Eczema & Psoriasis', description: 'Soothes inflammatory skin conditions' },
          { name: 'Wound Healing', description: 'Accelerates healing of cuts and wounds' },
          { name: 'Skin Infections', description: 'Treats fungal and bacterial skin infections' },
        ],
      },
      {
        category: 'Oral Health',
        uses: [
          { name: 'Dental Care', description: 'Prevents cavities, gingivitis, and bad breath' },
          { name: 'Gum Health', description: 'Strengthens gums and prevents bleeding' },
          { name: 'Mouth Ulcers', description: 'Helps heal mouth sores and ulcers' },
        ],
      },
      {
        category: 'Blood & Immunity',
        uses: [
          { name: 'Blood Purifier', description: 'Detoxifies blood and removes toxins' },
          { name: 'Immunity Boost', description: 'Strengthens immune system response' },
          { name: 'Antimicrobial', description: 'Fights bacteria, viruses, and parasites' },
        ],
      },
      {
        category: 'Metabolic Health',
        uses: [
          { name: 'Diabetes Management', description: 'Helps regulate blood sugar levels' },
          { name: 'Liver Support', description: 'Protects and supports liver function' },
          { name: 'Digestive Health', description: 'Aids digestion and eliminates parasites' },
        ],
      },
    ],
    cultivationInfo: {
      season: 'Monsoon (June-July)',
      climate: 'Tropical to semi-arid, 21-32°C',
      soilType: 'All types, tolerates poor soil',
      phRange: '6.2 - 7.0',
      wateringSchedule: 'Minimal once established, drought resistant',
      fertilizer: 'Minimal requirement, organic manure',
      pestControl: 'Naturally pest resistant',
      harvestPeriod: '3-5 years for mature tree',
      yieldEstimation: '30-50 kg fruits per tree/year',
    },
  },
  {
    id: '8',
    name: 'Turmeric Plant',
    botanicalName: 'Curcuma longa',
    commonName: 'Turmeric, Haldi, Indian Saffron',
    familyName: 'Zingiberaceae (Ginger family)',
    ayushSystem: 'Ayurveda',
    habitats: 'Native to Indian subcontinent and Southeast Asia, grows in tropical regions with high rainfall and humidity',
    methodsOfCultivation: 'Propagated through rhizome pieces, requires rich loamy soil, regular irrigation, warm humid climate',
    description: 'Known as the "Golden Spice of Life", Turmeric has been used for over 4000 years in Ayurvedic medicine. Its active compound Curcumin is one of the most studied natural compounds with powerful anti-inflammatory and antioxidant properties.',
    medicalUses: [
      {
        category: 'Anti-Inflammatory',
        uses: [
          { name: 'Arthritis Relief', description: 'Reduces joint pain and inflammation' },
          { name: 'Chronic Inflammation', description: 'Fights systemic inflammation in the body' },
          { name: 'Muscle Recovery', description: 'Speeds up recovery after physical activity' },
        ],
      },
      {
        category: 'Antioxidant Properties',
        uses: [
          { name: 'Free Radical Protection', description: 'Neutralizes harmful free radicals' },
          { name: 'Anti-Aging', description: 'Protects cells from premature aging' },
          { name: 'DNA Protection', description: 'Shields DNA from oxidative damage' },
        ],
      },
      {
        category: 'Digestive Health',
        uses: [
          { name: 'Digestion Enhancement', description: 'Stimulates bile production and improves digestion' },
          { name: 'Bloating Relief', description: 'Reduces gas and bloating' },
          { name: 'Gut Health', description: 'Supports healthy gut microbiome' },
        ],
      },
      {
        category: 'Skin & Wound Healing',
        uses: [
          { name: 'Wound Healing', description: 'Accelerates wound healing and tissue repair' },
          { name: 'Skin Glow', description: 'Promotes radiant and healthy skin' },
          { name: 'Skin Infections', description: 'Treats various skin conditions and infections' },
        ],
      },
    ],
    cultivationInfo: {
      season: 'April-May with onset of monsoon',
      climate: 'Tropical, 20-30°C with high humidity',
      soilType: 'Rich loamy or alluvial soil',
      phRange: '4.5 - 7.5',
      wateringSchedule: 'Regular irrigation, 15-20 times',
      fertilizer: 'NPK 60:50:120 kg/hectare',
      pestControl: 'Dithane M-45 for leaf blotch',
      harvestPeriod: '7-9 months',
      yieldEstimation: '20-25 tonnes fresh rhizomes/hectare',
    },
  },
  {
    id: '9',
    name: 'Rosemary',
    botanicalName: 'Salvia rosmarinus (syn. Rosmarinus officinalis)',
    commonName: 'Rosemary, Gulmehendi, Rusmari',
    familyName: 'Lamiaceae (Mint family)',
    ayushSystem: 'Unani',
    habitats: 'Native to Mediterranean region, grows in warm temperate climates, coastal areas, and rocky hillsides',
    methodsOfCultivation: 'Propagated through cuttings or seeds, prefers well-drained alkaline soil, full sun, drought tolerant once established',
    description: 'Rosemary is known as the "herb of remembrance" and has been used for centuries for its cognitive-enhancing and aromatic properties. It is rich in antioxidants and has powerful antimicrobial effects.',
    medicalUses: [
      {
        category: 'Cognitive Health',
        uses: [
          { name: 'Memory Enhancement', description: 'Improves memory retention and recall' },
          { name: 'Mental Clarity', description: 'Enhances focus, concentration, and alertness' },
          { name: 'Neuroprotection', description: 'Protects brain cells from oxidative damage' },
          { name: 'Mood Enhancement', description: 'Helps reduce stress and improve mood' },
        ],
      },
      {
        category: 'Digestive Health',
        uses: [
          { name: 'Digestion', description: 'Stimulates appetite and aids digestion' },
          { name: 'Bloating', description: 'Reduces gas and bloating' },
          { name: 'Liver Support', description: 'Supports liver function and bile flow' },
        ],
      },
      {
        category: 'Hair & Skin',
        uses: [
          { name: 'Hair Growth', description: 'Stimulates hair follicles and promotes hair growth' },
          { name: 'Dandruff', description: 'Helps reduce dandruff and scalp irritation' },
          { name: 'Skin Health', description: 'Anti-aging properties benefit skin health' },
        ],
      },
      {
        category: 'General Health',
        uses: [
          { name: 'Antimicrobial', description: 'Fights bacteria, fungi, and viruses' },
          { name: 'Anti-inflammatory', description: 'Reduces inflammation and pain' },
          { name: 'Circulation', description: 'Improves blood circulation throughout the body' },
          { name: 'Immune Support', description: 'Boosts immune system function' },
        ],
      },
    ],
    cultivationInfo: {
      season: 'Spring planting (March-April)',
      climate: 'Mediterranean, warm temperate, 15-25°C',
      soilType: 'Well-drained, sandy or loamy, slightly alkaline',
      phRange: '6.0 - 8.0',
      wateringSchedule: 'Low to moderate, drought tolerant',
      fertilizer: 'Light feeding, avoid over-fertilization',
      pestControl: 'Generally pest-resistant, watch for spider mites',
      harvestPeriod: 'Year-round once established (after 1 year)',
      yieldEstimation: '2-3 kg fresh herbs per plant annually',
    },
  },
];

export const getPlantById = (id: string): PlantDetailedInfo | undefined => {
  return plantDetails.find(plant => plant.id === id);
};
