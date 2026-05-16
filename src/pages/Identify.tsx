import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { PlantIdentifier } from '@/components/plants/PlantIdentifier';
import { Camera, Leaf, Sparkles, Upload, CheckCircle2, Brain } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const Identify = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-24 pb-16 px-4 overflow-hidden gradient-nature">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay" />
        <div className="absolute top-0 right-[-10%] w-[300px] h-[300px] bg-white/40 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-[20%] left-[-10%] w-[200px] h-[200px] bg-emerald-200/40 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto relative z-10 text-center max-w-3xl border border-transparent">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center"
          >
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4 text-foreground tracking-tight">
              AI Plant <span className="text-gradient">Identifier</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Upload a photo of any plant and our advanced AI will instantly identify it, unlocking detailed 
              information about its medicinal uses, cultivation, and AYUSH properties.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="bg-slate-50 relative -mt-8 rounded-t-[3rem] z-20 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.2)] border-t border-white pb-24">
        {/* Identifier Tool */}
        <section className="pt-16 pb-12">
          <div className="container mx-auto px-4 max-w-4xl relative z-30">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <PlantIdentifier />
            </motion.div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-4">
                <Sparkles className="w-4 h-4" />
                Simple Process
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-slate-800">
                How It Works
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 relative">
              <div className="hidden md:block absolute top-[4.5rem] left-[15%] right-[15%] h-1 border-t-2 border-dashed border-emerald-200 z-0" />
              {[
                {
                  icon: Upload,
                  title: 'Upload Image',
                  description: 'Snap a clear photo or upload an image of the plant you want to explore.',
                  color: 'text-blue-500',
                  bg: 'bg-blue-50',
                  border: 'border-blue-100'
                },
                {
                  icon: Brain,
                  title: 'AI Analysis',
                  description: 'Our neural network securely processes the image in seconds to find a match.',
                  color: 'text-purple-500',
                  bg: 'bg-purple-50',
                  border: 'border-purple-100'
                },
                {
                  icon: Leaf,
                  title: 'Get Results',
                  description: 'Discover the plants identity, medicinal benefits, and deep botanical facts.',
                  color: 'text-emerald-500',
                  bg: 'bg-emerald-50',
                  border: 'border-emerald-100'
                },
              ].map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="relative z-10"
                >
                  <Card className="h-full bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden hover:-translate-y-2 transition-transform duration-300">
                    <CardContent className="p-10 text-center flex flex-col items-center">
                      <div className={`w-20 h-20 rounded-[2rem] ${step.bg} border ${step.border} mx-auto mb-6 flex items-center justify-center rotate-3 transition-transform hover:rotate-6`}>
                        <step.icon className={`w-10 h-10 ${step.color}`} />
                      </div>
                      <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm absolute top-6 right-6 shadow-md border-2 border-white">
                        {index + 1}
                      </div>
                      <h3 className="font-display font-bold text-2xl mb-4 text-slate-800">{step.title}</h3>
                      <p className="text-slate-500 leading-relaxed">{step.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Tips */}
        <section className="py-16">
          <div className="container mx-auto px-4 max-w-5xl">
            <Card className="bg-white rounded-[3rem] border border-slate-100 shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50 rounded-full blur-[100px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-[100px] pointer-events-none" />
              
              <CardContent className="p-10 md:p-16 relative z-10 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-emerald-100">
                   <Camera className="w-10 h-10 text-emerald-600" />
                </div>
                <h2 className="font-display text-4xl font-bold mb-4 text-slate-800">Capture the Perfect Shot</h2>
                <p className="text-slate-500 max-w-2xl mx-auto mb-12 text-lg">
                  Follow these pro tips to ensure our AI gives you the most accurate botanical identification possible.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6 w-full text-left">
                  {[
                    'Ensure bright, natural daylight when taking photos',
                    'Focus closely on unique features like leaves, flowers, or fruits',
                    'Tap to focus on your phone to avoid blurry or low-res images',
                    'Keep other competing plants out of the frame if possible',
                  ].map((tip, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-4 bg-white hover:bg-slate-50 transition-colors p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md"
                    >
                      <div className="w-10 h-10 rounded-full bg-emerald-50 shadow-sm border border-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      </div>
                      <span className="text-slate-700 font-medium text-[1.05rem] leading-snug">{tip}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Identify;
