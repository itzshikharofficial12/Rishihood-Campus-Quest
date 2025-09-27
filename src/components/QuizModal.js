import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const QuizModal = ({ question, onClose, onAnswer }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  // Sample questions with proper options
  const sampleQuestions = {
    1: {
      question: "What is the main purpose of a university library?",
      options: [
        "To store books only",
        "To provide study spaces and research resources",
        "To host social events",
        "To serve food"
      ],
      correct: 1
    },
    2: {
      question: "What is typically served in a campus mess?",
      options: [
        "Only breakfast",
        "Meals for students and staff",
        "Only snacks",
        "Coffee and tea only"
      ],
      correct: 1
    },
    3: {
      question: "What equipment is commonly found in university labs?",
      options: [
        "Only computers",
        "Scientific instruments and research equipment",
        "Only books",
        "Only chairs"
      ],
      correct: 1
    },
    4: {
      question: "What is the main purpose of a campus cafe?",
      options: [
        "Only for meetings",
        "To provide food, drinks, and social space",
        "Only for studying",
        "Only for storage"
      ],
      correct: 1
    },
    5: {
      question: "What is an atrium typically used for?",
      options: [
        "Only for storage",
        "As a central gathering space with natural light",
        "Only for parking",
        "Only for offices"
      ],
      correct: 1
    }
  };

  // Get question data
  const questionData = question?.id ? sampleQuestions[question.id] || sampleQuestions[1] : sampleQuestions[1];

  // Timer countdown
  useEffect(() => {
    if (timeLeft > 0 && !showResult) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResult) {
      handleSubmit();
    }
  }, [timeLeft, showResult]);

  const handleAnswerSelect = (index) => {
    if (!showResult) {
      setSelectedAnswer(index);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      const correct = selectedAnswer === questionData.correct;
      setIsCorrect(correct);
      setShowResult(true);
      
      // Auto-close after showing result
      setTimeout(() => {
        onAnswer(correct);
      }, 2000);
    }
  };

  const getOptionColor = (index) => {
    if (!showResult) {
      return selectedAnswer === index 
        ? 'bg-electric-cyan/20 border-electric-cyan text-electric-cyan' 
        : 'bg-midnight-blue/50 border-soft-blue/30 text-text-light-grey hover:bg-electric-cyan/10 hover:border-electric-cyan/50';
    }
    
    if (index === questionData.correct) {
      return 'bg-success-lime/20 border-success-lime text-success-lime';
    }
    
    if (index === selectedAnswer && !isCorrect) {
      return 'bg-error-red/20 border-error-red text-error-red';
    }
    
    return 'bg-midnight-blue/30 border-soft-blue/20 text-text-light-grey';
  };

  const getOptionIcon = (index) => {
    if (!showResult) return '';
    
    if (index === questionData.correct) {
      return '✅';
    }
    
    if (index === selectedAnswer && !isCorrect) {
      return '❌';
    }
    
    return '';
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-space-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className="bg-gradient-to-br from-midnight-blue to-dark-navy rounded-2xl p-8 max-w-2xl w-full border border-electric-cyan/30 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center">
                <span className="text-3xl mr-3">🧠</span>
                Quiz Challenge
              </h2>
              <p className="text-text-light-grey">Test your campus knowledge!</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-electric-cyan">{timeLeft}s</div>
              <div className="text-sm text-text-light-grey">Time Left</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-dark-navy rounded-full h-2 mb-6">
            <motion.div
              className="h-full bg-gradient-to-r from-electric-cyan to-neon-blue rounded-full"
              initial={{ width: "100%" }}
              animate={{ width: `${(timeLeft / 30) * 100}%` }}
              transition={{ duration: 1, ease: "linear" }}
            />
          </div>

          {/* Question */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-4 leading-relaxed">
              {questionData.question}
            </h3>
          </div>

          {/* Options */}
          <div className="space-y-3 mb-8">
            {questionData.options.map((option, index) => (
              <motion.button
                key={index}
                whileHover={!showResult ? { scale: 1.02 } : {}}
                whileTap={!showResult ? { scale: 0.98 } : {}}
                onClick={() => handleAnswerSelect(index)}
                disabled={showResult}
                className={`w-full p-4 rounded-lg border-2 transition-all duration-300 text-left flex items-center justify-between ${
                  showResult ? 'cursor-default' : 'cursor-pointer'
                } ${getOptionColor(index)}`}
              >
                <span className="flex items-center">
                  <span className="w-8 h-8 rounded-full bg-electric-cyan/20 flex items-center justify-center text-sm font-bold mr-4">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </span>
                <span className="text-xl">{getOptionIcon(index)}</span>
              </motion.button>
            ))}
          </div>

          {/* Result Display */}
          <AnimatePresence>
            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-6"
              >
                <div className={`text-4xl mb-4 ${isCorrect ? 'text-success-lime' : 'text-error-red'}`}>
                  {isCorrect ? '🎉' : '😔'}
                </div>
                <h3 className={`text-2xl font-bold mb-2 ${isCorrect ? 'text-success-lime' : 'text-error-red'}`}>
                  {isCorrect ? 'Correct!' : 'Incorrect!'}
                </h3>
                <p className="text-text-light-grey">
                  {isCorrect 
                    ? 'You earned 10 coins! 🪙' 
                    : 'You lost 2 coins. Better luck next time! 🪙'
                  }
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Buttons */}
          <div className="flex justify-between">
            <button
              onClick={onClose}
              className="px-6 py-3 bg-midnight-blue/50 text-text-light-grey rounded-lg hover:bg-midnight-blue/70 transition-all duration-300"
            >
              Close
            </button>
            
            {!showResult && (
              <button
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
                className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedAnswer !== null
                    ? 'bg-gradient-to-r from-electric-cyan to-neon-blue text-white hover:from-neon-blue hover:to-electric-cyan transform hover:scale-105'
                    : 'bg-midnight-blue/30 text-text-light-grey cursor-not-allowed'
                }`}
              >
                Submit Answer
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default QuizModal;
