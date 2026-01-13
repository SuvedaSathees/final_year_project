import { Layout } from '@/components/layout/Layout';
import { QuizPlayer } from '@/components/education/QuizPlayer';
import { mockQuizzes, ayushSystems } from '@/lib/mock-data';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Play, Award } from 'lucide-react';

const Education = () => {
  return (
    <Layout>
      <section className="py-12 gradient-nature">
        <div className="container mx-auto px-4 text-center">
          <div className="w-16 h-16 rounded-full gradient-forest mx-auto mb-6 flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Educational Zone</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Learn about AYUSH traditions, medicinal plants, and sustainable farming
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="ayush" className="space-y-8">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
              <TabsTrigger value="ayush">AYUSH Systems</TabsTrigger>
              <TabsTrigger value="quiz">Take a Quiz</TabsTrigger>
            </TabsList>

            <TabsContent value="ayush">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {ayushSystems.map((system, index) => (
                  <Card key={system.name} className="hover:shadow-elevated transition-shadow">
                    <CardContent className="p-6">
                      <div className="w-12 h-12 rounded-full gradient-forest mb-4 flex items-center justify-center text-primary-foreground font-display font-bold text-xl">
                        {system.name.charAt(0)}
                      </div>
                      <h3 className="font-display text-xl font-semibold mb-2">{system.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{system.description}</p>
                      <p className="text-xs text-muted-foreground"><strong>Origin:</strong> {system.origin}</p>
                      <p className="text-xs text-muted-foreground"><strong>Principles:</strong> {system.principles}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="quiz">
              <div className="max-w-2xl mx-auto space-y-6">
                {mockQuizzes.map(quiz => (
                  <div key={quiz.id}>
                    <h3 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
                      <Award className="w-5 h-5 text-gold" />
                      {quiz.title}
                    </h3>
                    <QuizPlayer quiz={quiz} />
                  </div>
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
