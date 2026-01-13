import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { VirtualGarden3D } from '@/components/3d/VirtualGarden3D';
import { PlantCard } from '@/components/plants/PlantCard';
import { mockPlants } from '@/lib/mock-data';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import { Search } from 'lucide-react';

const Garden = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [ayushFilter, setAyushFilter] = useState<string>('all');

  const filteredPlants = mockPlants.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plant.scientificName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plant.medicinalUses.some(use => use.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesAyush = ayushFilter === 'all' || plant.ayushSystem === ayushFilter;
    
    return matchesSearch && matchesAyush;
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="py-12 gradient-nature">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Interactive 3D Herbal Garden
            </h1>
            <p className="text-muted-foreground text-lg">
              Explore medicinal plants in an immersive 3D environment. Click on any plant 
              to discover its therapeutic properties and AYUSH classification.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3D Garden */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="h-[500px] md:h-[600px] rounded-2xl overflow-hidden shadow-elevated"
          >
            <VirtualGarden3D plants={mockPlants} />
          </motion.div>
        </div>
      </section>

      {/* Plant Catalog */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-1">Plant Catalog</h2>
              <p className="text-muted-foreground">Browse all medicinal plants in our collection</p>
            </div>
            
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search plants..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full md:w-64"
                />
              </div>
              <Select value={ayushFilter} onValueChange={setAyushFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by AYUSH" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Systems</SelectItem>
                  <SelectItem value="Ayurveda">Ayurveda</SelectItem>
                  <SelectItem value="Yoga">Yoga</SelectItem>
                  <SelectItem value="Unani">Unani</SelectItem>
                  <SelectItem value="Siddha">Siddha</SelectItem>
                  <SelectItem value="Homeopathy">Homeopathy</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {filteredPlants.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPlants.map((plant, index) => (
                <PlantCard key={plant.id} plant={plant} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No plants found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Garden;
