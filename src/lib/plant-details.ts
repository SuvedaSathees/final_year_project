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
    name: 'Tulsi (Holy Basil)',
    botanicalName: 'Ocimum tenuiflorum (syn. Ocimum sanctum)',
    commonName: 'Holy Basil, Tulsi, Sacred Basil',
    familyName: 'Lamiaceae (Mint family)',
    ayushSystem: 'Ayurveda',
    habitats: 'Native to the Indian subcontinent, widely cultivated throughout Southeast Asia, tropical and subtropical regions',
    methodsOfCultivation: 'Grown from seeds or stem cuttings, prefers warm climate, well-drained fertile soil, full sunlight, regular watering',
    description: 'Known as the "Queen of Herbs" in Ayurveda, Tulsi is sacred in Hindu tradition and is revered for its spiritual and medicinal significance. It is an adaptogen that helps the body cope with stress and promotes longevity.',
    medicalUses: [
      {
        category: 'Respiratory Health',
        uses: [
          { name: 'Cold & Cough', description: 'Relieves symptoms of cold, cough, and congestion' },
          { name: 'Asthma', description: 'Helps manage asthmatic conditions and breathing difficulties' },
          { name: 'Bronchitis', description: 'Provides relief from bronchial inflammation' },
        ],
      },
      {
        category: 'Stress & Mental Health',
        uses: [
          { name: 'Adaptogenic', description: 'Helps body adapt to stress and promotes mental balance' },
          { name: 'Anxiety Relief', description: 'Reduces anxiety and promotes calmness' },
          { name: 'Cognitive Function', description: 'Enhances memory and concentration' },
        ],
      },
      {
        category: 'Immune System',
        uses: [
          { name: 'Immunity Booster', description: 'Strengthens immune response against infections' },
          { name: 'Antimicrobial', description: 'Fights bacterial, viral, and fungal infections' },
          { name: 'Antioxidant', description: 'Protects cells from oxidative damage' },
        ],
      },
      {
        category: 'Digestive Health',
        uses: [
          { name: 'Digestion', description: 'Improves digestive function and appetite' },
          { name: 'Bloating', description: 'Reduces gas and bloating' },
        ],
      },
    ],
    cultivationInfo: {
      season: 'Spring to Early Summer (March-June)',
      climate: 'Tropical and subtropical, 20-35°C',
      soilType: 'Well-drained, fertile loamy soil',
      phRange: '6.0 - 7.5',
      wateringSchedule: 'Regular watering, twice daily in summer',
      fertilizer: 'Organic compost, vermicompost',
      pestControl: 'Neem oil spray for aphids',
      harvestPeriod: '90-100 days after planting',
      yieldEstimation: '4-5 kg per plant annually',
    },
  },
  {
    id: '2',
    name: 'Ashwagandha',
    botanicalName: 'Withania somnifera',
    commonName: 'Indian Ginseng, Winter Cherry, Ashwagandha',
    familyName: 'Solanaceae (Nightshade family)',
    ayushSystem: 'Ayurveda',
    habitats: 'Native to India, North Africa, and Middle East. Grows in dry regions, arid zones, and subtropical areas',
    methodsOfCultivation: 'Grown from seeds, prefers dry climate, sandy loam soil, minimal water requirement, drought tolerant',
    description: 'Ashwagandha is one of the most powerful herbs in Ayurvedic healing. Known as "Indian Ginseng", it is classified as a Rasayana (rejuvenator) and is renowned for its ability to boost strength, vitality, and cognitive function.',
    medicalUses: [
      {
        category: 'Stress & Anxiety',
        uses: [
          { name: 'Cortisol Reduction', description: 'Significantly reduces cortisol levels and stress response' },
          { name: 'Anxiety Relief', description: 'Alleviates symptoms of anxiety and panic' },
          { name: 'Depression', description: 'May help improve symptoms of depression' },
        ],
      },
      {
        category: 'Energy & Vitality',
        uses: [
          { name: 'Energy Boost', description: 'Increases overall energy and reduces fatigue' },
          { name: 'Physical Endurance', description: 'Enhances physical performance and stamina' },
          { name: 'Muscle Strength', description: 'Supports muscle growth and recovery' },
        ],
      },
      {
        category: 'Cognitive Function',
        uses: [
          { name: 'Memory', description: 'Improves memory retention and recall' },
          { name: 'Focus', description: 'Enhances concentration and mental clarity' },
          { name: 'Neuroprotection', description: 'Protects brain cells from degeneration' },
        ],
      },
      {
        category: 'Hormonal Balance',
        uses: [
          { name: 'Thyroid Support', description: 'Helps regulate thyroid hormone levels' },
          { name: 'Testosterone', description: 'May boost testosterone levels in men' },
          { name: 'Fertility', description: 'Supports reproductive health in both genders' },
        ],
      },
    ],
    cultivationInfo: {
      season: 'Monsoon (July-August)',
      climate: 'Semi-arid to subtropical, 20-35°C',
      soilType: 'Sandy loam, well-drained',
      phRange: '7.5 - 8.0',
      wateringSchedule: 'Moderate, drought tolerant once established',
      fertilizer: 'FYM at 10 tonnes/hectare',
      pestControl: 'Organic pesticides for mites',
      harvestPeriod: '150-180 days',
      yieldEstimation: '500-700 kg dried roots/hectare',
    },
  },
  {
    id: '3',
    name: 'Brahmi',
    botanicalName: 'Bacopa monnieri',
    commonName: 'Brahmi, Water Hyssop, Herb of Grace',
    familyName: 'Plantaginaceae (Plantain family)',
    ayushSystem: 'Ayurveda',
    habitats: 'Native to wetlands of India, grows in marshy areas, ponds, and waterlogged regions throughout Asia, Africa, and Americas',
    methodsOfCultivation: 'Propagated through stem cuttings, thrives in wet/marshy conditions, requires constant moisture, partial shade to full sun',
    description: 'Brahmi is a legendary nootropic herb named after Lord Brahma, the creator in Hindu mythology. It has been used for over 3000 years to enhance memory, learning, and cognitive function.',
    medicalUses: [
      {
        category: 'Cognitive Enhancement',
        uses: [
          { name: 'Memory Improvement', description: 'Significantly enhances short and long-term memory' },
          { name: 'Learning Ability', description: 'Improves speed of learning and information retention' },
          { name: 'Mental Clarity', description: 'Promotes clear thinking and mental focus' },
        ],
      },
      {
        category: 'Neurological Health',
        uses: [
          { name: 'Neuroprotection', description: 'Protects neurons from oxidative damage' },
          { name: 'Brain Cell Regeneration', description: 'Supports growth of new nerve cells' },
          { name: 'Alzheimer\'s Prevention', description: 'May help prevent cognitive decline' },
        ],
      },
      {
        category: 'Mental Health',
        uses: [
          { name: 'Anxiety Relief', description: 'Reduces anxiety and promotes relaxation' },
          { name: 'Stress Management', description: 'Helps manage chronic stress' },
          { name: 'ADHD Support', description: 'May help improve attention in children and adults' },
        ],
      },
      {
        category: 'General Health',
        uses: [
          { name: 'Antioxidant', description: 'Powerful free radical scavenging properties' },
          { name: 'Anti-inflammatory', description: 'Reduces inflammation in the body' },
          { name: 'Digestive Aid', description: 'Supports healthy digestion' },
        ],
      },
    ],
    cultivationInfo: {
      season: 'Throughout the year in tropical climates',
      climate: 'Tropical, humid, 25-35°C',
      soilType: 'Marshy, waterlogged areas',
      phRange: '6.0 - 7.0',
      wateringSchedule: 'Constant moisture, grows in water',
      fertilizer: 'Nitrogen-rich organic fertilizers',
      pestControl: 'Rarely affected by pests',
      harvestPeriod: '90-120 days',
      yieldEstimation: '3-4 tonnes fresh herb/hectare',
    },
  },
  {
    id: '4',
    name: 'Neem',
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
    id: '5',
    name: 'Turmeric',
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
    id: '6',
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
        category: 'Oral Health',
        uses: [
          { name: 'Gum Health', description: 'Helps soothe gums and reduces plaque buildup' },
          { name: 'Mouth Sores', description: 'Aids in the healing of mouth ulcers and sores' },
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
];

export const getPlantById = (id: string): PlantDetailedInfo | undefined => {
  return plantDetails.find(plant => plant.id === id);
};
