import garlicImage from '@/assets/plants/garlic.png';
import amlaImage from '@/assets/plants/amla.png';
import cannabisImage from '@/assets/plants/cannabis.png';
import aloeImage from '@/assets/plants/aloe.png';
import hibiscusImage from '@/assets/plants/hibiscus.png';
import lupineImage from '@/assets/plants/lupine.png';
import neemImage from '@/assets/plants/neem.png';
import turmericImage from '@/assets/plants/turmeric.png';
import rosemaryImage from '@/assets/plants/rosemary.png';

export const plantImages: Record<string, string> = {
  garlic: garlicImage,
  amla: amlaImage,
  cannabis: cannabisImage,
  aloe: aloeImage,
  hibiscus: hibiscusImage,
  lupine: lupineImage,
  neem: neemImage,
  turmeric: turmericImage,
  rosemary: rosemaryImage,
};

export const getPlantImage = (plantName: string): string => {
  const lower = plantName.toLowerCase();
  if (lower.includes('garlic')) return plantImages.garlic;
  if (lower.includes('amla')) return plantImages.amla;
  if (lower.includes('cannabis')) return plantImages.cannabis;
  if (lower.includes('aloe')) return plantImages.aloe;
  if (lower.includes('hibiscus')) return plantImages.hibiscus;
  if (lower.includes('lupine')) return plantImages.lupine;
  if (lower.includes('neem')) return plantImages.neem;
  if (lower.includes('turmeric')) return plantImages.turmeric;
  if (lower.includes('rosemary')) return plantImages.rosemary;
  return plantImages.aloe; // default
};
