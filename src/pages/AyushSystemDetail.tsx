import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Leaf, Brain, Activity, History, Stethoscope, GraduationCap, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ayushSystems, mockPlants } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const AyushSystemDetail = () => {
    const { systemId } = useParams();
    const navigate = useNavigate();

    const system = ayushSystems.find(s => s.id === systemId);

    if (!system) {
        return (
            <Layout>
                <div className="container mx-auto px-4 py-20 text-center">
                    <h1 className="text-3xl font-bold mb-4">System Not Found</h1>
                    <Button onClick={() => navigate('/education')}>Back to Education</Button>
                </div>
            </Layout>
        );
    }

    const relatedPlants = mockPlants.filter(p => p.ayushSystem === system.name);

    return (
        <Layout>
            {/* Hero Section */}
            <div className="relative pt-32 pb-24 md:pt-40 md:pb-32 w-full overflow-hidden bg-slate-950">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-40 scale-105"
                    style={{ backgroundImage: `url(${system.heroImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-green-900/40 to-emerald-900/40 mix-blend-overlay" />
                
                <div className="container relative z-10 mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl"
                    >
                        {/* Breadcrumb Navigation */}
                        <nav className="flex items-center gap-2 text-sm text-green-300/80 mb-8 font-medium">
                            <button className="hover:text-white transition-colors" onClick={() => navigate('/')}>Home</button>
                            <ChevronRight className="w-4 h-4" />
                            <button className="hover:text-white transition-colors" onClick={() => navigate('/education')}>AYUSH Systems</button>
                            <ChevronRight className="w-4 h-4" />
                            <span className="text-white">{system.name}</span>
                        </nav>

                        <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-6 hover:bg-green-500/30 px-4 py-1.5 text-sm rounded-full backdrop-blur-sm">
                            Traditional Healing
                        </Badge>
                        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-white tracking-tight leading-tight">
                            {system.name}
                        </h1>
                        <p className="text-xl md:text-2xl font-light text-slate-300 max-w-2xl leading-relaxed">
                            {system.tagline}
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="bg-slate-50 relative -mt-8 rounded-t-[3rem] z-20 pt-16 pb-24 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.3)] border-t border-white/20">
                <div className="container mx-auto px-4 space-y-24">
                    {/* Overview & History */}
                    <section className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6 max-w-xl"
                        >
                            <div className="inline-flex items-center justify-center p-3 bg-green-100 rounded-2xl mb-2 text-green-600 shadow-inner">
                                <Brain className="w-8 h-8" />
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold font-display text-slate-800">Overview</h2>
                            <p className="text-lg md:text-xl text-slate-600 leading-relaxed">
                                {system.description}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-green-200 to-emerald-200 rounded-[2.5rem] rotate-3 scale-105 opacity-50 group-hover:rotate-6 transition-transform duration-500 blur-sm" />
                            <div className="relative bg-white rounded-[2.5rem] p-10 md:p-12 space-y-8 shadow-xl border border-white/50 backdrop-blur-xl">
                                <div className="flex items-center gap-4 text-emerald-600 border-b border-slate-100 pb-6 mb-6">
                                    <div className="p-3 bg-emerald-50 rounded-xl">
                                        <History className="w-7 h-7" />
                                    </div>
                                    <h2 className="text-3xl font-bold font-display text-slate-800">Origin & History</h2>
                                </div>
                                
                                <div className="space-y-6">
                                    <div>
                                        <h4 className="font-bold text-xs uppercase tracking-widest text-emerald-500 mb-2">Origin</h4>
                                        <p className="text-lg font-medium text-slate-800">{system.origin}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-xs uppercase tracking-widest text-emerald-500 mb-2">Historical Context</h4>
                                        <p className="text-base text-slate-600 leading-relaxed">{system.history}</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </section>

                    {/* Core Principles */}
                    <section>
                        <div className="text-center mb-16 max-w-3xl mx-auto">
                            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6 text-slate-800">Core Principles</h2>
                            <p className="text-lg md:text-xl text-slate-500 leading-relaxed">{system.principles}</p>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-8">
                            {system.corePrinciples.map((principle, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <Card className="h-full border-0 bg-white shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 rounded-[2rem] overflow-hidden group">
                                        <div className="h-2 bg-gradient-to-r from-green-400 to-emerald-500 w-0 group-hover:w-full transition-all duration-500" />
                                        <CardHeader className="pt-8 px-8 pb-4">
                                            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-4 text-xl font-bold font-display">
                                                {idx + 1}
                                            </div>
                                            <CardTitle className="text-2xl text-slate-800">{principle.title}</CardTitle>
                                        </CardHeader>
                                        <CardContent className="px-8 pb-8">
                                            <p className="text-slate-500 leading-relaxed">{principle.description}</p>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </section>

                    <Separator className="bg-slate-200" />

                    {/* Treatments & Modern Applications */}
                    <section className="grid lg:grid-cols-2 gap-10">
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-[2.5rem] p-10 md:p-12 shadow-md border border-slate-100"
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl">
                                    <Stethoscope className="w-7 h-7" />
                                </div>
                                <h2 className="text-3xl font-bold font-display text-slate-800">Treatments & Practices</h2>
                            </div>
                            <ul className="space-y-4">
                                {system.treatments.map((treatment, idx) => (
                                    <li key={idx} className="flex items-start gap-4 group">
                                        <CheckCircle2 className="w-6 h-6 text-blue-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                                        <span className="text-slate-600 text-lg group-hover:text-slate-900 transition-colors">{treatment}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-[2.5rem] p-10 md:p-12 shadow-md border border-slate-100"
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className="p-4 bg-teal-50 text-teal-600 rounded-2xl">
                                    <Activity className="w-7 h-7" />
                                </div>
                                <h2 className="text-3xl font-bold font-display text-slate-800">Modern Applications</h2>
                            </div>
                            <ul className="space-y-4">
                                {system.modernApplications.map((app, idx) => (
                                    <li key={idx} className="flex items-start gap-4 group">
                                        <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center shrink-0 mt-1 group-hover:scale-110 transition-transform">
                                            <div className="w-2 h-2 rounded-full bg-teal-500" />
                                        </div>
                                        <span className="text-slate-600 text-lg group-hover:text-slate-900 transition-colors">{app}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </section>

                    {/* Medicinal Plants Section */}
                    {relatedPlants.length > 0 && (
                        <section>
                            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                                <div>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
                                        <Leaf className="w-4 h-4" />
                                        Materia Medica
                                    </div>
                                    <h2 className="text-4xl font-bold font-display text-slate-800">Key Medicinal Plants</h2>
                                </div>
                                <Button variant="outline" className="rounded-full gap-2" onClick={() => navigate('/garden')}>
                                    Explore Garden <ChevronRight className="w-4 h-4" />
                                </Button>
                            </div>
                            
                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {relatedPlants.map((plant, idx) => (
                                    <motion.div
                                        key={plant.id}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.1 }}
                                    >
                                        <Card
                                            className="cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden h-full group bg-white border-0 rounded-3xl"
                                            onClick={() => navigate(`/plant/${plant.id}`)}
                                        >
                                            <div className="aspect-[4/3] relative overflow-hidden bg-slate-100">
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                <div className="absolute inset-0 flex items-center justify-center text-slate-300 group-hover:scale-110 transition-transform duration-500">
                                                    <Leaf className="w-16 h-16" />
                                                </div>
                                            </div>
                                            <CardHeader className="p-6">
                                                <CardTitle className="text-xl group-hover:text-green-600 transition-colors mb-1 text-slate-800">
                                                    {plant.name}
                                                </CardTitle>
                                                <CardDescription className="italic text-slate-500 font-medium">
                                                    {plant.scientificName}
                                                </CardDescription>
                                            </CardHeader>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Learning Actions */}
                    <section className="relative overflow-hidden gradient-forest rounded-[3rem] p-10 md:p-16 text-center">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px]" />
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-300/10 rounded-full blur-[100px]" />
                        
                        <div className="relative z-10 max-w-2xl mx-auto">
                            <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center mx-auto mb-8 text-white shadow-2xl shadow-black/10 rotate-3 transition-transform hover:rotate-6">
                                <GraduationCap className="w-10 h-10 -rotate-3" />
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6 text-white tracking-tight">Master {system.name}</h2>
                            <p className="text-lg md:text-xl text-green-50 mb-10 leading-relaxed">
                                Deepen your understanding through our structured syllabus and certify your knowledge with our quiz system.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Button size="lg" className="gap-3 rounded-full bg-white text-green-800 hover:bg-green-50 px-8 py-6 text-lg tracking-wide shadow-xl shadow-black/10" onClick={() => navigate('/education')}>
                                    <BookOpen className="w-5 h-5" />
                                    View Syllabus
                                </Button>
                                <Button size="lg" variant="outline" className="gap-3 rounded-full hover:bg-white/20 bg-white/10 backdrop-blur-sm border-white/30 text-white px-8 py-6 text-lg tracking-wide" onClick={() => navigate('/education')}>
                                    <Activity className="w-5 h-5" />
                                    Take Quiz
                                </Button>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </Layout>
    );
};

export default AyushSystemDetail;
