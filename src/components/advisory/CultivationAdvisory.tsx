import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2, VolumeX, Download, MapPin, Thermometer, Droplets, Sun, Bug,
  Calendar, Scale, Leaf, AlertCircle, CheckCircle, Pause, Play, RotateCcw,
  Sprout, Loader2, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Plant } from '@/lib/types';
import { mockPlants } from '@/lib/mock-data';
import { getRegionByPincode, isValidIndianPincode, getClimateRecommendations, RegionInfo } from '@/lib/pincode-data';
import { jsPDF } from 'jspdf';

interface CultivationAdvisoryProps {
  className?: string;
}

export const CultivationAdvisory = ({ className = '' }: CultivationAdvisoryProps) => {
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [pincode, setPincode] = useState('');
  const [regionInfo, setRegionInfo] = useState<RegionInfo | null>(null);
  const [pincodeError, setPincodeError] = useState('');
  const [isValidating, setIsValidating] = useState(false);

  // Voice state
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [voiceProgress, setVoiceProgress] = useState(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Growth Stage State
  const [activeStage, setActiveStage] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});

  const growthStages = selectedPlant ? [
    {
      id: 'prep',
      title: 'Soil Preparation',
      icon: Sprout,
      color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
      tasks: [
        `Clear the site and loosen soil to 12 inches depth`,
        `Mix in organic compost and ${selectedPlant.cultivationInfo.soilType}`,
        `Test and adjust soil pH to ${selectedPlant.cultivationInfo.phRange}`,
        `Create raised beds or ridges if needed for drainage`
      ]
    },
    {
      id: 'planting',
      title: 'Sowing & Planting',
      icon: Leaf,
      color: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      tasks: [
        `Identify best sowing time: ${selectedPlant.cultivationInfo.season}`,
        `Space seeds/saplings according to standard protocols`,
        `Apply light first watering immediately after planting`,
        `Label the planting area with date and species name`
      ]
    },
    {
      id: 'care',
      title: 'Active Growth Care',
      icon: Droplets,
      color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      tasks: [
        `Follow watering schedule: ${selectedPlant.cultivationInfo.wateringSchedule}`,
        `Monitor for pests: ${selectedPlant.cultivationInfo.pestControl}`,
        `Apply organic fertilizer: ${selectedPlant.cultivationInfo.fertilizer}`,
        `Weed regularly to reduce nutrient competition`
      ]
    },
    {
      id: 'harvest',
      title: 'Harvesting',
      icon: CheckCircle,
      color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      tasks: [
        `Check for maturity indicators after ${selectedPlant.cultivationInfo.harvestPeriod}`,
        `Harvest during early morning hours for maximum potency`,
        `Sort and clean the harvested plant parts`,
        `Prepare for drying or immediate processing`
      ]
    }
  ] : [];

  const handleTaskToggle = (taskId: string) => {
    setCompletedTasks(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  const calculateProgress = (stageIndex: number) => {
    if (!growthStages[stageIndex]) return 0;
    const stageTasks = growthStages[stageIndex].tasks;
    const completed = stageTasks.filter(task => completedTasks[`${growthStages[stageIndex].id}-${task}`]).length;
    return (completed / stageTasks.length) * 100;
  };

  const totalTasksCount = growthStages.reduce((acc, stage) => acc + stage.tasks.length, 0);
  const totalCompletedCount = Object.values(completedTasks).filter(Boolean).length;
  const overallProgress = totalTasksCount > 0 ? Math.round((totalCompletedCount / totalTasksCount) * 100) : 0;

  const handlePlantSelect = (plantId: string) => {
    const plant = mockPlants.find(p => p.id === plantId);
    setSelectedPlant(plant || null);
    // Reset voice when plant changes
    stopSpeaking();
  };

  const handlePincodeChange = (value: string) => {
    setPincode(value);
    setPincodeError('');
    setRegionInfo(null);

    if (value.length === 6) {
      setIsValidating(true);
      // Simulate validation delay
      setTimeout(() => {
        if (!isValidIndianPincode(value)) {
          setPincodeError('Please enter a valid 6-digit Indian pincode');
        } else {
          const region = getRegionByPincode(value);
          if (region) {
            setRegionInfo(region);
          } else {
            setPincodeError('Pincode not found in our database. Using default recommendations.');
            // Set default moderate climate
            setRegionInfo({
              state: 'India',
              district: 'General',
              climateZone: 'moderate',
              averageTemperature: '20-35°C',
              rainfall: '800mm',
              bestSeason: 'Oct-Mar',
            });
          }
        }
        setIsValidating(false);
      }, 500);
    }
  };

  const generateVoiceScript = () => {
    if (!selectedPlant) return '';

    const climateRec = regionInfo
      ? getClimateRecommendations(regionInfo.climateZone, selectedPlant.name)
      : null;

    let script = `
      Cultivation guide for ${selectedPlant.name}.
      
      Growing Season: ${selectedPlant.cultivationInfo.season}.
      
      Climate Requirement: ${selectedPlant.cultivationInfo.climate}.
      
      Soil Type: ${selectedPlant.cultivationInfo.soilType}. 
      The ideal pH range is ${selectedPlant.cultivationInfo.phRange}.
      
      Watering Schedule: ${selectedPlant.cultivationInfo.wateringSchedule}.
      
      Fertilizer: ${selectedPlant.cultivationInfo.fertilizer}.
      
      Pest Control: ${selectedPlant.cultivationInfo.pestControl}.
      
      Harvest Period: ${selectedPlant.cultivationInfo.harvestPeriod}.
      
      Expected Yield: ${selectedPlant.cultivationInfo.yieldEstimation}.
    `;

    if (regionInfo && climateRec) {
      script += `
        Regional Advisory for ${regionInfo.district}, ${regionInfo.state}:
        
        Your region has a ${regionInfo.climateZone} climate with average temperature of ${regionInfo.averageTemperature}.
        
        Watering Tip: ${climateRec.watering}
        
        Soil Preparation: ${climateRec.soilTips}
        
        Best Sowing Time: ${climateRec.sowingTime}
        
        ${climateRec.regionalTip}
      `;
    }

    return script;
  };

  const speakInfo = () => {
    if (!selectedPlant) return;

    if (isPaused && utteranceRef.current) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      return;
    }

    stopSpeaking();

    const text = generateVoiceScript();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.85;
    utterance.pitch = 1;
    utterance.lang = 'en-IN';

    // Get Indian English voice if available
    const voices = window.speechSynthesis.getVoices();
    const indianVoice = voices.find(v => v.lang === 'en-IN') || voices.find(v => v.lang.startsWith('en'));
    if (indianVoice) utterance.voice = indianVoice;

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
      setVoiceProgress(100);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    utterance.onboundary = (event) => {
      const progress = (event.charIndex / text.length) * 100;
      setVoiceProgress(progress);
    };

    utteranceRef.current = utterance;
    setIsSpeaking(true);
    setVoiceProgress(0);
    window.speechSynthesis.speak(utterance);
  };

  const pauseSpeaking = () => {
    window.speechSynthesis.pause();
    setIsPaused(true);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
    setVoiceProgress(0);
  };

  const downloadPDF = () => {
    if (!selectedPlant) return;

    const doc = new jsPDF();
    const plant = selectedPlant;
    const climateRec = regionInfo
      ? getClimateRecommendations(regionInfo.climateZone, plant.name)
      : null;

    // Header
    doc.setFillColor(34, 139, 34);
    doc.rect(0, 0, 210, 40, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.text(`Cultivation Guide`, 20, 20);
    doc.setFontSize(16);
    doc.text(`${plant.name} (${plant.scientificName})`, 20, 32);

    doc.setTextColor(0, 0, 0);

    // Plant Info
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Plant Information', 20, 55);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.text(`AYUSH System: ${plant.ayushSystem}`, 20, 65);
    doc.text(`Medicinal Uses: ${plant.medicinalUses.join(', ')}`, 20, 73);

    // Cultivation Info
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('Cultivation Information', 20, 90);

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    const info = plant.cultivationInfo;
    const cultivationLines = [
      `Growing Season: ${info.season}`,
      `Climate: ${info.climate}`,
      `Soil Type: ${info.soilType}`,
      `pH Range: ${info.phRange}`,
      `Watering: ${info.wateringSchedule}`,
      `Fertilizer: ${info.fertilizer}`,
      `Pest Control: ${info.pestControl}`,
      `Harvest Period: ${info.harvestPeriod}`,
      `Expected Yield: ${info.yieldEstimation}`,
    ];

    let yPos = 100;
    cultivationLines.forEach(line => {
      const splitLine = doc.splitTextToSize(line, 170);
      doc.text(splitLine, 20, yPos);
      yPos += splitLine.length * 7;
    });

    // Regional Advisory
    if (regionInfo && climateRec) {
      yPos += 10;
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text(`Regional Advisory - ${regionInfo.district}, ${regionInfo.state}`, 20, yPos);

      yPos += 10;
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');

      const regionalLines = [
        `Climate Zone: ${regionInfo.climateZone.charAt(0).toUpperCase() + regionInfo.climateZone.slice(1)}`,
        `Average Temperature: ${regionInfo.averageTemperature}`,
        `Annual Rainfall: ${regionInfo.rainfall}`,
        `Best Season: ${regionInfo.bestSeason}`,
        '',
        `Watering Tip: ${climateRec.watering}`,
        '',
        `Soil Preparation: ${climateRec.soilTips}`,
        '',
        `Sowing Time: ${climateRec.sowingTime}`,
        '',
        `Fertilizer: ${climateRec.fertilizer}`,
        '',
        `Regional Tip: ${climateRec.regionalTip}`,
      ];

      regionalLines.forEach(line => {
        if (yPos > 270) {
          doc.addPage();
          yPos = 20;
        }
        const splitLine = doc.splitTextToSize(line, 170);
        doc.text(splitLine, 20, yPos);
        yPos += splitLine.length * 7;
      });
    }

    // Footer
    doc.setFontSize(9);
    doc.setTextColor(128, 128, 128);
    doc.text(`Generated on ${new Date().toLocaleDateString('en-IN')} | AYUSH Herbal Garden`, 20, 285);

    doc.save(`${plant.name.replace(/\s+/g, '_')}_cultivation_guide${regionInfo ? `_${pincode}` : ''}.pdf`);
  };

  const climateRec = regionInfo && selectedPlant
    ? getClimateRecommendations(regionInfo.climateZone, selectedPlant.name)
    : null;

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Selection Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-primary" />
            Select Plant & Location
          </CardTitle>
          <CardDescription>
            Choose a medicinal plant and enter your pincode for personalized cultivation advice
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Choose a Medicinal Plant</label>
              <Select onValueChange={handlePlantSelect}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select a plant..." />
                </SelectTrigger>
                <SelectContent>
                  {mockPlants.map(plant => (
                    <SelectItem key={plant.id} value={plant.id}>
                      <div className="flex items-center gap-2">
                        <Leaf className="w-4 h-4 text-primary" />
                        <span>{plant.name}</span>
                        <Badge variant="secondary" className="ml-2 text-xs">
                          {plant.ayushSystem}
                        </Badge>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Your Location (Pincode)</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Input
                    placeholder="Enter 6-digit Indian pincode"
                    value={pincode}
                    onChange={(e) => handlePincodeChange(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    className={`h-12 ${pincodeError && !regionInfo ? 'border-destructive' : regionInfo ? 'border-green-500' : ''}`}
                    maxLength={6}
                  />
                  {isValidating && (
                    <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin text-muted-foreground" />
                  )}
                  {regionInfo && !isValidating && (
                    <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-green-500" />
                  )}
                </div>
                <Button variant="outline" size="icon" className="h-12 w-12">
                  <MapPin className="w-4 h-4" />
                </Button>
              </div>
              {pincodeError && (
                <p className="text-xs text-destructive flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {pincodeError}
                </p>
              )}
              {regionInfo && (
                <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  {regionInfo.district}, {regionInfo.state} - {regionInfo.climateZone} climate
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cultivation Guide */}
      <AnimatePresence>
        {selectedPlant && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Header Card */}
            <Card className="overflow-hidden">
              <div className="bg-gradient-to-r from-primary to-primary/80 p-6 text-primary-foreground">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <Badge variant="secondary" className="mb-3">
                      {selectedPlant.ayushSystem}
                    </Badge>
                    <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
                      {selectedPlant.name}
                    </h2>
                    <p className="text-primary-foreground/80 italic">{selectedPlant.scientificName}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    {/* Voice Controls */}
                    <div className="flex gap-2">
                      {!isSpeaking ? (
                        <Button
                          variant="secondary"
                          onClick={speakInfo}
                          title="Listen to cultivation guide"
                        >
                          <Volume2 className="w-4 h-4 mr-2" />
                          Listen
                        </Button>
                      ) : (
                        <>
                          <Button
                            variant="secondary"
                            size="icon"
                            onClick={isPaused ? speakInfo : pauseSpeaking}
                            title={isPaused ? 'Resume' : 'Pause'}
                          >
                            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                          </Button>
                          <Button
                            variant="secondary"
                            size="icon"
                            onClick={stopSpeaking}
                            title="Stop"
                          >
                            <VolumeX className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="secondary"
                            size="icon"
                            onClick={() => { stopSpeaking(); speakInfo(); }}
                            title="Replay"
                          >
                            <RotateCcw className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>

                    <Button
                      variant="secondary"
                      onClick={downloadPDF}
                      title="Download PDF Guide"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      PDF
                    </Button>
                  </div>
                </div>

                {/* Voice Progress */}
                {isSpeaking && (
                  <div className="mt-4">
                    <div className="h-1 bg-primary-foreground/20 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-primary-foreground/60"
                        initial={{ width: 0 }}
                        animate={{ width: `${voiceProgress}%` }}
                      />
                    </div>
                    <p className="text-xs mt-1 text-primary-foreground/60">
                      {isPaused ? 'Paused' : 'Playing...'} - {Math.round(voiceProgress)}%
                    </p>
                  </div>
                )}
              </div>
            </Card>

            {/* Quick Info Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Sun, label: 'Season', value: selectedPlant.cultivationInfo.season.split('(')[0].trim(), color: 'text-amber-500' },
                { icon: Thermometer, label: 'Climate', value: selectedPlant.cultivationInfo.climate.split(',')[0], color: 'text-orange-500' },
                { icon: Scale, label: 'pH Range', value: selectedPlant.cultivationInfo.phRange, color: 'text-green-500' },
                { icon: Calendar, label: 'Harvest', value: selectedPlant.cultivationInfo.harvestPeriod.split('after')[0].trim(), color: 'text-blue-500' },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Card className="h-full">
                    <CardContent className="p-4 text-center">
                      <item.icon className={`w-6 h-6 mx-auto mb-2 ${item.color}`} />
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                      <p className="font-semibold text-sm mt-1">{item.value}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Interactive Growth Stepper */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold flex items-center gap-2">
                  <Sprout className="w-5 h-5 text-primary" />
                  Cultivation Roadmap
                </h3>
                <Badge variant="outline" className="text-[10px] uppercase tracking-wider">
                  Interactive Guide
                </Badge>
              </div>

              {/* Stepper Header */}
              <div className="grid grid-cols-4 gap-2">
                {growthStages.map((stage, idx) => (
                  <button
                    key={stage.id}
                    onClick={() => setActiveStage(idx)}
                    className={`relative p-3 rounded-xl transition-all border-2 text-left group
                      ${activeStage === idx
                        ? 'border-primary bg-primary/5'
                        : 'border-transparent bg-muted/50 hover:bg-muted'}`}
                  >
                    <div className={`p-2 rounded-lg w-fit mb-2 ${stage.color} ${activeStage === idx ? 'scale-110' : ''} transition-transform`}>
                      <stage.icon className="w-4 h-4" />
                    </div>
                    <p className={`text-[10px] font-bold uppercase tracking-tighter transition-colors
                      ${activeStage === idx ? 'text-primary' : 'text-muted-foreground'}`}>
                      Step {idx + 1}
                    </p>
                    <h4 className={`text-xs font-bold leading-tight line-clamp-1
                      ${activeStage === idx ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {stage.title}
                    </h4>

                    {/* Tiny Progress Bar on each step */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted overflow-hidden rounded-b-xl">
                      <motion.div
                        className="h-full bg-primary"
                        initial={{ width: 0 }}
                        animate={{ width: `${calculateProgress(idx)}%` }}
                      />
                    </div>
                  </button>
                ))}
              </div>

              {/* Active Stage Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid md:grid-cols-3 gap-6"
                >
                  <Card className="md:col-span-2 border-primary/10">
                    <CardHeader className="pb-3 px-5 pt-5">
                      {(() => {
                        const ActiveIcon = growthStages[activeStage].icon;
                        return (
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-lg flex items-center gap-2">
                              <div className={`p-1.5 rounded-md ${growthStages[activeStage].color}`}>
                                <ActiveIcon className="w-4 h-4" />
                              </div>
                              {growthStages[activeStage].title}
                            </CardTitle>
                            <p className="text-[10px] font-bold text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                              {Math.round(calculateProgress(activeStage))}% Complete
                            </p>
                          </div>
                        );
                      })()}
                    </CardHeader>
                    <CardContent className="px-5 pb-5 space-y-4">
                      <div className="space-y-2">
                        {growthStages[activeStage].tasks.map((task, idx) => {
                          const taskId = `${growthStages[activeStage].id}-${task}`;
                          const id = `task-${activeStage}-${idx}`;
                          return (
                            <div
                              key={idx}
                              className={`flex items-start gap-3 p-3 rounded-lg border transition-all cursor-pointer
                                ${completedTasks[taskId]
                                  ? 'bg-primary/5 border-primary/20'
                                  : 'bg-background border-border hover:border-primary/30'}`}
                              onClick={() => handleTaskToggle(taskId)}
                            >
                              <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors
                                ${completedTasks[taskId] ? 'bg-primary border-primary' : 'border-muted-foreground/30'}`}>
                                {completedTasks[taskId] && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                              </div>
                              <label
                                htmlFor={id}
                                className={`text-sm leading-tight cursor-pointer ${completedTasks[taskId] ? 'text-primary/80 line-through font-medium' : ''}`}
                              >
                                {task}
                              </label>
                            </div>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Stage Specific Side Insight */}
                  <div className="space-y-4">
                    <Card className="bg-gradient-to-br from-primary/10 to-transparent border-0 shadow-none">
                      <CardContent className="p-5 text-center">
                        <Sparkles className="w-6 h-6 mx-auto mb-3 text-primary opacity-60" />
                        <h4 className="text-sm font-bold mb-2">Expert Tip</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {activeStage === 0 && "Proper soil aeration is key for medicinal root development. Don't skip the deep tilling step!"}
                          {activeStage === 1 && "The depth of sowing should ideally be twice the size of the seed for better germination."}
                          {activeStage === 2 && "Mulching during this stage helps retain moisture and keeps weeds at bay naturally."}
                          {activeStage === 3 && "Harvest leaves after the dew has evaporated but before the sun is at its peak."}
                        </p>
                      </CardContent>
                    </Card>

                    <Card className="border-dashed border-2">
                      <CardContent className="p-5">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-3">Overall Progress</h4>
                        <div className="flex items-end gap-2 mb-1">
                          <span className="text-3xl font-display font-bold">
                            {overallProgress}
                          </span>
                          <span className="text-xs text-muted-foreground mb-1.5">% Total</span>
                        </div>
                        <div className="h-1 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-primary"
                            initial={{ width: 0 }}
                            animate={{ width: `${overallProgress}%` }}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Additional Info */}
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Leaf className="w-4 h-4 text-primary" />
                    Fertilizer Recommendation
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {climateRec?.fertilizer || selectedPlant.cultivationInfo.fertilizer}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Scale className="w-4 h-4 text-primary" />
                    Expected Yield
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {selectedPlant.cultivationInfo.yieldEstimation}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Regional Advisory */}
            {regionInfo && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="border-2 border-primary/20 bg-primary/5">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-primary" />
                      Regional Advisory for {regionInfo.district}, {regionInfo.state}
                    </CardTitle>
                    <CardDescription>
                      Personalized recommendations based on your local climate
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-background rounded-lg">
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Climate Zone</p>
                        <p className="font-semibold capitalize">{regionInfo.climateZone}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Temperature</p>
                        <p className="font-semibold">{regionInfo.averageTemperature}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Rainfall</p>
                        <p className="font-semibold">{regionInfo.rainfall}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Best Season</p>
                        <p className="font-semibold">{regionInfo.bestSeason}</p>
                      </div>
                    </div>

                    <Separator />

                    {climateRec && (
                      <div className="space-y-3">
                        <Alert>
                          <Leaf className="w-4 h-4" />
                          <AlertDescription>
                            <strong>Regional Tip:</strong> {climateRec.regionalTip}
                          </AlertDescription>
                        </Alert>

                        <div className="grid md:grid-cols-2 gap-3 text-sm">
                          <div className="p-3 rounded-lg bg-background">
                            <p className="font-medium mb-1">💧 Watering</p>
                            <p className="text-muted-foreground">{climateRec.watering}</p>
                          </div>
                          <div className="p-3 rounded-lg bg-background">
                            <p className="font-medium mb-1">🌱 Sowing Time</p>
                            <p className="text-muted-foreground">{climateRec.sowingTime}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
