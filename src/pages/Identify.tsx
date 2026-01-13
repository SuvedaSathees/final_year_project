import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { PlantIdentifier } from '@/components/plants/PlantIdentifier';
import { Camera, Leaf, Sparkles, Upload } from 'lucide-react';

const Identify = () => {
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
            <div className="w-16 h-16 rounded-full gradient-forest mx-auto mb-6 flex items-center justify-center">
              <Camera className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              AI Plant Identifier
            </h1>
            <p className="text-muted-foreground text-lg">
              Upload a photo of any plant and our AI will identify it, providing detailed 
              information about its medicinal uses and AYUSH classification.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Identifier Tool */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <PlantIdentifier />
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: Upload,
                title: 'Upload Image',
                description: 'Take a photo or upload an image of the plant you want to identify',
              },
              {
                icon: Sparkles,
                title: 'AI Analysis',
                description: 'Our AI analyzes the image using advanced plant recognition technology',
              },
              {
                icon: Leaf,
                title: 'Get Results',
                description: 'Receive detailed information including medicinal uses and cultivation tips',
              },
            ].map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="text-center"
              >
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                    <step.icon className="w-7 h-7 text-primary" />
                  </div>
                  {index < 2 && (
                    <div className="hidden md:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dashed border-border" />
                  )}
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-display text-2xl font-bold mb-6">Tips for Best Results</h2>
          <ul className="space-y-4">
            {[
              'Ensure good lighting when taking photos',
              'Focus on the leaves and flowers for better identification',
              'Avoid blurry or low-resolution images',
              'Include multiple parts of the plant if possible',
              'Take photos in natural daylight for accurate colors',
            ].map((tip, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-3 p-4 rounded-lg bg-muted/50"
              >
                <div className="w-6 h-6 rounded-full bg-leaf/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-xs font-medium text-leaf">{index + 1}</span>
                </div>
                <span className="text-sm">{tip}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </Layout>
  );
};

export default Identify;
