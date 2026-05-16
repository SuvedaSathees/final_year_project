import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight, Trophy, RotateCcw, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Quiz } from '@/lib/types';

interface QuizPlayerProps {
  quiz: Quiz;
  onComplete?: (score: number) => void;
}

export const QuizPlayer = ({ quiz, onComplete }: QuizPlayerProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [, setAnswers] = useState<boolean[]>([]);

  const question = quiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

  // Reset state when quiz prop changes
  useEffect(() => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setIsComplete(false);
    setAnswers([]);
  }, [quiz]);

  const handleAnswer = (answerIndex: number) => {
    if (showResult) return;
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);

    const isCorrect = answerIndex === question.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    setAnswers(prev => [...prev, isCorrect]);
  };

  const nextQuestion = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsComplete(true);
      onComplete?.(score + (selectedAnswer === question.correctAnswer ? 1 : 0));
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setIsComplete(false);
    setAnswers([]);
  };

  if (isComplete) {
    const finalScore = score;
    const percentage = Math.round((finalScore / quiz.questions.length) * 100);
    const isSuccess = percentage >= 70;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <Card className="text-center border-0 shadow-none bg-transparent">
          <CardContent className="py-10 space-y-8 relative">
            {isSuccess && (
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-400/20 via-transparent to-transparent z-[-1] blur-2xl" />
            )}
            
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: [0, -10, 10, 0] }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className={`w-32 h-32 rounded-full mx-auto flex items-center justify-center shadow-2xl ${
                isSuccess ? 'bg-gradient-to-br from-green-400 to-emerald-600 shadow-green-500/40 text-white' : percentage >= 50 ? 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-orange-500/40 text-white' : 'bg-gradient-to-br from-red-400 to-rose-600 shadow-red-500/40 text-white'
              }`}
            >
              <Trophy className="w-16 h-16" />
            </motion.div>

            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="font-display text-4xl md:text-5xl font-bold mb-3 text-slate-800"
              >
                Quiz Complete!
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-slate-500 text-lg"
              >
                You scored <span className="font-bold text-slate-800">{finalScore}</span> out of {quiz.questions.length}
              </motion.p>
            </div>

            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.6, type: "spring" }}
              className={`text-7xl font-display font-black tracking-tighter ${
                isSuccess ? 'text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600' : 'text-slate-800'
              }`}
            >
              {percentage}%
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-slate-500 text-lg max-w-md mx-auto"
            >
              {isSuccess 
                ? "Outstanding performance! You're a true scholar of traditional wisdom. 🌿" 
                : percentage >= 50 
                  ? "Good effort! Review the concepts and try again to master them. 📚" 
                  : "Every master begins as a student. Keep practicing! 💪"}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <Button onClick={resetQuiz} size="lg" className="rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 bg-slate-900 text-white hover:bg-slate-800 px-8">
                <RotateCcw className="w-5 h-5 mr-3" />
                Retake Quiz
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  // Stagger animation for options
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <Card className="border-0 shadow-none bg-transparent">
      <CardHeader className="p-0 mb-8">
        <div className="flex items-center justify-between mb-4">
          <Badge variant="outline" className="text-sm text-slate-500 border-slate-200 px-3 py-1 font-medium rounded-full bg-slate-50">
            Question {currentQuestion + 1} of {quiz.questions.length}
          </Badge>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span className="text-sm font-bold text-emerald-600">
              Score: {score}
            </span>
          </div>
        </div>
        <div className="relative h-3 w-full bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-400 to-emerald-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </CardHeader>

      <CardContent className="p-0 space-y-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <CardTitle className="text-2xl md:text-3xl leading-relaxed text-slate-800 font-medium mb-8">
              {question.question}
            </CardTitle>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="space-y-4"
            >
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === question.correctAnswer;
                const showCorrect = showResult && isCorrect;
                const showWrong = showResult && isSelected && !isCorrect;

                return (
                  <motion.button
                    key={index}
                    variants={itemVariants}
                    onClick={() => handleAnswer(index)}
                    disabled={showResult}
                    whileHover={!showResult ? { scale: 1.02, backgroundColor: "rgb(248 250 252)" } : {}}
                    whileTap={!showResult ? { scale: 0.98 } : {}}
                    className={`w-full p-5 rounded-2xl text-left transition-all border-2 flex items-center justify-between group ${
                      showCorrect
                        ? 'border-green-500 bg-green-50 shadow-sm shadow-green-100'
                        : showWrong
                          ? 'border-red-400 bg-red-50 shadow-sm shadow-red-100'
                          : isSelected
                            ? 'border-slate-800 bg-slate-50'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span className={`text-lg font-medium transition-colors ${
                      showCorrect ? 'text-green-700' : showWrong ? 'text-red-600' : 'text-slate-600 group-hover:text-slate-800'
                    }`}>
                      {option}
                    </span>
                    
                    <AnimatePresence>
                      {showCorrect && (
                        <motion.div
                          initial={{ scale: 0, rotate: -45 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0 }}
                          transition={{ type: "spring", stiffness: 300, damping: 15 }}
                        >
                          <CheckCircle2 className="w-6 h-6 text-green-500 fill-green-100" />
                        </motion.div>
                      )}
                      {showWrong && (
                        <motion.div
                          initial={{ scale: 0, rotate: 45 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0 }}
                          transition={{ type: "spring", stiffness: 300, damping: 15 }}
                        >
                          <XCircle className="w-6 h-6 text-red-500 fill-red-100" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex justify-end pt-4"
            >
              <Button 
                onClick={nextQuestion} 
                size="lg" 
                className="rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all bg-green-600 hover:bg-green-700 text-white px-8"
              >
                {currentQuestion < quiz.questions.length - 1 ? (
                  <>
                    Next Question
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                ) : (
                  <>
                    View Results
                    <Trophy className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
};
