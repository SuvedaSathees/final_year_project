import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { getPlantById } from '@/lib/plant-details';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, Leaf, Sun, Droplets, ThermometerSun, 
  Calendar, Scale, Bug, Sprout, MapPin, Heart,
  BookOpen, Stethoscope, TreeDeciduous
} from 'lucide-react';
import { useStore } from '@/stores/useStore';
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Float } from '@react-three/drei';
import { RealisticPlant } from '@/components/3d/RealisticPlant';

const getPlantType = (name: string): 'garlic' | 'amla' | 'cannabis' | 'aloe' | 'hibiscus' | 'lupine' | 'neem' | 'turmeric' | 'rosemary' => {
  const lower = name.toLowerCase();
  if (lower.includes('garlic')) return 'garlic';
  if (lower.includes('amla')) return 'amla';
  if (lower.includes('cannabis')) return 'cannabis';
  if (lower.includes('aloe')) return 'aloe';
  if (lower.includes('hibiscus')) return 'hibiscus';
  if (lower.includes('lupine')) return 'lupine';
  if (lower.includes('neem')) return 'neem';
  if (lower.includes('turmeric')) return 'turmeric';
  if (lower.includes('rosemary')) return 'rosemary';
  return 'aloe';
};

const PlantModel3D = ({ plantName }: { plantName: string }) => {
  const plantType = getPlantType(plantName);
  
  return (
    <div className="w-full h-[400px] rounded-2xl overflow-hidden bg-gradient-to-b from-muted to-muted/50">
      <Suspense fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      }>
        <Canvas camera={{ position: [2, 1.5, 2], fov: 45 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
          <pointLight position={[-3, 2, -3]} intensity={0.3} color="#ffd700" />
          
          <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
            <RealisticPlant type={plantType} position={[0, 0, 0]} scale={1.5} />
          </Float>
          
          {/* Ground */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
            <circleGeometry args={[2, 32]} />
            <meshStandardMaterial color="#3d2817" roughness={0.95} />
          </mesh>
          
          <Environment preset="forest" background={false} />
          <OrbitControls 
            enablePan={false} 
            enableZoom={true}
            minDistance={1.5}
            maxDistance={5}
            autoRotate
            autoRotateSpeed={1}
          />
        </Canvas>
      </Suspense>
      <div className="absolute bottom-4 left-4 glass rounded-lg px-3 py-2">
        <p className="text-xs text-muted-foreground">Drag to rotate • Scroll to zoom</p>
      </div>
    </div>
  );
};

const PlantDetail = () => {
  const { id } = useParams<{ id: string }>();
  const plant = getPlantById(id || '');
  const { savedPlants, savePlant, removeSavedPlant } = useStore();
  
  if (!plant) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-display text-3xl font-bold mb-4">Plant Not Found</h1>
          <p className="text-muted-foreground mb-6">The plant you're looking for doesn't exist.</p>
          <Link to="/garden">
            <Button><ArrowLeft className="w-4 h-4 mr-2" /> Back to Garden</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const isSaved = savedPlants.includes(plant.id);
  const toggleSave = () => {
    if (isSaved) {
      removeSavedPlant(plant.id);
    } else {
      savePlant(plant.id);
    }
  };

  const cultivationItems = [
    { icon: Calendar, label: 'Growing Season', value: plant.cultivationInfo.season, color: 'text-gold' },
    { icon: ThermometerSun, label: 'Climate', value: plant.cultivationInfo.climate, color: 'text-secondary' },
    { icon: Sprout, label: 'Soil Type', value: plant.cultivationInfo.soilType, color: 'text-earth' },
    { icon: Scale, label: 'pH Range', value: plant.cultivationInfo.phRange, color: 'text-primary' },
    { icon: Droplets, label: 'Watering', value: plant.cultivationInfo.wateringSchedule, color: 'text-blue-500' },
    { icon: Leaf, label: 'Fertilizer', value: plant.cultivationInfo.fertilizer, color: 'text-leaf' },
    { icon: Bug, label: 'Pest Control', value: plant.cultivationInfo.pestControl, color: 'text-destructive' },
    { icon: Sun, label: 'Harvest Period', value: plant.cultivationInfo.harvestPeriod, color: 'text-gold' },
  ];

  return (
    <Layout>
      {/* Back Navigation */}
      <div className="bg-muted/30 border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <Link to="/garden" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Garden
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-8 md:py-12 gradient-nature">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* 3D Model */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <PlantModel3D plantName={plant.name} />
            </motion.div>

            {/* Plant Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {plant.ayushSystem}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleSave}
                    className={isSaved ? 'text-destructive' : 'text-muted-foreground'}
                  >
                    <Heart className={`w-4 h-4 mr-1 ${isSaved ? 'fill-current' : ''}`} />
                    {isSaved ? 'Saved' : 'Save'}
                  </Button>
                </div>
                
                <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">{plant.name}</h1>
                <p className="text-lg text-muted-foreground italic mb-4">{plant.botanicalName}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <TreeDeciduous className="w-5 h-5 text-leaf mt-0.5" />
                  <div>
                    <span className="text-sm font-semibold">Common Names:</span>
                    <p className="text-sm text-muted-foreground">{plant.commonName}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <span className="text-sm font-semibold">Family:</span>
                    <p className="text-sm text-muted-foreground">{plant.familyName}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-secondary mt-0.5" />
                  <div>
                    <span className="text-sm font-semibold">Habitats:</span>
                    <p className="text-sm text-muted-foreground">{plant.habitats}</p>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">{plant.description}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Information Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="medicinal" className="space-y-8">
            <TabsList className="grid w-full max-w-lg mx-auto grid-cols-3">
              <TabsTrigger value="medicinal" className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4" />
                <span className="hidden sm:inline">Medical Uses</span>
              </TabsTrigger>
              <TabsTrigger value="cultivation" className="flex items-center gap-2">
                <Sprout className="w-4 h-4" />
                <span className="hidden sm:inline">Cultivation</span>
              </TabsTrigger>
              <TabsTrigger value="methods" className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span className="hidden sm:inline">Methods</span>
              </TabsTrigger>
            </TabsList>

            {/* Medical Uses Tab */}
            <TabsContent value="medicinal">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">Medical Uses</h2>
                  <p className="text-muted-foreground">Therapeutic applications in AYUSH medicine</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {plant.medicalUses.map((category, idx) => (
                    <motion.div
                      key={category.category}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <Card className="h-full hover:shadow-soft transition-shadow">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-lg flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full gradient-forest flex items-center justify-center">
                              <Leaf className="w-4 h-4 text-primary-foreground" />
                            </div>
                            {category.category}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-3">
                            {category.uses.map((use, useIdx) => (
                              <li key={useIdx} className="border-l-2 border-leaf/30 pl-3">
                                <span className="font-medium text-sm">{use.name}</span>
                                <p className="text-xs text-muted-foreground mt-0.5">{use.description}</p>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </TabsContent>

            {/* Cultivation Tab */}
            <TabsContent value="cultivation">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="text-center mb-8">
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">Cultivation Guide</h2>
                  <p className="text-muted-foreground">Optimal conditions for growing {plant.name}</p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {cultivationItems.map((item, idx) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Card className="h-full hover:shadow-soft transition-shadow">
                        <CardContent className="p-5">
                          <div className={`flex items-center gap-3 mb-3 ${item.color}`}>
                            <item.icon className="w-5 h-5" />
                            <span className="font-semibold text-sm">{item.label}</span>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {item.value}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Yield Estimation */}
                <Card className="mt-6 border-gold/30 bg-gold/5">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <Scale className="w-5 h-5 text-gold" />
                      <span className="font-semibold">Expected Yield</span>
                    </div>
                    <p className="text-muted-foreground">{plant.cultivationInfo.yieldEstimation}</p>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            {/* Methods Tab */}
            <TabsContent value="methods">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-3xl mx-auto"
              >
                <div className="text-center mb-8">
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">Methods of Cultivation</h2>
                  <p className="text-muted-foreground">Step-by-step growing instructions</p>
                </div>

                <Card>
                  <CardContent className="p-6 md:p-8">
                    <div className="prose prose-sm max-w-none">
                      <p className="text-muted-foreground leading-relaxed text-base">
                        {plant.methodsOfCultivation}
                      </p>
                      
                      <div className="mt-8 grid gap-4">
                        <div className="p-4 rounded-lg bg-muted/50">
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Sun className="w-4 h-4 text-gold" />
                            Light Requirements
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Most medicinal plants require 6-8 hours of direct sunlight daily for optimal growth.
                          </p>
                        </div>
                        
                        <div className="p-4 rounded-lg bg-muted/50">
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Droplets className="w-4 h-4 text-blue-500" />
                            Watering Tips
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {plant.cultivationInfo.wateringSchedule}. Always check soil moisture before watering.
                          </p>
                        </div>
                        
                        <div className="p-4 rounded-lg bg-muted/50">
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Sprout className="w-4 h-4 text-leaf" />
                            Soil Preparation
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Prepare {plant.cultivationInfo.soilType} with pH range of {plant.cultivationInfo.phRange}.
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h3 className="font-display text-xl font-semibold mb-4">Explore More Plants</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/garden">
              <Button variant="outline">
                <Leaf className="w-4 h-4 mr-2" />
                Back to Garden
              </Button>
            </Link>
            <Link to="/advisory">
              <Button>
                <BookOpen className="w-4 h-4 mr-2" />
                Get Cultivation Advice
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PlantDetail;
