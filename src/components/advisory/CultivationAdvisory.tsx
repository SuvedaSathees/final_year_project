import { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Download, MapPin, Thermometer, Droplets, Sun, Bug, Calendar, Scale } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plant } from '@/lib/types';
import { mockPlants } from '@/lib/mock-data';
import { jsPDF } from 'jspdf';

interface CultivationInfoItem {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}

interface CultivationAdvisoryProps {
  className?: string;
}

export const CultivationAdvisory = ({ className = '' }: CultivationAdvisoryProps) => {
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [location, setLocation] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handlePlantSelect = (plantId: string) => {
    const plant = mockPlants.find(p => p.id === plantId);
    setSelectedPlant(plant || null);
  };

  const speakInfo = () => {
    if (!selectedPlant || isSpeaking) return;

    const text = `
      Cultivation guide for ${selectedPlant.name}.
      Best growing season is ${selectedPlant.cultivationInfo.season}.
      Climate requirement: ${selectedPlant.cultivationInfo.climate}.
      Soil type: ${selectedPlant.cultivationInfo.soilType}.
      Watering schedule: ${selectedPlant.cultivationInfo.wateringSchedule}.
      Harvest period is ${selectedPlant.cultivationInfo.harvestPeriod}.
    `;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const downloadPDF = () => {
    if (!selectedPlant) return;

    const doc = new jsPDF();
    const plant = selectedPlant;
    
    doc.setFontSize(20);
    doc.text(`Cultivation Guide: ${plant.name}`, 20, 20);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Scientific Name: ${plant.scientificName}`, 20, 30);
    doc.text(`AYUSH System: ${plant.ayushSystem}`, 20, 38);
    
    doc.setTextColor(0);
    doc.setFontSize(14);
    doc.text('Cultivation Information', 20, 55);
    
    doc.setFontSize(11);
    const info = plant.cultivationInfo;
    const lines = [
      `Season: ${info.season}`,
      `Climate: ${info.climate}`,
      `Soil Type: ${info.soilType}`,
      `pH Range: ${info.phRange}`,
      `Watering: ${info.wateringSchedule}`,
      `Fertilizer: ${info.fertilizer}`,
      `Pest Control: ${info.pestControl}`,
      `Harvest Period: ${info.harvestPeriod}`,
      `Expected Yield: ${info.yieldEstimation}`,
    ];
    
    lines.forEach((line, index) => {
      doc.text(line, 20, 65 + (index * 8));
    });

    doc.save(`${plant.name.replace(/\s+/g, '_')}_cultivation_guide.pdf`);
  };

  const cultivationItems: CultivationInfoItem[] = selectedPlant ? [
    { icon: <Sun className="w-5 h-5" />, label: 'Growing Season', value: selectedPlant.cultivationInfo.season, color: 'text-gold' },
    { icon: <Thermometer className="w-5 h-5" />, label: 'Climate', value: selectedPlant.cultivationInfo.climate, color: 'text-secondary' },
    { icon: <Scale className="w-5 h-5" />, label: 'Soil Type', value: selectedPlant.cultivationInfo.soilType, color: 'text-earth' },
    { icon: <Droplets className="w-5 h-5" />, label: 'Watering Schedule', value: selectedPlant.cultivationInfo.wateringSchedule, color: 'text-blue-500' },
    { icon: <Bug className="w-5 h-5" />, label: 'Pest Control', value: selectedPlant.cultivationInfo.pestControl, color: 'text-destructive' },
    { icon: <Calendar className="w-5 h-5" />, label: 'Harvest Period', value: selectedPlant.cultivationInfo.harvestPeriod, color: 'text-leaf' },
  ] : [];

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Selection Controls */}
      <Card>
        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Plant</label>
              <Select onValueChange={handlePlantSelect}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a medicinal plant" />
                </SelectTrigger>
                <SelectContent>
                  {mockPlants.map(plant => (
                    <SelectItem key={plant.id} value={plant.id}>
                      {plant.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Your Location (Pincode)</label>
              <div className="flex gap-2">
                <Input
                  placeholder="Enter pincode for local recommendations"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
                <Button variant="outline" size="icon">
                  <MapPin className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cultivation Guide */}
      {selectedPlant && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Header */}
          <Card className="overflow-hidden">
            <div className="gradient-forest p-6 text-primary-foreground">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
                    {selectedPlant.name}
                  </h2>
                  <p className="text-primary-foreground/80 italic">{selectedPlant.scientificName}</p>
                  <div className="mt-3 inline-block px-3 py-1 rounded-full bg-primary-foreground/20">
                    {selectedPlant.ayushSystem}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="icon"
                    onClick={isSpeaking ? stopSpeaking : speakInfo}
                    title={isSpeaking ? 'Stop speaking' : 'Listen to guide'}
                  >
                    {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    onClick={downloadPDF}
                    title="Download PDF"
                  >
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Info Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cultivationItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-soft transition-shadow">
                  <CardContent className="p-5">
                    <div className={`flex items-center gap-3 mb-3 ${item.color}`}>
                      {item.icon}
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

          {/* Additional Info */}
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Fertilizer Recommendation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {selectedPlant.cultivationInfo.fertilizer}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Expected Yield</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {selectedPlant.cultivationInfo.yieldEstimation}
                </p>
              </CardContent>
            </Card>
          </div>

          {location && (
            <Card className="border-gold/30 bg-gold/5">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-2 text-gold">
                  <MapPin className="w-4 h-4" />
                  <span className="font-semibold">Regional Advisory for {location}</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Based on your location, we recommend starting cultivation in the early monsoon season. 
                  Local soil conditions are generally favorable for {selectedPlant.name}. 
                  Contact your local agricultural extension office for specific guidance.
                </p>
              </CardContent>
            </Card>
          )}
        </motion.div>
      )}
    </div>
  );
};
