import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { QuizPlayer } from '@/components/education/QuizPlayer';
import { comprehensiveQuizzes } from '@/lib/quiz-data';
import { ayushSystems } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Play, Award, ArrowLeft, Leaf, Brain } from 'lucide-react';

const Education = () => {
  const [selectedQuiz, setSelectedQuiz] = useState<string | null>(null);

  const quizTopics = [
    { id: 'tulsi', name: 'Tulasi (Holy Basil)', icon: '🌿', color: 'bg-green-100 text-green-700' },
    { id: 'turmeric', name: 'Turmeric', icon: '🟡', color: 'bg-yellow-100 text-yellow-700' },
    { id: 'neem', name: 'Neem', icon: '🌳', color: 'bg-emerald-100 text-emerald-700' },
    { id: 'aloe', name: 'Aloe Vera', icon: '🌵', color: 'bg-lime-100 text-lime-700' },
    { id: 'ashwagandha', name: 'Ashwagandha', icon: '💪', color: 'bg-orange-100 text-orange-700' },
    { id: 'brahmi', name: 'Brahmi', icon: '🧠', color: 'bg-purple-100 text-purple-700' },
    { id: 'ayurveda-basics', name: 'Ayurveda Basics', icon: '📚', color: 'bg-blue-100 text-blue-700' },
  ];

  const selectedQuizData = selectedQuiz ? comprehensiveQuizzes.find(q => q.id === selectedQuiz) : null;

  return (
    <Layout>
      <section className="py-12 gradient-nature">
        <div className="container mx-auto px-4 text-center">
          <div className="w-16 h-16 rounded-full gradient-forest mx-auto mb-6 flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Educational Zone</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Learn about AYUSH traditions, medicinal plants, and test your knowledge
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="quiz" className="space-y-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
              <TabsTrigger value="quiz" className="flex items-center gap-2">
                <Brain className="w-4 h-4" />
                Take a Quiz
              </TabsTrigger>
              <TabsTrigger value="ayush" className="flex items-center gap-2">
                <Leaf className="w-4 h-4" />
                AYUSH Systems
              </TabsTrigger>
            </TabsList>

            <TabsContent value="quiz">
              <div className="max-w-3xl mx-auto">
                {!selectedQuiz ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                    <div className="text-center mb-8">
                      <h2 className="font-display text-2xl font-bold mb-2">Choose a Topic</h2>
                      <p className="text-muted-foreground">Each quiz has 10 questions. Test your knowledge!</p>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-4">
                      {quizTopics.map((topic, idx) => (
                        <motion.div
                          key={topic.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                        >
                          <Card 
                            className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 group"
                            onClick={() => setSelectedQuiz(topic.id)}
                          >
                            <CardContent className="p-6">
                              <div className="flex items-center gap-4">
                                <div className={`w-14 h-14 rounded-xl ${topic.color} flex items-center justify-center text-2xl`}>
                                  {topic.icon}
                                </div>
                                <div className="flex-1">
                                  <h3 className="font-semibold group-hover:text-primary transition-colors">{topic.name}</h3>
                                  <p className="text-sm text-muted-foreground">10 Questions</p>
                                </div>
                                <Play className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <Button variant="ghost" className="mb-6" onClick={() => setSelectedQuiz(null)}>
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Back to Topics
                    </Button>
                    
                    {selectedQuizData && (
                      <div>
                        <div className="flex items-center gap-3 mb-6">
                          <Award className="w-6 h-6 text-primary" />
                          <h3 className="font-display text-xl font-semibold">{selectedQuizData.title}</h3>
                          <Badge variant="secondary">{selectedQuizData.questions.length} Questions</Badge>
                        </div>
                        <QuizPlayer 
                          quiz={selectedQuizData} 
                          onComplete={() => {}}
                        />
                      </div>
                    )}
                  </motion.div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="ayush">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ayushSystems.map((system, index) => (
                  <motion.div
                    key={system.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="h-full hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="w-12 h-12 rounded-full gradient-forest mb-4 flex items-center justify-center text-primary-foreground font-display font-bold text-xl">
                          {system.name.charAt(0)}
                        </div>
                        <h3 className="font-display text-xl font-semibold mb-2">{system.name}</h3>
                        <p className="text-sm text-muted-foreground mb-4">{system.description}</p>
                        <div className="space-y-2 text-xs">
                          <p><strong>Origin:</strong> {system.origin}</p>
                          <p><strong>Principles:</strong> {system.principles}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </Layout>
  );
};

export default Education;
