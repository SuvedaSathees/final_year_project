import { motion } from 'framer-motion';
import { Leaf, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Plant } from '@/lib/types';
import { useStore } from '@/stores/useStore';
import { Link } from 'react-router-dom';

interface PlantCardProps {
  plant: Plant;
  index?: number;
}

export const PlantCard = ({ plant, index = 0 }: PlantCardProps) => {
  const { savedPlants, savePlant, removeSavedPlant } = useStore();
  const isSaved = savedPlants.includes(plant.id);

  const toggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSaved) {
      removeSavedPlant(plant.id);
    } else {
      savePlant(plant.id);
    }
  };

  return (
    <div>
      <Card className="group overflow-hidden shadow-sm">
        <div className="relative aspect-[4/3] bg-muted overflow-hidden">
          {/* Plant Image */}
          <img
            src={plant.image}
            alt={plant.name}
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.nextElementSibling?.classList.remove('hidden');
            }}
          />
          {/* Fallback placeholder with gradient */}
          <div className="hidden absolute inset-0 gradient-forest flex items-center justify-center">
            <Leaf className="w-16 h-16 text-primary-foreground/30" />
          </div>

          {/* AYUSH Badge */}
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-xs font-medium text-primary">
            {plant.ayushSystem}
          </div>

          {/* Save Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSave}
            className={`absolute top-3 right-3 bg-background/90 backdrop-blur-sm hover:bg-background ${isSaved ? 'text-destructive' : 'text-muted-foreground'
              }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </Button>
        </div>

        <CardContent className="p-4">
          <h3 className="font-display text-lg font-semibold mb-1">
            {plant.name}
          </h3>
          <p className="text-sm text-muted-foreground italic mb-3">{plant.scientificName}</p>

          <div className="flex flex-wrap gap-1.5">
            {plant.medicinalUses.slice(0, 3).map((use, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded-full bg-muted text-xs text-muted-foreground"
              >
                {use}
              </span>
            ))}
            {plant.medicinalUses.length > 3 && (
              <span className="px-2 py-0.5 rounded-full bg-muted text-xs text-muted-foreground">
                +{plant.medicinalUses.length - 3} more
              </span>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <Link to={`/plant/${plant.id}`} className="w-full">
            <Button variant="outline" className="w-full">
              <Leaf className="w-4 h-4 mr-2" />
              View in Garden
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
};
