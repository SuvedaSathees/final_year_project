import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getPlantById } from '@/lib/plant-details';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import {
  ArrowLeft, Leaf, Sun, Droplets, ThermometerSun,
  Calendar, Scale, Bug, Sprout, MapPin, Heart,
  BookOpen, Stethoscope, TreeDeciduous, RotateCw, ZoomIn, Move
} from 'lucide-react';
import { useStore } from '@/stores/useStore';
import { toast } from '@/hooks/use-toast';
import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Float, ContactShadows, useGLTF } from '@react-three/drei';

// Map plant names to their GLB model paths
const getModelPath = (name: string): string => {
  const lower = name.toLowerCase();
  if (lower.includes('garlic')) return '/3D/Garlic.glb';
  if (lower.includes('amla')) return '/3D/amlatree.glb';
  if (lower.includes('cannabis')) return '/3D/cannabis-plant.glb';
  if (lower.includes('aloe')) return '/3D/Aloe_vera.glb';
  if (lower.includes('hibiscus')) return '/3D/HibisF.glb';
  if (lower.includes('lupine')) return '/3D/Lupine%20plant.glb'; // Fixed: URL encoded space
  if (lower.includes('neem')) return '/3D/NeemTree.glb';
  if (lower.includes('turmeric')) return '/3D/turmeric.glb';
  if (lower.includes('rosemary')) return '/3D/Rosemary.glb';
  return '/3D/Aloe_vera.glb'; // Default model
};

// Get specific scale for each plant
const getPlantScale = (name: string): number => {
  const lower = name.toLowerCase();
  if (lower.includes('garlic')) return 0.08; // Extra extra small
  if (lower.includes('lupine')) return 0.2; // Small
  if (lower.includes('neem')) return 0.25; // Smaller
  if (lower.includes('turmeric')) return 0.35; // Slightly smaller to show details
  return 0.4; // Default for others
};

// Component to load and display GLB model
const PlantGLBModel = ({ modelPath, plantName }: { modelPath: string; plantName: string }) => {
  const { scene } = useGLTF(modelPath);
  const scale = getPlantScale(plantName);
  return <primitive object={scene} scale={scale} position={[0, 0, 0]} />;
};

// Premium 3D plant viewer with enhanced lighting
const PlantModel3D = ({ plantName }: { plantName: string }) => {
  const modelPath = getModelPath(plantName);
  const isTurmeric = plantName.toLowerCase().includes('turmeric');
  const isGarlic = plantName.toLowerCase().includes('garlic');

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
        <Canvas camera={{ position: [3, 2, 3], fov: 45 }} shadows>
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

          {/* Extra lighting for Turmeric to enhance colors */}
          {isTurmeric && (
            <>
              <spotLight position={[2, 3, 2]} intensity={0.8} color="#fbbf24" angle={0.5} penumbra={0.5} />
              <spotLight position={[-2, 3, -2]} intensity={0.6} color="#f59e0b" angle={0.5} penumbra={0.5} />
            </>
          )}

          {/* Extra lighting for Garlic to enhance white/cream colors */}
          {isGarlic && (
            <>
              <spotLight position={[1.5, 2, 1.5]} intensity={1.2} color="#ffffff" angle={0.6} penumbra={0.4} />
              <spotLight position={[-1.5, 2, -1.5]} intensity={0.9} color="#f5f5dc" angle={0.6} penumbra={0.4} />
              <pointLight position={[0, 1, 0]} intensity={0.5} color="#fffacd" decay={2} />
            </>
          )}

          <PlantGLBModel modelPath={modelPath} plantName={plantName} />

          <ContactShadows
            position={[0, -0.5, 0]}
            opacity={0.6}
            scale={10}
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
            maxDistance={8}
            minPolarAngle={0}
            maxPolarAngle={Math.PI}
            autoRotate={false}
            dampingFactor={0.05}
            enableDamping={true}
          />
        </Canvas>
      </Suspense>
    </div>
  );
};

const PlantDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const plant = getPlantById(id || '');
  const { savedPlants, savePlant, removeSavedPlant } = useStore();

  if (!plant) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #e8f5e8 0%, #f5f0e0 100%)' }}>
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
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image Wallpaper */}
      <div
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url(${plant?.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(3px)'
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-emerald-50/90 via-background/80 to-amber-50/90 pointer-events-none" />

      {/* Content wrapper with z-index */}
      <div className="relative z-10">
        {/* Top Navigation Bar */}
        <div className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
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

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <Button
                size="sm"
                onClick={toggleSave}
                className={`rounded-full px-5 shadow-lg backdrop-blur-sm border ${isSaved
                  ? 'bg-rose-50 hover:bg-rose-100 text-rose-600 border-rose-200'
                  : 'bg-white/90 hover:bg-white text-foreground border-emerald-200/50'
                  }`}
              >
                <Heart className={`w-4 h-4 mr-2 ${isSaved ? 'fill-current' : ''}`} />
                {isSaved ? 'Saved' : 'Save Plant'}
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Two-Column Hero Section */}
        <section className="min-h-screen pt-20 pb-8 px-4 md:px-8">
          <div className="max-w-7xl mx-auto h-full">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-120px)]">

              {/* Left Column - 3D Plant View */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="relative h-[50vh] lg:h-[80vh] order-1"
              >
                {/* Decorative organic shapes */}
                <div className="absolute top-10 left-5 w-40 h-40 rounded-full bg-emerald-200/40 blur-3xl pointer-events-none" />
                <div className="absolute bottom-20 right-5 w-56 h-56 rounded-full bg-amber-100/50 blur-3xl pointer-events-none" />

                {/* 3D Model Container */}
                <div className="relative w-full h-full rounded-3xl overflow-hidden">
                  <PlantModel3D plantName={plant.name} />
                </div>

                {/* Controls Hint */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                  <div
                    className="rounded-full px-5 py-2.5 backdrop-blur-md shadow-lg border border-white/30"
                    style={{ background: 'rgba(255,255,255,0.85)' }}
                  >
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <RotateCw className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Rotate</span>
                      </div>
                      <div className="w-px h-3 bg-border" />
                      <div className="flex items-center gap-1.5">
                        <ZoomIn className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Zoom</span>
                      </div>
                      <div className="w-px h-3 bg-border" />
                      <div className="flex items-center gap-1.5">
                        <Move className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Pan</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right Column - Plant Information */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col justify-center order-2 py-8"
              >
                {/* Category Tag */}
                <span className="inline-block w-fit px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4 border border-emerald-200/50">
                  {plant.ayushSystem}
                </span>

                {/* Plant Name - Large Elegant Font */}
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-2 tracking-tight">
                  {plant.name}
                </h1>

                {/* Scientific Name - Italic */}
                <p className="text-xl md:text-2xl text-muted-foreground italic font-light mb-6">
                  {plant.botanicalName}
                </p>

                <Separator className="my-6 bg-border/50" />

                {/* Info Cards */}
                <div className="space-y-4">
                  {/* Common Names Card */}
                  <div
                    className="rounded-2xl p-5 shadow-sm border border-white/50"
                    style={{ background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(10px)' }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                        <TreeDeciduous className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <span className="font-semibold text-foreground">Common Names</span>
                        <p className="text-muted-foreground mt-1">{plant.commonName}</p>
                      </div>
                    </div>
                  </div>

                  {/* Family Card */}
                  <div
                    className="rounded-2xl p-5 shadow-sm border border-white/50"
                    style={{ background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(10px)' }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center flex-shrink-0">
                        <BookOpen className="w-6 h-6 text-sky-600" />
                      </div>
                      <div>
                        <span className="font-semibold text-foreground">Family</span>
                        <p className="text-muted-foreground mt-1">{plant.familyName}</p>
                      </div>
                    </div>
                  </div>

                  {/* Habitats Card */}
                  <div
                    className="rounded-2xl p-5 shadow-sm border border-white/50"
                    style={{ background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(10px)' }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <span className="font-semibold text-foreground">Habitats</span>
                        <p className="text-muted-foreground mt-1">{plant.habitats}</p>
                      </div>
                    </div>
                  </div>
                </div>


              </motion.div>
            </div>
          </div>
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
                </motion.div>
              </TabsContent>

              {/* Methods Tab */}
              <TabsContent value="methods">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  <div className="text-center mb-10">
                    <h2 className="font-display text-3xl md:text-4xl font-bold mb-3 text-foreground">Cultivation Methods</h2>
                    <p className="text-muted-foreground text-lg">Traditional growing techniques for {plant.name}</p>
                  </div>

                  <Card className="bg-white/80 backdrop-blur-sm border-amber-100 rounded-2xl overflow-hidden">
                    <CardHeader className="pb-3 bg-gradient-to-r from-amber-50 to-transparent">
                      <CardTitle className="text-lg flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                          <Leaf className="w-5 h-5 text-amber-600" />
                        </div>
                        Cultivation Techniques
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-4">
                      <p className="text-muted-foreground leading-relaxed">{plant.methodsOfCultivation}</p>
                    </CardContent>
                  </Card>

                  <div className="grid md:grid-cols-2 gap-6 mt-6">
                    <Card className="bg-white/80 backdrop-blur-sm rounded-2xl">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4 text-emerald-600">
                          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                            <Sprout className="w-5 h-5" />
                          </div>
                          <span className="font-semibold">Habitat</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{plant.habitats}</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-white/80 backdrop-blur-sm rounded-2xl">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-4 text-sky-600">
                          <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center">
                            <BookOpen className="w-5 h-5" />
                          </div>
                          <span className="font-semibold">Description</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{plant.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PlantDetail;
