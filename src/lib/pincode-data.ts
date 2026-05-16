// Indian Pincode to Climate Zone mapping
export interface RegionInfo {
  state: string;
  district: string;
  climateZone: 'hot' | 'humid' | 'dry' | 'moderate' | 'cold';
  averageTemperature: string;
  rainfall: string;
  bestSeason: string;
}

// Sample pincode data for major regions
const pincodeDatabase: Record<string, RegionInfo> = {
  // Tamil Nadu (Extended)
  '600040': { state: 'Tamil Nadu', district: 'Chennai', climateZone: 'humid', averageTemperature: '28-35°C', rainfall: '1200mm', bestSeason: 'Oct-Feb' },
  '600100': { state: 'Tamil Nadu', district: 'Chennai', climateZone: 'humid', averageTemperature: '28-35°C', rainfall: '1200mm', bestSeason: 'Oct-Feb' },
  '600116': { state: 'Tamil Nadu', district: 'Chennai', climateZone: 'humid', averageTemperature: '28-35°C', rainfall: '1200mm', bestSeason: 'Oct-Feb' },

  '638001': { state: 'Tamil Nadu', district: 'Erode', climateZone: 'moderate', averageTemperature: '24-36°C', rainfall: '700mm', bestSeason: 'Sep-Mar' },
  '638002': { state: 'Tamil Nadu', district: 'Erode', climateZone: 'moderate', averageTemperature: '24-36°C', rainfall: '700mm', bestSeason: 'Sep-Mar' },
  '638003': { state: 'Tamil Nadu', district: 'Erode', climateZone: 'moderate', averageTemperature: '24-36°C', rainfall: '700mm', bestSeason: 'Sep-Mar' },
  '638011': { state: 'Tamil Nadu', district: 'Erode', climateZone: 'moderate', averageTemperature: '24-36°C', rainfall: '700mm', bestSeason: 'Sep-Mar' },
  '638183': { state: 'Tamil Nadu', district: 'Komarapalayam', climateZone: 'moderate', averageTemperature: '24-36°C', rainfall: '650mm', bestSeason: 'Sep-Mar' },

  '641002': { state: 'Tamil Nadu', district: 'Coimbatore', climateZone: 'moderate', averageTemperature: '22-32°C', rainfall: '700mm', bestSeason: 'Sep-Mar' },
  '641004': { state: 'Tamil Nadu', district: 'Coimbatore', climateZone: 'moderate', averageTemperature: '22-32°C', rainfall: '700mm', bestSeason: 'Sep-Mar' },
  '641014': { state: 'Tamil Nadu', district: 'Coimbatore', climateZone: 'moderate', averageTemperature: '22-32°C', rainfall: '700mm', bestSeason: 'Sep-Mar' },

  '636001': { state: 'Tamil Nadu', district: 'Salem', climateZone: 'hot', averageTemperature: '25-37°C', rainfall: '900mm', bestSeason: 'Oct-Feb' },
  '636004': { state: 'Tamil Nadu', district: 'Salem', climateZone: 'hot', averageTemperature: '25-37°C', rainfall: '900mm', bestSeason: 'Oct-Feb' },
  '636007': { state: 'Tamil Nadu', district: 'Salem', climateZone: 'hot', averageTemperature: '25-37°C', rainfall: '900mm', bestSeason: 'Oct-Feb' },

  '620001': { state: 'Tamil Nadu', district: 'Tiruchirappalli', climateZone: 'hot', averageTemperature: '26-38°C', rainfall: '800mm', bestSeason: 'Oct-Feb' },
  '620003': { state: 'Tamil Nadu', district: 'Tiruchirappalli', climateZone: 'hot', averageTemperature: '26-38°C', rainfall: '800mm', bestSeason: 'Oct-Feb' },

  '613001': { state: 'Tamil Nadu', district: 'Thanjavur', climateZone: 'humid', averageTemperature: '25-36°C', rainfall: '1000mm', bestSeason: 'Oct-Feb' },

  '627001': { state: 'Tamil Nadu', district: 'Tirunelveli', climateZone: 'hot', averageTemperature: '26-38°C', rainfall: '900mm', bestSeason: 'Oct-Feb' },

  '628001': { state: 'Tamil Nadu', district: 'Thoothukudi', climateZone: 'humid', averageTemperature: '27-37°C', rainfall: '650mm', bestSeason: 'Oct-Feb' },

  '629001': { state: 'Tamil Nadu', district: 'Nagercoil', climateZone: 'humid', averageTemperature: '24-34°C', rainfall: '1400mm', bestSeason: 'Oct-Feb' },

  '605001': { state: 'Tamil Nadu', district: 'Puducherry Region', climateZone: 'humid', averageTemperature: '26-34°C', rainfall: '1200mm', bestSeason: 'Oct-Feb' },

  '643001': { state: 'Tamil Nadu', district: 'Ooty', climateZone: 'cold', averageTemperature: '5-22°C', rainfall: '1200mm', bestSeason: 'Mar-Jun' },

  '635001': { state: 'Tamil Nadu', district: 'Krishnagiri', climateZone: 'moderate', averageTemperature: '23-34°C', rainfall: '850mm', bestSeason: 'Sep-Mar' },

  '632001': { state: 'Tamil Nadu', district: 'Vellore', climateZone: 'hot', averageTemperature: '25-38°C', rainfall: '900mm', bestSeason: 'Oct-Feb' },

  // Kerala
  '682001': { state: 'Kerala', district: 'Ernakulam', climateZone: 'humid', averageTemperature: '24-32°C', rainfall: '3000mm', bestSeason: 'Oct-May' },
  '695001': { state: 'Kerala', district: 'Thiruvananthapuram', climateZone: 'humid', averageTemperature: '24-33°C', rainfall: '1800mm', bestSeason: 'Oct-May' },

  // Karnataka
  '560001': { state: 'Karnataka', district: 'Bangalore', climateZone: 'moderate', averageTemperature: '18-32°C', rainfall: '970mm', bestSeason: 'Aug-Mar' },
  '570001': { state: 'Karnataka', district: 'Mysore', climateZone: 'moderate', averageTemperature: '20-34°C', rainfall: '780mm', bestSeason: 'Aug-Mar' },

  // Maharashtra
  '400001': { state: 'Maharashtra', district: 'Mumbai', climateZone: 'humid', averageTemperature: '24-33°C', rainfall: '2200mm', bestSeason: 'Oct-May' },
  '411001': { state: 'Maharashtra', district: 'Pune', climateZone: 'moderate', averageTemperature: '19-35°C', rainfall: '720mm', bestSeason: 'Sep-Mar' },

  // Gujarat
  '380001': { state: 'Gujarat', district: 'Ahmedabad', climateZone: 'dry', averageTemperature: '22-42°C', rainfall: '800mm', bestSeason: 'Oct-Mar' },
  '395001': { state: 'Gujarat', district: 'Surat', climateZone: 'humid', averageTemperature: '24-38°C', rainfall: '1200mm', bestSeason: 'Oct-Apr' },

  // Rajasthan
  '302001': { state: 'Rajasthan', district: 'Jaipur', climateZone: 'dry', averageTemperature: '15-42°C', rainfall: '650mm', bestSeason: 'Oct-Mar' },
  '342001': { state: 'Rajasthan', district: 'Jodhpur', climateZone: 'dry', averageTemperature: '18-45°C', rainfall: '350mm', bestSeason: 'Nov-Feb' },

  // Delhi NCR
  '110001': { state: 'Delhi', district: 'Central Delhi', climateZone: 'dry', averageTemperature: '12-42°C', rainfall: '800mm', bestSeason: 'Oct-Mar' },
  '201001': { state: 'Uttar Pradesh', district: 'Ghaziabad', climateZone: 'dry', averageTemperature: '12-42°C', rainfall: '850mm', bestSeason: 'Oct-Mar' },

  // Uttar Pradesh
  '226001': { state: 'Uttar Pradesh', district: 'Lucknow', climateZone: 'dry', averageTemperature: '15-40°C', rainfall: '1000mm', bestSeason: 'Oct-Mar' },
  '282001': { state: 'Uttar Pradesh', district: 'Agra', climateZone: 'dry', averageTemperature: '14-42°C', rainfall: '650mm', bestSeason: 'Oct-Mar' },

  // West Bengal
  '700001': { state: 'West Bengal', district: 'Kolkata', climateZone: 'humid', averageTemperature: '20-36°C', rainfall: '1600mm', bestSeason: 'Oct-Mar' },

  // Madhya Pradesh
  '462001': { state: 'Madhya Pradesh', district: 'Bhopal', climateZone: 'moderate', averageTemperature: '18-40°C', rainfall: '1100mm', bestSeason: 'Oct-Mar' },

  // Andhra Pradesh & Telangana
  '500001': { state: 'Telangana', district: 'Hyderabad', climateZone: 'hot', averageTemperature: '22-40°C', rainfall: '800mm', bestSeason: 'Sep-Feb' },
  '520001': { state: 'Andhra Pradesh', district: 'Vijayawada', climateZone: 'hot', averageTemperature: '24-42°C', rainfall: '980mm', bestSeason: 'Oct-Feb' },

  // Himachal & Uttarakhand
  '171001': { state: 'Himachal Pradesh', district: 'Shimla', climateZone: 'cold', averageTemperature: '5-25°C', rainfall: '1600mm', bestSeason: 'Mar-Jun, Sep-Nov' },
  '248001': { state: 'Uttarakhand', district: 'Dehradun', climateZone: 'moderate', averageTemperature: '10-35°C', rainfall: '2000mm', bestSeason: 'Mar-Jun, Sep-Nov' },
};

export const getRegionByPincode = (pincode: string): RegionInfo | null => {
  // Direct match
  if (pincodeDatabase[pincode]) {
    return pincodeDatabase[pincode];
  }

  // Try matching first 3 digits (postal zone)
  const prefix = pincode.substring(0, 3);
  const prefixMap: Record<string, RegionInfo> = {
    '600': { state: 'Tamil Nadu', district: 'Chennai Region', climateZone: 'humid', averageTemperature: '28-35°C', rainfall: '1200mm', bestSeason: 'Oct-Feb' },
    '641': { state: 'Tamil Nadu', district: 'Coimbatore Region', climateZone: 'moderate', averageTemperature: '22-32°C', rainfall: '700mm', bestSeason: 'Sep-Mar' },
    '682': { state: 'Kerala', district: 'Ernakulam Region', climateZone: 'humid', averageTemperature: '24-32°C', rainfall: '3000mm', bestSeason: 'Oct-May' },
    '560': { state: 'Karnataka', district: 'Bangalore Region', climateZone: 'moderate', averageTemperature: '18-32°C', rainfall: '970mm', bestSeason: 'Aug-Mar' },
    '400': { state: 'Maharashtra', district: 'Mumbai Region', climateZone: 'humid', averageTemperature: '24-33°C', rainfall: '2200mm', bestSeason: 'Oct-May' },
    '411': { state: 'Maharashtra', district: 'Pune Region', climateZone: 'moderate', averageTemperature: '19-35°C', rainfall: '720mm', bestSeason: 'Sep-Mar' },
    '110': { state: 'Delhi', district: 'Delhi NCR', climateZone: 'dry', averageTemperature: '12-42°C', rainfall: '800mm', bestSeason: 'Oct-Mar' },
    '302': { state: 'Rajasthan', district: 'Jaipur Region', climateZone: 'dry', averageTemperature: '15-42°C', rainfall: '650mm', bestSeason: 'Oct-Mar' },
    '700': { state: 'West Bengal', district: 'Kolkata Region', climateZone: 'humid', averageTemperature: '20-36°C', rainfall: '1600mm', bestSeason: 'Oct-Mar' },
    '500': { state: 'Telangana', district: 'Hyderabad Region', climateZone: 'hot', averageTemperature: '22-40°C', rainfall: '800mm', bestSeason: 'Sep-Feb' },
  };

  if (prefixMap[prefix]) {
    return prefixMap[prefix];
  }

  return null;
};

export const isValidIndianPincode = (pincode: string): boolean => {
  const pincodeRegex = /^[1-9][0-9]{5}$/;
  return pincodeRegex.test(pincode);
};

export const getClimateRecommendations = (climateZone: string, plantName: string): {
  watering: string;
  soilTips: string;
  sowingTime: string;
  fertilizer: string;
  regionalTip: string;
} => {
  const baseRecommendations = {
    hot: {
      watering: 'Water early morning (5-7 AM) and evening (5-7 PM). Avoid midday watering.',
      soilTips: 'Add mulch 2-3 inches thick to retain moisture. Use compost to improve water retention.',
      sowingTime: 'Best to sow during monsoon or winter months. Avoid extreme summer.',
      fertilizer: 'Apply fertilizer in split doses. Use slow-release organic fertilizers.',
      regionalTip: `In hot climates, provide shade for ${plantName} during peak summer using shade cloth or companion planting.`,
    },
    humid: {
      watering: 'Water moderately. Check soil moisture - overwatering can cause root rot.',
      soilTips: 'Ensure excellent drainage. Raise beds if needed to prevent waterlogging.',
      sowingTime: 'Post-monsoon (October-November) is ideal. Avoid peak monsoon planting.',
      fertilizer: 'Use organic fertilizers. NPK may leach quickly - apply in smaller, frequent doses.',
      regionalTip: `In humid areas, ensure good air circulation around ${plantName} to prevent fungal diseases.`,
    },
    dry: {
      watering: 'Deep watering twice a week is better than daily shallow watering. Use drip irrigation.',
      soilTips: 'Mix sand with soil for drainage. Add organic matter to improve water holding capacity.',
      sowingTime: 'Plant after first monsoon showers or in October-November.',
      fertilizer: 'Use organic manure. Chemical fertilizers can burn roots in dry soil.',
      regionalTip: `For ${plantName} in dry regions, create water harvesting pits around plants.`,
    },
    moderate: {
      watering: 'Regular watering every 2-3 days. Adjust based on rainfall.',
      soilTips: 'Most soil types work well. Add compost for best results.',
      sowingTime: 'Year-round planting possible. Spring and monsoon are optimal.',
      fertilizer: 'Balanced NPK application works well. Follow standard recommendations.',
      regionalTip: `${plantName} grows well in moderate climates. Protect from unexpected frost.`,
    },
    cold: {
      watering: 'Reduce watering in winter. Water during warmer midday hours.',
      soilTips: 'Well-drained soil is critical. Add organic matter for warmth.',
      sowingTime: 'Plant in spring after last frost. Use greenhouse for early starts.',
      fertilizer: 'Apply fertilizer in spring when growth resumes. Avoid winter fertilization.',
      regionalTip: `Protect ${plantName} from frost using row covers or move to greenhouse in extreme cold.`,
    },
  };

  return baseRecommendations[climateZone as keyof typeof baseRecommendations] || baseRecommendations.moderate;
};
