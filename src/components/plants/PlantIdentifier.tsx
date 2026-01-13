import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Camera, Loader2, Leaf, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlantIdentificationResult } from '@/lib/types';

// Mock identification function - in production, this would call Plant.id or similar API
const identifyPlant = async (imageFile: File): Promise<PlantIdentificationResult> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Mock results based on random selection
  const mockResults: PlantIdentificationResult[] = [
    {
      plantName: 'Tulsi (Holy Basil)',
      scientificName: 'Ocimum tenuiflorum',
      confidence: 0.94,
      medicinalUses: ['Respiratory disorders', 'Stress relief', 'Immune booster'],
      ayushSystem: 'Ayurveda',
      description: 'Tulsi is considered sacred in Hindu tradition and is known for its remarkable medicinal properties. It helps in treating respiratory ailments and boosting immunity.',
    },
    {
      plantName: 'Ashwagandha',
      scientificName: 'Withania somnifera',
      confidence: 0.89,
      medicinalUses: ['Stress reduction', 'Energy booster', 'Cognitive function'],
      ayushSystem: 'Ayurveda',
      description: 'Ashwagandha is an ancient medicinal herb that helps the body manage stress and promotes overall well-being.',
    },
    {
      plantName: 'Neem',
      scientificName: 'Azadirachta indica',
      confidence: 0.91,
      medicinalUses: ['Skin disorders', 'Blood purifier', 'Antibacterial'],
      ayushSystem: 'Ayurveda',
      description: 'Known as the "Village Pharmacy", Neem has antibacterial and antifungal properties that make it invaluable in traditional medicine.',
    },
  ];
  
  return mockResults[Math.floor(Math.random() * mockResults.length)];
};

interface PlantIdentifierProps {
  className?: string;
  onIdentified?: (result: PlantIdentificationResult) => void;
}

export const PlantIdentifier = ({ className = '', onIdentified }: PlantIdentifierProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isIdentifying, setIsIdentifying] = useState(false);
  const [result, setResult] = useState<PlantIdentificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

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
    setResult(null);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Identify plant
    setIsIdentifying(true);
    try {
      const identificationResult = await identifyPlant(file);
      setResult(identificationResult);
      onIdentified?.(identificationResult);
    } catch (err) {
      setError('Failed to identify plant. Please try again.');
    } finally {
      setIsIdentifying(false);
    }
  };

  const reset = () => {
    setSelectedImage(null);
    setResult(null);
    setError(null);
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
            {/* Image Preview */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
              <img
                src={selectedImage}
                alt="Uploaded plant"
                className="w-full h-full object-cover"
              />
              {isIdentifying && (
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                  <p className="text-sm font-medium">Analyzing plant...</p>
                  <p className="text-xs text-muted-foreground">Using AI to identify species</p>
                </div>
              )}
            </div>

            {/* Results */}
            <div className="space-y-4">
              <AnimatePresence mode="wait">
                {result ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-2 text-leaf">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-medium">Plant Identified!</span>
                    </div>

                    <Card className="border-primary/20">
                      <CardContent className="p-5 space-y-4">
                        <div>
                          <h3 className="font-display text-2xl font-semibold">{result.plantName}</h3>
                          <p className="text-muted-foreground italic">{result.scientificName}</p>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
                            {result.ayushSystem}
                          </div>
                          <div className="px-3 py-1.5 rounded-full bg-leaf/10 text-leaf text-sm font-medium">
                            {Math.round(result.confidence * 100)}% Confidence
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {result.description}
                        </p>

                        <div>
                          <h4 className="text-sm font-semibold mb-2">Medicinal Uses</h4>
                          <ul className="space-y-1">
                            {result.medicinalUses.map((use, index) => (
                              <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                                <Leaf className="w-3 h-3 text-leaf" />
                                {use}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>

                    <Button onClick={reset} variant="outline" className="w-full">
                      Identify Another Plant
                    </Button>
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
