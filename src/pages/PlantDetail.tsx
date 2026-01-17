import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getPlantById } from '@/lib/plant-details';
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

// Premium 3D plant viewer with enhanced lighting
const PlantModel3D = ({ plantName }: { plantName: string }) => {
  const plantType = getPlantType(plantName);
  
  return (
    <div className="w-full h-full">
      <Suspense fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full mx-auto mb-4" />
            <p className="text-muted-foreground font-medium">Loading 3D Model...</p>
          </div>
        </div>
      }>
        <Canvas camera={{ position: [2.5, 1.8, 2.5], fov: 42 }} shadows>
          {/* Natural soft daylight */}
          <ambientLight intensity={0.6} color="#f5f0e6" />
          <directionalLight 
            position={[8, 12, 6]} 
            intensity={1.6} 
            castShadow 
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            color="#fff8e0"
          />
          <directionalLight position={[-5, 8, -3]} intensity={0.4} color="#e8f4e8" />
          <hemisphereLight intensity={0.5} color="#87ceeb" groundColor="#4a7c40" />
          <pointLight position={[0, 3, 0]} intensity={0.3} color="#ffd700" decay={2} />
          
          {/* Very subtle idle motion */}
          <Float speed={0.4} rotationIntensity={0.02} floatIntensity={0.08}>
            <RealisticPlant type={plantType} position={[0, 0, 0]} scale={2.2} />
          </Float>
          
          {/* Realistic shadow */}
          <ContactShadows 
            position={[0, -0.35, 0]} 
            opacity={0.6} 
            scale={8} 
            blur={2.5} 
            far={5}
            color="#1a2f1a"
          />
          
          <Environment preset="park" background={false} />
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={1.5}
            maxDistance={6}
            minPolarAngle={0.2}
            maxPolarAngle={Math.PI / 2}
            autoRotate
            autoRotateSpeed={0.3}
            dampingFactor={0.08}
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
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(180deg, #e8f5e8 0%, #f5f0e0 100%)' }}>
        <div className="text-center p-8">
          <h1 className="font-display text-3xl font-bold mb-4">Plant Not Found</h1>
          <p className="text-muted-foreground mb-6">The plant you're looking for doesn't exist.</p>
          <Link to="/garden">
            <Button className="rounded-full px-6 shadow-lg"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Garden</Button>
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

  const cultivationItems = [
    { icon: Calendar, label: 'Growing Season', value: plant.cultivationInfo.season, color: 'text-amber-600' },
    { icon: ThermometerSun, label: 'Climate', value: plant.cultivationInfo.climate, color: 'text-orange-500' },
    { icon: Sprout, label: 'Soil Type', value: plant.cultivationInfo.soilType, color: 'text-amber-700' },
    { icon: Scale, label: 'pH Range', value: plant.cultivationInfo.phRange, color: 'text-emerald-600' },
    { icon: Droplets, label: 'Watering', value: plant.cultivationInfo.wateringSchedule, color: 'text-sky-500' },
    { icon: Leaf, label: 'Fertilizer', value: plant.cultivationInfo.fertilizer, color: 'text-green-600' },
    { icon: Bug, label: 'Pest Control', value: plant.cultivationInfo.pestControl, color: 'text-rose-500' },
    { icon: Sun, label: 'Harvest Period', value: plant.cultivationInfo.harvestPeriod, color: 'text-yellow-600' },
  ];

  return (
    <div className="min-h-screen">
      {/* Premium Hero Section with Soft Natural Gradient */}
      <section 
        className="relative h-screen w-full overflow-hidden"
        style={{ 
          background: 'linear-gradient(180deg, #c8e6c9 0%, #e8f5e8 25%, #f5f0e0 60%, #f0e8d8 100%)'
        }}
      >
        {/* Decorative organic shapes */}
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="absolute bottom-40 right-10 w-80 h-80 rounded-full bg-amber-100/40 blur-3xl" />
        
        {/* Back Navigation - Rounded Button */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-6 left-6 z-20"
        >
          <Link to="/garden">
            <Button 
              size="sm" 
              className="rounded-full px-5 shadow-lg bg-white/90 hover:bg-white text-foreground backdrop-blur-sm border border-emerald-200/50"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Garden
            </Button>
          </Link>
        </motion.div>

        {/* Save Button - Rounded */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-6 right-6 z-20"
        >
          <Button
            size="sm"
            onClick={toggleSave}
            className={`rounded-full px-5 shadow-lg backdrop-blur-sm border ${
              isSaved 
                ? 'bg-rose-50 hover:bg-rose-100 text-rose-600 border-rose-200' 
                : 'bg-white/90 hover:bg-white text-foreground border-emerald-200/50'
            }`}
          >
            <Heart className={`w-4 h-4 mr-2 ${isSaved ? 'fill-current' : ''}`} />
            {isSaved ? 'Saved' : 'Save Plant'}
          </Button>
        </motion.div>

        {/* 3D Model Container - Centered Hero */}
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <div className="w-full h-full max-w-4xl mx-auto">
            <PlantModel3D plantName={plant.name} />
          </div>
        </div>

        {/* Controls Hint */}
        {showControls && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-44 left-1/2 -translate-x-1/2 z-20"
          >
            <div 
              className="rounded-full px-6 py-3 backdrop-blur-md shadow-lg border border-white/30"
              style={{ background: 'rgba(255,255,255,0.85)' }}
            >
              <div className="flex items-center gap-5 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <RotateCw className="w-4 h-4 text-emerald-600" />
                  <span>Drag to Rotate</span>
                </div>
                <div className="w-px h-4 bg-border" />
                <div className="flex items-center gap-2">
                  <ZoomIn className="w-4 h-4 text-emerald-600" />
                  <span>Scroll to Zoom</span>
                </div>
                <div className="w-px h-4 bg-border" />
                <div className="flex items-center gap-2">
                  <Move className="w-4 h-4 text-emerald-600" />
                  <span>Pan</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Glassmorphism Plant Info Card */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="absolute bottom-0 left-0 right-0 z-20 p-4 md:p-8"
        >
          <div className="max-w-4xl mx-auto">
            <div 
              className="rounded-3xl p-6 md:p-8 shadow-2xl border border-white/40"
              style={{ 
                background: 'rgba(255,255,255,0.75)',
                backdropFilter: 'blur(20px)'
              }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  {/* AYUSH Badge */}
                  <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-3 border border-emerald-200/50">
                    {plant.ayushSystem}
                  </span>
                  
                  {/* Plant Name - Elegant Serif */}
                  <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-2 tracking-tight">
                    {plant.name}
                  </h1>
                  
                  {/* Scientific Name - Italic */}
                  <p className="text-lg md:text-xl text-muted-foreground italic font-light">
                    {plant.botanicalName}
                  </p>
                </div>
              </div>
              
              {/* Quick Info Grid */}
              <div className="grid md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-border/30">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <TreeDeciduous className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <span className="font-semibold text-sm text-foreground">Common Names</span>
                    <p className="text-sm text-muted-foreground mt-0.5">{plant.commonName}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <span className="font-semibold text-sm text-foreground">Family</span>
                    <p className="text-sm text-muted-foreground mt-0.5">{plant.familyName}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <span className="font-semibold text-sm text-foreground">Habitats</span>
                    <p className="text-sm text-muted-foreground mt-0.5">{plant.habitats}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Detailed Information Tabs */}
      <section className="py-16" style={{ background: 'linear-gradient(180deg, #f5f0e0 0%, #faf8f5 100%)' }}>
        <div className="container mx-auto px-4">
          <Tabs defaultValue="medicinal" className="space-y-10">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 rounded-full p-1 bg-white shadow-lg border border-border/30">
              <TabsTrigger value="medicinal" className="rounded-full flex items-center gap-2 data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                <Stethoscope className="w-4 h-4" />
                <span className="hidden sm:inline">Medical</span>
              </TabsTrigger>
              <TabsTrigger value="cultivation" className="rounded-full flex items-center gap-2 data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                <Sprout className="w-4 h-4" />
                <span className="hidden sm:inline">Cultivation</span>
              </TabsTrigger>
              <TabsTrigger value="methods" className="rounded-full flex items-center gap-2 data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                <BookOpen className="w-4 h-4" />
                <span className="hidden sm:inline">Methods</span>
              </TabsTrigger>
            </TabsList>

            {/* Medical Uses Tab */}
            <TabsContent value="medicinal">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <div className="text-center mb-10">
                  <h2 className="font-display text-3xl md:text-4xl font-bold mb-3 text-foreground">Medical Uses</h2>
                  <p className="text-muted-foreground text-lg">Therapeutic applications in {plant.ayushSystem} medicine</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {plant.medicalUses.map((category, idx) => (
                    <motion.div
                      key={category.category}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <Card className="h-full hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm border-emerald-100 rounded-2xl overflow-hidden">
                        <CardHeader className="pb-3 bg-gradient-to-r from-emerald-50 to-transparent">
                          <CardTitle className="text-lg flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                              <Leaf className="w-5 h-5 text-emerald-600" />
                            </div>
                            {category.category}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-4">
                          <ul className="space-y-4">
                            {category.uses.map((use, useIdx) => (
                              <li key={useIdx} className="border-l-2 border-emerald-300 pl-4">
                                <span className="font-semibold text-sm text-foreground">{use.name}</span>
                                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{use.description}</p>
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
                className="space-y-8"
              >
                <div className="text-center mb-10">
                  <h2 className="font-display text-3xl md:text-4xl font-bold mb-3 text-foreground">Cultivation Guide</h2>
                  <p className="text-muted-foreground text-lg">Optimal conditions for growing {plant.name}</p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {cultivationItems.map((item, idx) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm rounded-2xl border-0 shadow-md">
                        <CardContent className="p-6">
                          <div className={`flex items-center gap-3 mb-4 ${item.color}`}>
                            <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
                              <item.icon className="w-5 h-5" />
                            </div>
                            <span className="font-semibold">{item.label}</span>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {item.value}
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Yield Estimation Card */}
                <Card className="mt-8 border-2 border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl shadow-lg">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                        <Scale className="w-6 h-6 text-amber-600" />
                      </div>
                      <span className="font-display text-xl font-bold text-foreground">Expected Yield</span>
                    </div>
                    <p className="text-muted-foreground text-lg leading-relaxed">{plant.cultivationInfo.yieldEstimation}</p>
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
                <div className="text-center mb-10">
                  <h2 className="font-display text-3xl md:text-4xl font-bold mb-3 text-foreground">Methods of Cultivation</h2>
                  <p className="text-muted-foreground text-lg">Step-by-step growing instructions</p>
                </div>

                <Card className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border-0">
                  <CardContent className="p-8 md:p-10">
                    <div className="prose prose-lg max-w-none">
                      <p className="text-muted-foreground leading-relaxed text-base">
                        {plant.methodsOfCultivation}
                      </p>
                      
                      <div className="mt-10 grid gap-5">
                        <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200">
                          <h4 className="font-semibold mb-2 flex items-center gap-3 text-foreground">
                            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                              <Sun className="w-4 h-4 text-amber-600" />
                            </div>
                            Light Requirements
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            Most medicinal plants require 6-8 hours of direct sunlight daily for optimal growth.
                          </p>
                        </div>
                        
                        <div className="p-5 rounded-2xl bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-200">
                          <h4 className="font-semibold mb-2 flex items-center gap-3 text-foreground">
                            <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center">
                              <Droplets className="w-4 h-4 text-sky-600" />
                            </div>
                            Watering Tips
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {plant.cultivationInfo.wateringSchedule}. Always check soil moisture before watering.
                          </p>
                        </div>

                        <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200">
                          <h4 className="font-semibold mb-2 flex items-center gap-3 text-foreground">
                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                              <Sprout className="w-4 h-4 text-emerald-600" />
                            </div>
                            Soil Preparation
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            Prepare {plant.cultivationInfo.soilType} with proper drainage. Maintain pH at {plant.cultivationInfo.phRange}.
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

      {/* Back to Garden CTA */}
      <section className="py-12" style={{ background: 'linear-gradient(180deg, #faf8f5 0%, #e8f5e8 100%)' }}>
        <div className="container mx-auto px-4 text-center">
          <Link to="/garden">
            <Button 
              size="lg" 
              className="rounded-full px-10 py-6 text-lg shadow-xl bg-emerald-600 hover:bg-emerald-700"
            >
              <Leaf className="w-5 h-5 mr-2" />
              Explore More Plants
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default PlantDetail;
