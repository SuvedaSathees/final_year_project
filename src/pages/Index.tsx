import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Leaf, Camera, BookOpen, ShoppingBag, ArrowRight, Sparkles, Users, Globe, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Layout } from '@/components/layout/Layout';
import { Garden3D } from '@/components/3d/Garden3D';
import { PlantCard } from '@/components/plants/PlantCard';
import { mockPlants, ayushSystems } from '@/lib/mock-data';
import heroImage from '@/assets/hero-garden.jpg';

const features = [
  {
    icon: Leaf,
    title: '3D Virtual Garden',
    description: 'Explore medicinal plants in an interactive 3D environment with detailed information.',
    link: '/garden',
    color: 'text-leaf',
    bg: 'bg-leaf/10',
  },
  {
    icon: Camera,
    title: 'AI Plant Identifier',
    description: 'Upload a photo and let AI identify medicinal plants with AYUSH information.',
    link: '/identify',
    color: 'text-secondary',
    bg: 'bg-secondary/10',
  },
  {
    icon: BookOpen,
    title: 'Cultivation Advisory',
    description: 'Get personalized cultivation guides with voice support for sustainable farming.',
    link: '/advisory',
    color: 'text-gold',
    bg: 'bg-gold/10',
  },
  {
    icon: ShoppingBag,
    title: 'AYUSH Shop',
    description: 'Purchase authentic herbs, seeds, and organic products for your garden.',
    link: '/shop',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
];

const stats = [
  { value: '500+', label: 'Medicinal Plants', icon: Leaf },
  { value: '10K+', label: 'Farmers Helped', icon: Users },
  { value: '28', label: 'States Covered', icon: Globe },
  { value: '5', label: 'AYUSH Systems', icon: Award },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Herbal Garden" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 gradient-hero" />
        </div>

        {/* Content */}
        <div className="container relative z-10 mx-auto px-4 py-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm text-primary-foreground text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                AI-Powered Sustainable Farming
              </span>
              
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
                Virtual Herbal Garden & Smart Cultivation Advisory
              </h1>
              
              <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed max-w-2xl">
                Discover the wisdom of AYUSH traditions through AI technology. 
                Explore medicinal plants in 3D, identify species with your camera, 
                and receive personalized cultivation guidance for sustainable farming.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/garden">
                  <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                    <Leaf className="w-5 h-5 mr-2" />
                    Explore Garden
                  </Button>
                </Link>
                <Link to="/identify">
                  <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                    <Camera className="w-5 h-5 mr-2" />
                    Identify Plant
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 rounded-full bg-primary-foreground/50" />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex items-center justify-center mb-2">
                  <stat.icon className="w-6 h-6 text-primary mr-2" />
                  <span className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</span>
                </div>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                Empowering Farmers with Technology
              </h2>
              <p className="text-muted-foreground">
                Our platform combines ancient AYUSH wisdom with modern AI to support 
                sustainable agriculture and promote herbal medicine knowledge.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={feature.link}>
                  <Card className="h-full hover:shadow-elevated transition-all duration-300 group cursor-pointer">
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <feature.icon className={`w-6 h-6 ${feature.color}`} />
                      </div>
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {feature.description}
                      </p>
                      <span className="inline-flex items-center text-sm font-medium text-primary">
                        Learn more
                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Garden Preview */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                Explore Our Interactive 3D Garden
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Immerse yourself in a virtual herbal garden featuring medicinal plants 
                from all five AYUSH systems. Rotate, zoom, and click on plants to learn 
                about their therapeutic properties and cultivation methods.
              </p>
              <ul className="space-y-3 mb-8">
                {['Detailed 3D plant models', 'Scientific and common names', 'Medicinal properties', 'AYUSH classification'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-leaf/20 flex items-center justify-center">
                      <Leaf className="w-3 h-3 text-leaf" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/garden">
                <Button>
                  Enter Virtual Garden
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-elevated"
            >
              <Garden3D />
            </motion.div>
          </div>
        </div>
      </section>

      {/* AYUSH Systems */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                The AYUSH Tradition
              </h2>
              <p className="text-muted-foreground">
                Discover the five traditional medicine systems that form the foundation 
                of holistic healing in India.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {ayushSystems.map((system, index) => (
              <motion.div
                key={system.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-soft transition-shadow text-center p-5">
                  <div className="w-12 h-12 rounded-full gradient-forest mx-auto mb-4 flex items-center justify-center text-primary-foreground font-display font-bold text-xl">
                    {system.name.charAt(0)}
                  </div>
                  <h3 className="font-semibold mb-2">{system.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-3">
                    {system.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Plants */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl font-bold mb-2">Featured Plants</h2>
              <p className="text-muted-foreground">Explore our curated collection of medicinal herbs</p>
            </div>
            <Link to="/garden">
              <Button variant="outline">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockPlants.slice(0, 3).map((plant, index) => (
              <PlantCard key={plant.id} plant={plant} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl gradient-forest p-8 md:p-12 lg:p-16"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-foreground/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/10 rounded-full blur-2xl" />
            
            <div className="relative z-10 max-w-2xl">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Start Your Sustainable Farming Journey Today
              </h2>
              <p className="text-primary-foreground/80 mb-8 leading-relaxed">
                Join thousands of farmers who are embracing traditional wisdom with modern technology. 
                Get personalized cultivation advice, access to quality seeds, and expert guidance.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/login">
                  <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                    Create Free Account
                  </Button>
                </Link>
                <Link to="/education">
                  <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
