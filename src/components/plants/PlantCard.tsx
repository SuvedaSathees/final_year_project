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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="group overflow-hidden hover:shadow-elevated transition-all duration-300">
        <div className="relative aspect-[4/3] bg-muted overflow-hidden">
          {/* Placeholder with gradient */}
          <div className="absolute inset-0 gradient-forest flex items-center justify-center">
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
            className={`absolute top-3 right-3 bg-background/90 backdrop-blur-sm hover:bg-background ${
              isSaved ? 'text-destructive' : 'text-muted-foreground'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </Button>

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
        </div>

        <CardContent className="p-4">
          <h3 className="font-display text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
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
            <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
              <Leaf className="w-4 h-4 mr-2" />
              View in Garden
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </motion.div>
  );
};
