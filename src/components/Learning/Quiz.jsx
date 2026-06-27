import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle, XCircle, Trophy, Zap } from 'lucide-react';
import { useApp, authHeaders } from '../../contexts/AppContext';
import confetti from 'canvas-confetti';

export default function Quiz() {
  const { state, dispatch, refreshDashboard } = useApp();
  const { selectedModule, quiz, language } = state;
  
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentLesson = selectedModule?.lessons.find(lesson => lesson.type === 'quiz');
  const questions = currentLesson?.questions || [];
  const currentQuestion = questions[quiz.currentQuestion];

  useEffect(() => {
    dispatch({ type: 'START_QUIZ' });
  }, []);

  const text = {
    en: {
      backToLesson: 'Back to Lesson',
      question: 'Question',
      of: 'of',
      correct: 'Correct!',
      incorrect: 'Incorrect',
      explanation: 'Explanation',
      nextQuestion: 'Next Question',
      finishQuiz: 'Finish Quiz',
      quizComplete: 'Quiz Complete!',
      yourScore: 'Your Score',
      points: 'points',
      congratulations: 'Congratulations!',
      backToDashboard: 'Back to Dashboard',
      tryAgain: 'Try Again'
    },
    hi: {
      backToLesson: 'पाठ पर वापस जाएं',
      question: 'प्रश्न',
      of: 'का',
      correct: 'सही!',
      incorrect: 'गलत',
      explanation: 'स्पष्टीकरण',
      nextQuestion: 'अगला प्रश्न',
      finishQuiz: 'क्विज़ समाप्त करें',
      quizComplete: 'क्विज़ पूर्ण!',
      yourScore: 'आपका स्कोर',
      points: 'अंक',
      congratulations: 'बधाई हो!',
      backToDashboard: 'डैशबोर्ड पर वापस जाएं',
      tryAgain: 'फिर कोशिश करें'
    }
  };

  const handleAnswerSelect = (answerIndex) => {
    if (showFeedback) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;

    const correct = selectedAnswer === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(true);

    dispatch({ 
      type: 'ANSWER_QUESTION', 
      payload: { questionId: currentQuestion.id, answer: selectedAnswer, correct }
    });

    if (correct) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });
    }
  };

  const handleNextQuestion = async () => {
    if (quiz.currentQuestion < questions.length - 1) {
      dispatch({ type: 'NEXT_QUESTION' });
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      const totalScore = quiz.answers.reduce((sum, answer) => {
        return sum + (answer.correct ? currentQuestion.points : 0);
      }, 0);

      dispatch({ type: 'COMPLETE_QUIZ', payload: totalScore });

      const targetModuleId = selectedModule?._id || selectedModule?.id;
      const targetLessonId = currentLesson?._id || currentLesson?.id;

      if (targetModuleId && targetLessonId) {
        try {
          const response = await fetch(`/api/learning/modules/${targetModuleId}/quiz/submit`, {
            method: 'POST',
            headers: authHeaders(),
            body: JSON.stringify({
              lessonId: targetLessonId,
              pointsEarned: Number(totalScore || currentLesson?.points || 10),
              score: Number(totalScore || currentLesson?.points || 10),
            }),
          });

          const data = await response.json();
          if (response.ok && data.data?.updatedPoints !== undefined && state.user) {
            const syncedUser = { ...state.user, points: data.data.updatedPoints };
            dispatch({ type: 'SET_USER', payload: syncedUser });
            localStorage.setItem('user', JSON.stringify(syncedUser));
          }
          await refreshDashboard();
        } catch (err) {
          console.error('Failed to persist quiz score:', err);
        }
      }

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const handleBack = () => {
    dispatch({ type: 'SET_VIEW', payload: 'module-content' });
  };

  const handleFinish = () => {
    dispatch({ type: 'SET_VIEW', payload: 'dashboard' });
    dispatch({ type: 'SET_SELECTED_MODULE', payload: null });
  };

  if (quiz.isComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 flex items-center justify-center p-4">
        <motion.div
          className="bg-white rounded-xl shadow-lg p-8 text-center max-w-md w-full"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="text-6xl mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
          >
            🎉
          </motion.div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {text[language].quizComplete}
          </h2>
          
          <p className="text-gray-600 mb-6">{text[language].congratulations}</p>
          
          <motion.div
            className="bg-gradient-to-r from-emerald-100 to-blue-100 p-6 rounded-lg mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Trophy className="h-6 w-6 text-yellow-600" />
              <span className="text-lg font-semibold text-gray-900">
                {text[language].yourScore}
              </span>
            </div>
            <div className="text-3xl font-bold text-emerald-600">
              {quiz.score} {text[language].points}
            </div>
          </motion.div>

          <motion.button
            onClick={handleFinish}
            className="w-full bg-gradient-to-r from-emerald-500 to-blue-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {text[language].backToDashboard}
          </motion.button>
        </motion.div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading quiz...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.button
            onClick={handleBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-emerald-600 transition-colors mb-4"
            whileHover={{ x: -5 }}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{text[language].backToLesson}</span>
          </motion.button>

          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-gray-900">
              {text[language].question} {quiz.currentQuestion + 1} {text[language].of} {questions.length}
            </h1>
            <div className="flex items-center space-x-2 text-emerald-600">
              <Zap className="h-5 w-5" />
              <span className="font-semibold">{currentQuestion.points} {text[language].points}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-emerald-500 to-blue-600 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{
                width: `${((quiz.currentQuestion + 1) / questions.length) * 100}%`
              }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        {/* Question */}
        <motion.div
          className="bg-white rounded-xl shadow-lg p-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-8">
            {currentQuestion.question[language]}
          </h2>

          {/* Answer Options */}
          <div className="space-y-4 mb-8">
            {currentQuestion.options[language].map((option, index) => (
              <motion.button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                  selectedAnswer === index
                    ? showFeedback
                      ? index === currentQuestion.correctAnswer
                        ? 'border-green-500 bg-green-50 text-green-800'
                        : 'border-red-500 bg-red-50 text-red-800'
                      : 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : showFeedback && index === currentQuestion.correctAnswer
                      ? 'border-green-500 bg-green-50 text-green-800'
                      : 'border-gray-200 bg-white text-gray-900 hover:border-emerald-300 hover:bg-emerald-50'
                }`}
                disabled={showFeedback}
                whileHover={!showFeedback ? { scale: 1.02 } : {}}
                whileTap={!showFeedback ? { scale: 0.98 } : {}}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedAnswer === index
                      ? showFeedback
                        ? index === currentQuestion.correctAnswer
                          ? 'border-green-500 bg-green-500'
                          : 'border-red-500 bg-red-500'
                        : 'border-emerald-500 bg-emerald-500'
                      : showFeedback && index === currentQuestion.correctAnswer
                        ? 'border-green-500 bg-green-500'
                        : 'border-gray-300'
                  }`}>
                    {showFeedback && (selectedAnswer === index || index === currentQuestion.correctAnswer) && (
                      index === currentQuestion.correctAnswer ? (
                        <CheckCircle className="h-4 w-4 text-white" />
                      ) : selectedAnswer === index ? (
                        <XCircle className="h-4 w-4 text-white" />
                      ) : null
                    )}
                  </div>
                  <span className="font-medium">{option}</span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Feedback */}
          <AnimatePresence>
            {showFeedback && (
              <motion.div
                className={`p-4 rounded-lg mb-6 ${
                  isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
                }`}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <div className={`flex items-center space-x-2 mb-2 ${
                  isCorrect ? 'text-green-800' : 'text-red-800'
                }`}>
                  {isCorrect ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    <XCircle className="h-5 w-5" />
                  )}
                  <span className="font-semibold">
                    {isCorrect ? text[language].correct : text[language].incorrect}
                  </span>
                </div>
                
                <div className="text-gray-700">
                  <strong>{text[language].explanation}:</strong> {currentQuestion.explanation[language]}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Buttons */}
          <div className="flex justify-end">
            {!showFeedback ? (
              <motion.button
                onClick={handleSubmitAnswer}
                disabled={selectedAnswer === null}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedAnswer !== null
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700 hover:shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                whileHover={selectedAnswer !== null ? { scale: 1.05 } : {}}
                whileTap={selectedAnswer !== null ? { scale: 0.95 } : {}}
              >
                Submit Answer
              </motion.button>
            ) : (
              <motion.button
                onClick={handleNextQuestion}
                className="bg-gradient-to-r from-emerald-500 to-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {quiz.currentQuestion < questions.length - 1 
                  ? text[language].nextQuestion 
                  : text[language].finishQuiz}
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}