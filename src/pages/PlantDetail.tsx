import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getPlantById } from '@/lib/plant-details';
import { getPlantImage } from '@/lib/plant-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, Leaf, Sun, Droplets, ThermometerSun, 
  Calendar, Scale, Bug, Sprout, MapPin, Heart,
  BookOpen, Stethoscope, TreeDeciduous, RotateCw, ZoomIn, Move
} from 'lucide-react';
import { useStore } from '@/stores/useStore';
import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Float, ContactShadows } from '@react-three/drei';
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

const PlantModel3D = ({ plantName, onControlsInfo }: { plantName: string; onControlsInfo?: () => void }) => {
  const plantType = getPlantType(plantName);
  
  return (
    <div className="w-full h-full">
      <Suspense fallback={
        <div className="w-full h-full flex items-center justify-center bg-black/20">
          <div className="text-center">
            <div className="animate-spin w-12 h-12 border-4 border-white/50 border-t-white rounded-full mx-auto mb-4" />
            <p className="text-white/80">Loading 3D Model...</p>
          </div>
        </div>
      }>
        <Canvas camera={{ position: [3, 2, 3], fov: 45 }} shadows>
          <ambientLight intensity={0.4} />
          <directionalLight 
            position={[10, 10, 5]} 
            intensity={1.2} 
            castShadow 
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <pointLight position={[-5, 5, -5]} intensity={0.5} color="#ffd700" />
          <spotLight position={[0, 10, 0]} intensity={0.3} angle={0.5} penumbra={1} />
          
          <Float speed={0.8} rotationIntensity={0.05} floatIntensity={0.15}>
            <RealisticPlant type={plantType} position={[0, 0, 0]} scale={2} />
          </Float>
          
          <ContactShadows 
            position={[0, -0.5, 0]} 
            opacity={0.4} 
            scale={10} 
            blur={2} 
            far={4} 
          />
          
          <Environment preset="sunset" background={false} />
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={1.5}
            maxDistance={8}
            minPolarAngle={0.1}
            maxPolarAngle={Math.PI / 1.5}
            autoRotate
            autoRotateSpeed={0.5}
            dampingFactor={0.05}
            enableDamping
          />
        </Canvas>
      </Suspense>
    </div>
  );
};

const PlantDetail = () => {
  const { id } = useParams<{ id: string }>();
  const plant = getPlantById(id || '');
  const { savedPlants, savePlant, removeSavedPlant } = useStore();
  const [showControls, setShowControls] = useState(true);
  
  if (!plant) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary/20 to-background">
        <div className="text-center p-8">
          <h1 className="font-display text-3xl font-bold mb-4">Plant Not Found</h1>
          <p className="text-muted-foreground mb-6">The plant you're looking for doesn't exist.</p>
          <Link to="/garden">
            <Button><ArrowLeft className="w-4 h-4 mr-2" /> Back to Garden</Button>
          </Link>
        </div>
      </div>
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

  const plantImage = getPlantImage(plant.name);

  const cultivationItems = [
    { icon: Calendar, label: 'Growing Season', value: plant.cultivationInfo.season, color: 'text-yellow-400' },
    { icon: ThermometerSun, label: 'Climate', value: plant.cultivationInfo.climate, color: 'text-orange-400' },
    { icon: Sprout, label: 'Soil Type', value: plant.cultivationInfo.soilType, color: 'text-amber-600' },
    { icon: Scale, label: 'pH Range', value: plant.cultivationInfo.phRange, color: 'text-green-500' },
    { icon: Droplets, label: 'Watering', value: plant.cultivationInfo.wateringSchedule, color: 'text-blue-400' },
    { icon: Leaf, label: 'Fertilizer', value: plant.cultivationInfo.fertilizer, color: 'text-emerald-500' },
    { icon: Bug, label: 'Pest Control', value: plant.cultivationInfo.pestControl, color: 'text-red-400' },
    { icon: Sun, label: 'Harvest Period', value: plant.cultivationInfo.harvestPeriod, color: 'text-amber-400' },
  ];

  return (
    <div className="min-h-screen">
      {/* Fullscreen Hero with Background Image & 3D Model */}
      <section 
        className="relative h-screen w-full overflow-hidden"
        style={{
          backgroundImage: `url(${plantImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay for better readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        
        {/* Back Navigation */}
        <div className="absolute top-4 left-4 z-20">
          <Link to="/garden">
            <Button variant="secondary" size="sm" className="shadow-lg backdrop-blur-sm bg-white/90">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Garden
            </Button>
          </Link>
        </div>

        {/* Save Button */}
        <div className="absolute top-4 right-4 z-20">
          <Button
            variant="secondary"
            size="sm"
            onClick={toggleSave}
            className={`shadow-lg backdrop-blur-sm ${isSaved ? 'bg-red-100 text-red-600' : 'bg-white/90'}`}
          >
            <Heart className={`w-4 h-4 mr-1 ${isSaved ? 'fill-current' : ''}`} />
            {isSaved ? 'Saved' : 'Save Plant'}
          </Button>
        </div>

        {/* 3D Model Container */}
        <div className="absolute inset-0 z-10">
          <PlantModel3D plantName={plant.name} />
        </div>

        {/* Controls Info */}
        {showControls && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-32 left-1/2 -translate-x-1/2 z-20"
          >
            <div className="glass rounded-2xl px-6 py-4 backdrop-blur-md bg-black/40 text-white">
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <RotateCw className="w-4 h-4" />
                  <span>Drag to Rotate</span>
                </div>
                <div className="flex items-center gap-2">
                  <ZoomIn className="w-4 h-4" />
                  <span>Scroll to Zoom</span>
                </div>
                <div className="flex items-center gap-2">
                  <Move className="w-4 h-4" />
                  <span>Right-click to Pan</span>
                </div>
              </div>
              <button 
                onClick={() => setShowControls(false)}
                className="mt-2 text-xs text-white/60 hover:text-white/80 w-full text-center"
              >
                Click to hide
              </button>
            </div>
          </motion.div>
        )}

        {/* Plant Info Overlay */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="absolute bottom-0 left-0 right-0 z-20 p-6 md:p-8"
        >
          <div className="max-w-4xl mx-auto">
            <div className="glass rounded-2xl p-6 md:p-8 backdrop-blur-md bg-black/50 text-white">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="px-3 py-1 rounded-full bg-white/20 text-white text-sm font-medium mb-3 inline-block">
                    {plant.ayushSystem}
                  </span>
                  <h1 className="font-display text-3xl md:text-5xl font-bold mb-2">{plant.name}</h1>
                  <p className="text-lg md:text-xl text-white/80 italic">{plant.botanicalName}</p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-start gap-3">
                  <TreeDeciduous className="w-5 h-5 text-green-400 mt-0.5" />
                  <div>
                    <span className="font-semibold">Common Names</span>
                    <p className="text-white/70">{plant.commonName}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-blue-400 mt-0.5" />
                  <div>
                    <span className="font-semibold">Family</span>
                    <p className="text-white/70">{plant.familyName}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-red-400 mt-0.5" />
                  <div>
                    <span className="font-semibold">Habitats</span>
                    <p className="text-white/70">{plant.habitats}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Detailed Information Tabs */}
      <section className="py-12 bg-gradient-to-b from-background to-muted/30">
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
                      <Card className="h-full hover:shadow-lg transition-shadow border-l-4 border-l-primary">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-lg flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                              <Leaf className="w-4 h-4 text-primary" />
                            </div>
                            {category.category}
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-3">
                            {category.uses.map((use, useIdx) => (
                              <li key={useIdx} className="border-l-2 border-primary/30 pl-3">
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
                      <Card className="h-full hover:shadow-lg transition-all hover:-translate-y-1">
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
                <Card className="mt-6 border-2 border-amber-500/30 bg-amber-50/50 dark:bg-amber-950/20">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <Scale className="w-5 h-5 text-amber-600" />
                      <span className="font-semibold text-lg">Expected Yield</span>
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
                    <div className="prose prose-sm max-w-none dark:prose-invert">
                      <p className="text-muted-foreground leading-relaxed text-base">
                        {plant.methodsOfCultivation}
                      </p>
                      
                      <div className="mt-8 grid gap-4">
                        <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Sun className="w-4 h-4 text-amber-500" />
                            Light Requirements
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            Most medicinal plants require 6-8 hours of direct sunlight daily for optimal growth.
                          </p>
                        </div>
                        
                        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Droplets className="w-4 h-4 text-blue-500" />
                            Watering Tips
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {plant.cultivationInfo.wateringSchedule}. Always check soil moisture before watering.
                          </p>
                        </div>
                        
                        <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800">
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Sprout className="w-4 h-4 text-green-500" />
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
          <h3 className="font-display text-xl font-semibold mb-4">Explore More</h3>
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
    </div>
  );
};

export default PlantDetail;
