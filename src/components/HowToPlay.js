import React from 'react';
import { motion } from 'framer-motion';

const HowToPlay = ({ onNavigate }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 100,
      },
    },
  };

  const steps = [
    {
      number: 1,
      title: "Explore the Campus Map",
      description: "Click on different campus locations like Library, Mess, Labs, Cafe, and Atrium to start your adventure.",
      icon: "🗺️",
      color: "from-electric-cyan to-neon-blue"
    },
    {
      number: 2,
      title: "Enter 360° View",
      description: "Once you select a location, you'll enter an immersive 360° view of that campus area.",
      icon: "🌐",
      color: "from-vibrant-purple to-magenta"
    },
    {
      number: 3,
      title: "Find Quiz Hotspots",
      description: "Look for glowing question mark icons (❓) in the 360° view. These are quiz hotspots waiting to be discovered.",
      icon: "❓",
      color: "from-neon-orange to-bright-yellow"
    },
    {
      number: 4,
      title: "Answer Quiz Questions",
      description: "Click on hotspots to open quiz modals. Answer questions correctly to earn 10 coins, or lose 2 coins for wrong answers.",
      icon: "🧠",
      color: "from-electric-cyan to-neon-blue"
    },
    {
      number: 5,
      title: "Track Your Progress",
      description: "Watch your coin balance grow in the top-right corner and check the leaderboard to see how you rank against other players.",
      icon: "🏆",
      color: "from-vibrant-purple to-magenta"
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="w-full max-w-4xl"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            📖{' '}
            <span className="text-gradient bg-gradient-to-r from-electric-cyan to-neon-blue bg-clip-text text-transparent">
              How to Play
            </span>
          </h1>
          <p className="text-xl text-text-light-grey">
            Master CampusQuest with these simple steps!
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div 
          variants={itemVariants}
          className="space-y-8 mb-12"
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              variants={itemVariants}
              whileHover={{ scale: 1.02, x: 10 }}
              className="skill-module"
            >
              <div className="flex items-start space-x-6">
                {/* Step Number */}
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-2xl font-bold text-white shadow-lg`}>
                  {step.number}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-3">
                    <span className="text-3xl">{step.icon}</span>
                    <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                  </div>
                  <p className="text-text-light-grey text-lg leading-relaxed">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Game Rules */}
        <motion.div 
          variants={itemVariants}
          className="bg-gradient-to-br from-midnight-blue to-dark-navy rounded-2xl p-8 shadow-2xl border border-electric-cyan/30 mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            🎮 Game Rules & Tips
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-electric-cyan mb-4">💰 Coin System</h3>
              <ul className="space-y-2 text-text-light-grey">
                <li className="flex items-center space-x-2">
                  <span className="text-success-lime">✅</span>
                  <span>Correct answer: +10 coins</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-error-red">❌</span>
                  <span>Wrong answer: -2 coins</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-electric-cyan">⏰</span>
                  <span>30 seconds per question</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-vibrant-purple mb-4">🏆 Leaderboard</h3>
              <ul className="space-y-2 text-text-light-grey">
                <li className="flex items-center space-x-2">
                  <span className="text-bright-yellow">🥇</span>
                  <span>1st place: Campus Champion</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-electric-cyan">🥈</span>
                  <span>2nd place: Silver Scholar</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-vibrant-purple">🥉</span>
                  <span>3rd place: Bronze Brain</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('map')}
            className="btn-cta text-lg px-8 py-4"
          >
            🚀 Start Your Adventure
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('home')}
            className="btn-secondary text-lg px-8 py-4"
          >
            🏠 Back to Home
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HowToPlay;
