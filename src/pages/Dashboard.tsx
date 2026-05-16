import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/stores/useStore';
import { mockPlants } from '@/lib/mock-data';
import { User, Leaf, ShoppingBag, LogOut, ChevronRight, Bookmark, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const { user, isAuthenticated, logout, savedPlants, cart } = useStore();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="min-h-[70vh] flex items-center justify-center p-4 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-50 rounded-full blur-[120px] -z-10" />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md text-center bg-white/80 backdrop-blur-xl p-12 rounded-[3rem] shadow-xl border border-white"
          >
            <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-emerald-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
              <User className="w-10 h-10 text-emerald-600" />
            </div>
            <h1 className="font-display text-4xl font-bold mb-4 text-slate-800">Welcome Back</h1>
            <p className="text-slate-500 mb-8 text-lg">Please sign in to access your saved plants, cart, and personalized dashboard.</p>
            <Link to="/login">
              <Button className="w-full rounded-full py-6 text-lg bg-green-600 hover:bg-green-700 shadow-xl shadow-green-600/20 transition-all hover:scale-105 active:scale-95">
                Sign In to Continue
              </Button>
            </Link>
          </motion.div>
        </div>
      </Layout>
    );
  }

  const savedPlantDetails = mockPlants.filter(p => savedPlants.includes(p.id));

  return (
    <Layout>
      {/* Profile Header Block */}
      <section className="relative pt-32 pb-24 px-4 overflow-hidden gradient-nature">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/40 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto relative z-10 max-w-6xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-center md:items-start gap-8"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-green-300 to-emerald-400 rounded-[2.5rem] rotate-6 opacity-40 group-hover:rotate-12 transition-transform duration-500 blur-md" />
              <div className="relative w-32 h-32 bg-white/80 backdrop-blur-xl rounded-[2.5rem] flex items-center justify-center shadow-lg border border-white">
                <User className="w-14 h-14 text-emerald-600" />
              </div>
            </div>
            <div className="text-center md:text-left pt-2">
              <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 mb-4 hover:bg-emerald-200 px-3 py-1 text-xs rounded-full">
                Botanist Member
              </Badge>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-800 mb-2 tracking-tight">
                Welcome, {user?.name}
              </h1>
              <p className="text-slate-600 text-lg font-medium">{user?.email}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Dashboard Content */}
      <section className="py-16 bg-slate-50 relative -mt-8 rounded-t-[3rem] z-20 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.3)]">
        <div className="container mx-auto px-4 max-w-6xl space-y-12">
          
          {/* Quick Metrics */}
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card className="h-full bg-white rounded-[2rem] border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Bookmark className="w-24 h-24 text-green-600" />
                </div>
                <CardContent className="p-8 flex flex-col justify-between h-full relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center mb-6">
                    <Bookmark className="w-7 h-7 text-green-600" />
                  </div>
                  <div>
                    <p className="text-4xl font-display font-bold text-slate-800 mb-1">{savedPlants.length}</p>
                    <p className="text-slate-500 font-medium">Saved Plants</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card 
                className="h-full bg-white rounded-[2rem] border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative group cursor-pointer"
                onClick={() => navigate('/cart')}
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <ShoppingBag className="w-24 h-24 text-blue-600" />
                </div>
                <CardContent className="p-8 flex flex-col justify-between h-full relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 text-blue-600 transition-transform group-hover:scale-110">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-4xl font-display font-bold text-slate-800 mb-1">{cart.length}</p>
                      <p className="text-slate-500 font-medium">Items in Cart</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card className="h-full bg-white rounded-[2rem] border-0 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden flex flex-col justify-center group">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardContent className="p-8 relative z-10 flex flex-col items-center justify-center h-full text-center space-y-6">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-2 text-slate-400 group-hover:text-red-500 group-hover:bg-red-50 transition-colors">
                    <LogOut className="w-7 h-7" />
                  </div>
                  <p className="text-slate-600 font-medium">Finished your session?</p>
                  <Button 
                    variant="outline" 
                    onClick={logout} 
                    className="w-full rounded-full py-6 bg-white hover:bg-red-50 hover:text-red-600 hover:border-red-200 border-slate-200 text-slate-700 transition-all shadow-sm group-hover:shadow-md"
                  >
                    Secure Sign Out
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Saved Plants Section */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card className="rounded-[2.5rem] border-0 shadow-xl overflow-hidden bg-white">
              <CardHeader className="p-8 md:p-10 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-3xl font-display text-slate-800 flex items-center gap-3">
                    <Leaf className="w-7 h-7 text-green-500" /> My Garden
                  </CardTitle>
                  <CardDescription className="text-base mt-2">Your personal collection of medicinal plants</CardDescription>
                </div>
                {savedPlantDetails.length > 0 && (
                  <Button variant="ghost" className="rounded-full text-green-600 hover:text-green-700 hover:bg-green-50" onClick={() => navigate('/garden')}>
                    View Full Directory <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </CardHeader>
              <CardContent className="p-0">
                {savedPlantDetails.length > 0 ? (
                  <div className="divide-y divide-slate-100">
                    {savedPlantDetails.map((plant, idx) => (
                      <div 
                        key={plant.id} 
                        className="flex flex-col sm:flex-row items-center justify-between p-6 md:px-10 hover:bg-slate-50 transition-colors group cursor-pointer"
                        onClick={() => navigate(`/plant/${plant.id}`)}
                      >
                        <div className="flex items-center gap-6 w-full sm:w-auto mb-4 sm:mb-0">
                          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center shrink-0 border border-green-200/50 group-hover:scale-105 transition-transform">
                             <Leaf className="w-8 h-8 text-green-600" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-slate-800 group-hover:text-green-600 transition-colors mb-1">
                              {plant.name}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                              <span className="italic">{plant.scientificName}</span>
                              <span className="w-1 h-1 bg-slate-300 rounded-full" />
                              <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-0 text-xs">
                                {plant.ayushSystem}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="w-full sm:w-auto flex justify-end">
                          <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-green-500 group-hover:text-white transition-all group-hover:border-green-500">
                            <ChevronRight className="w-5 h-5" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-16 text-center">
                    <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Leaf className="w-10 h-10 text-slate-300" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">No plants saved yet</h3>
                    <p className="text-slate-500 mb-8 max-w-md mx-auto">Build your personal botanical collection by exploring the garden and saving plants of interest.</p>
                    <Button onClick={() => navigate('/garden')} className="rounded-full px-8 bg-green-600 hover:bg-green-700">
                      Explore the Garden
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Dashboard;
