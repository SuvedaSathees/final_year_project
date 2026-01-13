import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { CultivationAdvisory } from '@/components/advisory/CultivationAdvisory';
import { BookOpen, Leaf, Volume2, Download } from 'lucide-react';

const Advisory = () => {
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
              <BookOpen className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Smart Cultivation Advisory
            </h1>
            <p className="text-muted-foreground text-lg">
              Get personalized cultivation guidance for medicinal plants with voice support. 
              Perfect for farmers seeking sustainable and traditional farming practices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-8 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { icon: Leaf, label: 'Plant-specific advice' },
              { icon: Volume2, label: 'Voice guidance' },
              { icon: Download, label: 'PDF download' },
              { icon: BookOpen, label: 'Regional tips' },
            ].map((feature, index) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 p-4 rounded-lg bg-background shadow-soft"
              >
                <feature.icon className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">{feature.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Tool */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <CultivationAdvisory />
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
            Why Use Our Advisory System?
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Tailored Recommendations',
                description: 'Get cultivation advice specifically designed for medicinal plants, considering their unique requirements for soil, water, and climate.',
              },
              {
                title: 'Voice-Enabled Guidance',
                description: 'Listen to cultivation instructions hands-free while working in your garden. Perfect for farmers in the field.',
              },
              {
                title: 'Regional Customization',
                description: 'Enter your location to receive advice tailored to your local climate, soil conditions, and growing season.',
              },
              {
                title: 'AYUSH Integration',
                description: 'Learn how each plant fits into traditional AYUSH medicine systems and its therapeutic applications.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-xl bg-background shadow-soft"
              >
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Advisory;
