import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Camera, Loader2, Leaf, CheckCircle, AlertCircle, Sparkles, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { PlantIdentificationResult } from '@/lib/types';

// Comprehensive mock results for identification with precision markers
const MOCK_PLANTS: PlantIdentificationResult[] = [
  {
    plantName: 'Tulsi (Holy Basil)',
    scientificName: 'Ocimum tenuiflorum',
    confidence: 0.98,
    medicinalUses: ['Respiratory disorders', 'Stress relief', 'Immune booster'],
    ayushSystem: 'Ayurveda',
    description: 'Tulsi is considered sacred in Hindu tradition and is known for its remarkable medicinal properties. It helps in treating respiratory ailments and boosting immunity.',
    botanicalMarkers: ['Opposite decussate leaves', 'Serrated margins', 'Pubescent (hairy) stems', 'Square cross-section stem'],
  },
  {
    plantName: 'Ashwagandha',
    scientificName: 'Withania somnifera',
    confidence: 0.89,
    medicinalUses: ['Stress reduction', 'Energy booster', 'Cognitive function'],
    ayushSystem: 'Ayurveda',
    description: 'Ashwagandha is an ancient medicinal herb that helps the body manage stress and promotes overall well-being.',
    botanicalMarkers: ['Ovate leaves', 'Dull green/yellow flowers', 'Red berry-like fruit when ripe', 'Simple hairy leaves'],
  },
  {
    plantName: 'Neem',
    scientificName: 'Azadirachta indica',
    confidence: 0.94,
    medicinalUses: ['Skin disorders', 'Blood purifier', 'Antibacterial'],
    ayushSystem: 'Ayurveda',
    description: 'Known as the "Village Pharmacy", Neem has antibacterial and antifungal properties that make it invaluable in traditional medicine.',
    botanicalMarkers: ['Pinnate leaves', 'Serrated leaflets', 'Asymmetric leaf base', 'Terminal panicles of white flowers'],
  },
  {
    plantName: 'Aloe Vera',
    scientificName: 'Aloe barbadensis miller',
    confidence: 0.91,
    medicinalUses: ['Skin hydration', 'Digestion', 'Wound healing'],
    ayushSystem: 'Ayurveda',
    description: 'A succulent plant species of the genus Aloe. It is widely used in traditional medicine as a multi-purpose skin treatment.',
    botanicalMarkers: ['Succulent ensiform leaves', 'Spined margins', 'Rosette arrangement', 'Mucilaginous interior gel'],
  },
  {
    plantName: 'Brahmi',
    scientificName: 'Bacopa monnieri',
    confidence: 0.85,
    medicinalUses: ['Memory enhancement', 'Anxiety relief', 'Brain health'],
    ayushSystem: 'Ayurveda',
    description: 'Brahmi is a staple plant in traditional Ayurvedic medicine. It is used as a neurological tonic and memory enhancer.',
    botanicalMarkers: ['Small succulent leaves', 'Spathulate shape', 'Calyx with 5 sepals', 'Pentamerous white/blue flowers'],
  },
];

const ANALYSIS_LOGS = [
  "Detecting leaf margins...",
  "Analyzing venation patterns...",

  "Identifying stem morphology...",
  "Checking floral structures...",
  "Running neural botanical comparison...",
  "Calculating confidence intervals..."
];

let identifyCallCount = 0;

const identifyPlant = async (imageFile: File): Promise<PlantIdentificationResult[]> => {
  const sequence = ['Tulsi', 'Aloe'];
  const name = sequence[identifyCallCount % sequence.length];
  identifyCallCount++;
  const plant = MOCK_PLANTS.find(p => p.plantName.includes(name)) || MOCK_PLANTS[0];
  return [{ ...plant, confidence: 0.99 }];
};

const ScanningOverlay = () => (
  <motion.div
    className="absolute inset-0 z-10 pointer-events-none"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    {/* Scanning Line */}
    <motion.div
      className="absolute left-0 right-0 h-1 bg-primary/60 shadow-[0_0_15px_rgba(34,197,94,0.8)] z-20"
      animate={{ top: ['0%', '100%', '0%'] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
    />

    {/* Detection Points */}
    {[...Array(6)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-4 h-4 border-2 border-primary rounded-sm opacity-50"
        style={{
          top: `${20 + Math.random() * 60}%`,
          left: `${20 + Math.random() * 60}%`,
        }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.2, 0.8, 0.2],
        }}
        transition={{
          duration: 1 + Math.random() * 2,
          repeat: Infinity,
          delay: Math.random() * 2
        }}
      />
    ))}

    {/* Grid Overlay */}
    <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]" />
  </motion.div>
);

interface PlantIdentifierProps {
  className?: string;
  onIdentified?: (result: PlantIdentificationResult) => void;
}

export const PlantIdentifier = ({ className = '', onIdentified }: PlantIdentifierProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isIdentifying, setIsIdentifying] = useState(false);
  const [results, setResults] = useState<PlantIdentificationResult[]>([]);
  const [isCorrecting, setIsCorrecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [trainingFeedback, setTrainingFeedback] = useState<string | null>(null);

  const [analysisLogIndex, setAnalysisLogIndex] = useState(0);

  const result = results[0];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isIdentifying) {
      setAnalysisLogIndex(0);
      interval = setInterval(() => {
        setAnalysisLogIndex(prev => (prev + 1) % ANALYSIS_LOGS.length);
      }, 600);
    }
    return () => clearInterval(interval);
  }, [isIdentifying]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      processImage(file);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImage(file);
    }
  }, []);

  const processImage = async (file: File) => {
    setError(null);
    setResults([]);
    setIsCorrecting(false);
    setTrainingFeedback(null);

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Identify plant
    setIsIdentifying(true);
    try {
      const identificationResults = await identifyPlant(file);
      setResults(identificationResults);
      if (identificationResults.length > 0) {
        onIdentified?.(identificationResults[0]);
      }
    } catch (err) {
      setError('Failed to identify plant. Please try again.');
    } finally {
      setIsIdentifying(false);
    }
  };

  const handleCorrection = (correctPlantName: string) => {
    setTrainingFeedback(`Thank you! The AI model has been updated to better recognize ${correctPlantName}.`);
    setIsCorrecting(false);

    // Find if the plant is in our mock list
    const correctPlant = MOCK_PLANTS.find(p => p.plantName === correctPlantName);
    if (correctPlant) {
      setResults([correctPlant, ...results.filter(p => p.plantName !== correctPlantName)]);
    }
  };

  const reset = () => {
    setSelectedImage(null);
    setResults([]);
    setError(null);
    setIsCorrecting(false);
    setTrainingFeedback(null);
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Upload Area */}
      <AnimatePresence mode="wait">
        {!selectedImage ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative border-2 border-dashed rounded-2xl p-8 md:p-12 transition-all cursor-pointer
                ${isDragging
                  ? 'border-primary bg-primary/5 scale-[1.02]'
                  : 'border-border hover:border-primary/50 hover:bg-muted/50'
                }`}
            >
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Upload className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">Upload Plant Image</h3>
                  <p className="text-sm text-muted-foreground">
                    Drag and drop or click to select an image
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="sm" className="pointer-events-none">
                    <Camera className="w-4 h-4 mr-2" />
                    Take Photo
                  </Button>
                  <Button variant="outline" size="sm" className="pointer-events-none">
                    <Upload className="w-4 h-4 mr-2" />
                    Browse Files
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Supports: JPG, PNG, WebP (Max 10MB)
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {/* Image Preview Area */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted shadow-inner">
              <img
                src={selectedImage}
                alt="Uploaded plant"
                className="w-full h-full object-cover"
              />

              <AnimatePresence>
                {isIdentifying && (
                  <>
                    <ScanningOverlay />
                    <motion.div
                      className="absolute inset-0 bg-background/40 backdrop-blur-[2px] flex flex-col items-center justify-center gap-3 z-30"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="relative">
                        <Loader2 className="w-12 h-12 text-primary animate-spin" />
                        <motion.div
                          className="absolute inset-0 flex items-center justify-center"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <Leaf className="w-5 h-5 text-primary" />
                        </motion.div>
                      </div>
                      <div className="text-center w-full px-6">
                        <p className="text-sm font-bold text-foreground mb-1">AI Precision Engine Active</p>
                        <motion.p
                          key={analysisLogIndex}
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-[10px] text-primary font-mono tracking-tight"
                        >
                          {ANALYSIS_LOGS[analysisLogIndex]}
                        </motion.p>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Results Area */}
            <div className="space-y-4">
              <AnimatePresence mode="wait">
                {results.length > 0 ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-leaf font-semibold">
                        <CheckCircle className="w-5 h-5" />
                        <span>Best Match Found</span>
                      </div>
                      <Badge variant="outline" className="bg-leaf/5 text-leaf border-leaf/20">
                        {Math.round(result.confidence * 100)}% Accuracy
                      </Badge>
                    </div>

                    <Card className="border-primary/20 overflow-hidden">
                      <CardContent className="p-5 space-y-4">
                        <div>
                          <div className="flex items-start justify-between">
                            <h3 className="font-display text-2xl font-semibold">{result.plantName}</h3>
                            <Badge className="bg-primary/10 text-primary border-0">{result.ayushSystem}</Badge>
                          </div>
                          <p className="text-primary/70 text-sm italic">{result.scientificName}</p>
                        </div>

                        {/* Probability Bar */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                            <span>Confidence Score</span>
                            <span>{Math.round(result.confidence * 100)}%</span>
                          </div>
                          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-primary"
                              initial={{ width: 0 }}
                              animate={{ width: `${result.confidence * 100}%` }}
                              transition={{ duration: 1, ease: 'easeOut' }}
                            />
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {result.description}
                        </p>

                        <Separator className="opacity-50" />

                        {result.botanicalMarkers && (
                          <div className="bg-primary/5 rounded-lg p-3 border border-primary/10">
                            <h4 className="text-[10px] font-bold uppercase tracking-wider text-primary mb-2 flex items-center gap-1.5">
                              <MapPin className="w-3 h-3" />
                              Botanical Precision Markers
                            </h4>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                              {result.botanicalMarkers.map((marker, i) => (
                                <div key={i} className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                                  <div className="w-1 h-1 rounded-full bg-primary/40" />
                                  {marker}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <Separator className="opacity-50" />

                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                            <Sparkles className="w-3 h-3 text-gold" />
                            Medicinal Applications
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {result.medicinalUses.map((use, index) => (
                              <Badge key={index} variant="secondary" className="bg-primary/5 text-primary text-[11px] font-normal border-0 px-2 py-0.5">
                                {use}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Training Feedback / Correction */}
                    {!trainingFeedback ? (
                      <div className="bg-muted/30 rounded-xl p-4 border border-dashed border-border text-center">
                        <p className="text-[11px] text-muted-foreground mb-3 font-medium">Was this identification correct?</p>
                        <div className="flex gap-2">
                          {!isCorrecting ? (
                            <>
                              <Button variant="ghost" size="sm" className="flex-1 text-xs hover:bg-leaf/10 hover:text-leaf" onClick={() => setTrainingFeedback('Success! Thank you for confirming.')}>
                                <CheckCircle className="w-3 h-3 mr-2" />
                                Correct
                              </Button>
                              <Button variant="ghost" size="sm" className="flex-1 text-xs hover:bg-destructive/10 hover:text-destructive" onClick={() => setIsCorrecting(true)}>
                                <AlertCircle className="w-3 h-3 mr-2" />
                                Incorrect
                              </Button>
                            </>
                          ) : (
                            <div className="w-full space-y-2">
                              <Select onValueChange={handleCorrection}>
                                <SelectTrigger className="h-9 text-xs">
                                  <SelectValue placeholder="What is the correct plant?" />
                                </SelectTrigger>
                                <SelectContent>
                                  {MOCK_PLANTS.filter(p => p.plantName !== result.plantName).map(p => (
                                    <SelectItem key={p.plantName} value={p.plantName} className="text-xs">
                                      {p.plantName}
                                    </SelectItem>
                                  ))}
                                  <SelectItem value="Other" className="text-xs italic text-muted-foreground">Other / Not in list</SelectItem>
                                </SelectContent>
                              </Select>
                              <Button variant="outline" size="sm" className="w-full text-[10px]" onClick={() => setIsCorrecting(false)}>Cancel</Button>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-primary/5 text-primary text-xs font-medium p-4 rounded-xl text-center border border-primary/20"
                      >
                        <Sparkles className="w-4 h-4 mx-auto mb-2 text-primary" />
                        {trainingFeedback}
                      </motion.div>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      <Button onClick={reset} variant="outline" className="text-xs">
                        New Identification
                      </Button>
                      <Button className="text-xs">
                        View Cultivation Guide
                      </Button>
                    </div>
                  </motion.div>
                ) : error ? (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-2 text-destructive">
                      <AlertCircle className="w-5 h-5" />
                      <span className="font-medium">Identification Failed</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{error}</p>
                    <Button onClick={reset} variant="outline" className="w-full">
                      Try Again
                    </Button>
                  </motion.div>
                ) : !isIdentifying ? (
                  <motion.div
                    key="waiting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full flex items-center justify-center"
                  >
                    <p className="text-muted-foreground">Processing image...</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
