import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { QuizPlayer } from '@/components/education/QuizPlayer';
import { comprehensiveQuizzes, syllabusTopics } from '@/lib/quiz-data-expanded';
import { ayushSystems } from '@/lib/mock-data';
import { SyllabusLevel } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Play, Award, ArrowLeft, Leaf, Brain, ChevronRight, Sparkles } from 'lucide-react';

const Education = () => {
  const navigate = useNavigate();
  const [selectedLevel, setSelectedLevel] = useState<SyllabusLevel>('Beginner');
  const [selectedQuiz, setSelectedQuiz] = useState<string | null>(null);

  const selectedQuizData = selectedQuiz ? comprehensiveQuizzes.find((q) => q.id === selectedQuiz) : null;

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-12 gradient-nature">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-16 h-16 rounded-full gradient-forest mx-auto mb-6 flex items-center justify-center shadow-soft"
          >
            <BookOpen className="w-8 h-8 text-primary-foreground" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold mb-4 text-foreground tracking-tight"
          >
            AYUSH <span className="text-gradient">Academy</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Embark on a journey through traditional wisdom. Master ancient healing practices and earn certificates.
          </motion.p>
        </div>
      </section>

      {/* Main Content Sections */}
      <section className="py-16 bg-slate-50 relative -mt-8 rounded-t-[3rem] z-20 shadow-[0_-8px_30px_-15px_rgba(0,0,0,0.1)]">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="learn" className="space-y-12">
            <div className="flex justify-center mb-16 relative z-30">
              <TabsList className="inline-flex h-14 items-center justify-center rounded-full bg-slate-100 p-1.5 text-slate-500 w-full max-w-md mx-auto shadow-sm border border-slate-200/60">
                <TabsTrigger 
                  value="learn" 
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-semibold transition-all data-[state=active]:bg-white data-[state=active]:text-green-700 data-[state=active]:shadow w-1/2 gap-2"
                >
                  <Brain className="w-4 h-4" />
                  Syllabus & Quiz
                </TabsTrigger>
                <TabsTrigger 
                  value="systems" 
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-semibold transition-all data-[state=active]:bg-white data-[state=active]:text-green-700 data-[state=active]:shadow w-1/2 gap-2"
                >
                  <Leaf className="w-4 h-4" />
                  AYUSH Systems
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="learn" className="focus-visible:outline-none focus-visible:ring-0">
              <div className="max-w-5xl mx-auto">
                <AnimatePresence mode="wait">
                  {!selectedQuiz ? (
                    <motion.div
                      key="syllabus"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="space-y-12"
                    >
                      {/* Level Selection */}
                      <div className="grid md:grid-cols-3 gap-6">
                        {(['Beginner', 'Intermediate', 'Advanced'] as SyllabusLevel[]).map((level, idx) => {
                          const isActive = selectedLevel === level;
                          const colors = {
                            Beginner: 'from-green-400 to-emerald-500 shadow-green-500/20 text-green-700 bg-green-50',
                            Intermediate: 'from-blue-400 to-indigo-500 shadow-blue-500/20 text-blue-700 bg-blue-50',
                            Advanced: 'from-purple-400 to-violet-500 shadow-purple-500/20 text-purple-700 bg-purple-50',
                          };
                          const colorTheme = colors[level];

                          return (
                            <motion.div
                              key={level}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: idx * 0.1 }}
                              className="h-full"
                            >
                              <Card
                                className={`relative cursor-pointer transition-all duration-300 h-full flex flex-col overflow-hidden border-2 ${
                                  isActive
                                    ? `border-transparent shadow-xl scale-[1.02] -translate-y-1`
                                    : 'border-slate-200 hover:border-slate-300 hover:-translate-y-1'
                                }`}
                                onClick={() => setSelectedLevel(level)}
                              >
                                {isActive && (
                                  <div className={`absolute inset-0 bg-gradient-to-br ${colorTheme.split(' ')[0]} ${colorTheme.split(' ')[1]} opacity-[0.03] z-0`} />
                                )}
                                <CardHeader className="text-center pb-2 relative z-10 flex flex-col items-center shrink-0">
                                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                                    isActive ? `bg-gradient-to-br ${colorTheme.split(' ')[0]} ${colorTheme.split(' ')[1]} text-white shadow-lg` : `${colorTheme.split(' ')[3]} text-slate-500`
                                  }`}>
                                    {level === 'Beginner' ? <Sparkles className="w-6 h-6" /> : level === 'Intermediate' ? <BookOpen className="w-6 h-6" /> : <Award className="w-6 h-6" />}
                                  </div>
                                  <CardTitle className="text-2xl font-display mb-2">{level}</CardTitle>
                                  <Badge variant="outline" className={`h-6 flex items-center justify-center min-w-[100px] ${isActive ? 'border-none bg-slate-100 text-slate-800' : ''}`}>
                                    {level === 'Beginner' ? 'Class 5-9' : level === 'Intermediate' ? 'Class 10-12' : 'Professional'}
                                  </Badge>
                                </CardHeader>
                                <CardContent className="text-center text-slate-500 pb-8 pt-4 relative z-10 flex-grow flex flex-col justify-start">
                                  <span className="leading-relaxed">
                                    {level === 'Beginner'
                                      ? 'Start your journey with basics of AYUSH and simple remedies.'
                                      : level === 'Intermediate'
                                      ? 'Deep dive into Ayurveda, Doshas, and cultivation practices.'
                                      : 'Master advanced concepts, treatments, and formulations.'}
                                  </span>
                                </CardContent>
                                {isActive && (
                                  <motion.div
                                    layoutId="active-bottom-border"
                                    className={`absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r ${colorTheme.split(' ')[0]} ${colorTheme.split(' ')[1]}`}
                                  />
                                )}
                              </Card>
                            </motion.div>
                          );
                        })}
                      </div>

                      {/* Topic Pathway */}
                      <div className="space-y-8 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-full blur-[80px] -z-10" />
                        
                        <div className="flex items-center gap-3">
                          <h2 className="text-3xl font-bold font-display text-slate-800">
                            {selectedLevel} Pathway
                          </h2>
                          <div className="h-px bg-slate-200 flex-1 ml-4" />
                        </div>

                        <div className="relative">
                          {/* Vertical Line for pathway */}
                          <div className="absolute left-8 top-4 bottom-4 w-0.5 bg-slate-100 hidden md:block" />

                          <div className="space-y-6">
                            {syllabusTopics
                              .filter((t) => t.level === selectedLevel)
                              .map((topic, idx) => {
                                const quizAvailable = comprehensiveQuizzes.some(q => q.topicId === topic.id);
                                return (
                                  <motion.div
                                    key={topic.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="relative flex items-stretch gap-6 group"
                                  >
                                    {/* Pathway Node (Desktop) */}
                                    <div className="hidden md:flex flex-col items-center pt-2">
                                      <div className="w-16 h-16 rounded-full bg-slate-50 border-4 border-white shadow-md flex items-center justify-center relative z-10 group-hover:scale-110 group-hover:bg-green-50 group-hover:text-green-600 transition-all duration-300">
                                        <span className="font-bold text-xl">{idx + 1}</span>
                                      </div>
                                    </div>

                                    <Card
                                      className={`flex-1 transition-all duration-300 border hover:shadow-xl hover:border-green-200 bg-white/60 backdrop-blur-sm ${quizAvailable ? 'cursor-pointer hover:-translate-y-1' : 'opacity-80'}`}
                                      onClick={() => {
                                        if (quizAvailable) {
                                          const quiz = comprehensiveQuizzes.find((q) => q.topicId === topic.id);
                                          if (quiz) setSelectedQuiz(quiz.id);
                                        }
                                      }}
                                    >
                                      <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6">
                                        <div className="flex-1">
                                          <div className="flex items-center gap-3 mb-2">
                                            <h3 className="font-semibold text-2xl text-slate-800 group-hover:text-green-700 transition-colors">
                                              {topic.name}
                                            </h3>
                                          </div>
                                          <p className="text-slate-500 mb-6 text-lg">{topic.description}</p>
                                          <div className="flex flex-wrap gap-2">
                                            {topic.syllabus.map((s, i) => (
                                              <Badge key={i} variant="secondary" className="bg-slate-100 text-slate-600 hover:bg-slate-200 font-medium px-3 py-1">
                                                {s}
                                              </Badge>
                                            ))}
                                          </div>
                                        </div>
                                        
                                        <div className="flex items-center justify-start md:justify-end md:border-l md:pl-6 border-slate-100">
                                          {quizAvailable ? (
                                            <Button className="rounded-full gap-2 shadow-md hover:shadow-lg bg-green-600 hover:bg-green-700 text-white w-full md:w-auto transition-transform group-hover:scale-105">
                                              Take Quiz <Play className="w-4 h-4 fill-current" />
                                            </Button>
                                          ) : (
                                            <Button variant="outline" disabled className="rounded-full w-full md:w-auto">
                                              Concepts Only
                                            </Button>
                                          )}
                                        </div>
                                      </div>
                                    </Card>
                                  </motion.div>
                                );
                              })}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="quiz"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      <Button
                        variant="ghost"
                        className="mb-6 hover:bg-slate-200 rounded-full pr-6"
                        onClick={() => setSelectedQuiz(null)}
                      >
                        <ArrowLeft className="w-5 h-5 mr-2" />
                        Back to Pathway
                      </Button>

                      {selectedQuizData && (
                        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl p-8 md:p-12 relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500" />
                          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-slate-100">
                            <div>
                              <div className="flex items-center gap-3 mb-4">
                                <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none px-3 py-1 text-sm rounded-full">
                                  {selectedQuizData.level}
                                </Badge>
                                <span className="text-slate-300">•</span>
                                <Badge variant="outline" className="text-slate-600 border-slate-200 px-3 py-1 rounded-full">
                                  {selectedQuizData.system}
                                </Badge>
                              </div>
                              <h3 className="font-display text-4xl font-bold tracking-tight text-slate-800">
                                {selectedQuizData.title}
                              </h3>
                            </div>
                            <div className="flex items-center gap-3 bg-gradient-to-r from-amber-100 to-yellow-100 px-6 py-3 rounded-2xl shadow-sm border border-amber-200/50">
                              <Award className="w-6 h-6 text-amber-600" />
                              <span className="font-bold text-amber-800 text-lg">
                                {selectedQuizData.questions.length * 10} Points
                              </span>
                            </div>
                          </div>
                          <QuizPlayer quiz={selectedQuizData} onComplete={() => {}} />
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </TabsContent>

            <TabsContent value="systems" className="focus-visible:outline-none focus-visible:ring-0">
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-7xl mx-auto px-2">
                {ayushSystems.map((system, index) => {
                  const accents = [
                    'text-amber-500 bg-amber-50 border-amber-100', // Ayurveda
                    'text-sky-500 bg-sky-50 border-sky-100',       // Yoga
                    'text-emerald-500 bg-emerald-50 border-emerald-100', // Unani
                    'text-violet-500 bg-violet-50 border-violet-100',    // Siddha
                    'text-pink-500 bg-pink-50 border-pink-100',          // Homeopathy
                  ];
                  const accent = accents[index % accents.length];

                  return (
                    <motion.div
                      key={system.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => navigate(`/ayush/${system.id}`)}
                      className="group"
                    >
                      <Card className="h-full bg-white rounded-[2rem] border border-slate-200 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 cursor-pointer flex flex-col relative">
                        <div className={`absolute top-0 left-0 right-0 h-1 z-20 ${accent.split(' ')[1]}`} />
                        
                        {/* Elegant Middle-Ground Image Header */}
                        <div className="relative h-32 w-full overflow-hidden">
                          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                          <img 
                            src={system.heroImage} 
                            alt={system.name} 
                            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent z-10" />
                        </div>

                        <CardContent className="px-5 pb-5 pt-1 flex flex-col h-full relative z-20">
                          <div className="flex flex-col items-center text-center gap-2 mb-4 -mt-8">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-xl border-2 bg-white/95 backdrop-blur shadow-md ${accent} transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3 relative z-30`}>
                              {system.name.charAt(0)}
                            </div>
                            <h3 className="font-display text-xl font-bold text-slate-800 tracking-tight group-hover:text-green-700 transition-colors">
                              {system.name}
                            </h3>
                          </div>
                          
                          <p className="text-slate-600 mb-4 text-[13px] leading-relaxed max-w-sm flex-grow text-center line-clamp-3">
                            {system.description}
                          </p>
                          
                          <div className="space-y-2 mb-4">
                            <div className="flex flex-col items-center gap-0.5">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Origin</span>
                              <span className="text-xs font-medium text-slate-700 flex items-center justify-center gap-2">
                                <span className={`w-1 h-1 rounded-full ${accent.split(' ')[0].replace('text-', 'bg-')}`} />
                                {system.origin}
                              </span>
                            </div>
                            <div className="flex flex-col items-center gap-0.5">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Core Principle</span>
                              <span className="text-xs text-slate-600 line-clamp-2 leading-relaxed text-center italic">
                                {system.principles}
                              </span>
                            </div>
                          </div>
                          
                          <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-xs font-semibold text-slate-800 group-hover:text-green-600 transition-colors">
                              Explore System
                            </span>
                            <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-green-50 group-hover:text-green-600 transition-colors">
                              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </Layout>
  );
};

export default Education;

