import React from 'react';
import { motion } from 'framer-motion';

const Home = ({ onNavigate }) => {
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

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="text-center max-w-4xl mx-auto"
      >
        {/* Hero Section */}
        <motion.div variants={itemVariants} className="mb-12">
          <div className="relative inline-block mb-8">
            <div className="w-32 h-32 bg-gradient-to-br from-electric-cyan to-neon-blue rounded-full flex items-center justify-center shadow-2xl neon-glow mx-auto">
              <span className="text-6xl">🎮</span>
            </div>
            <div className="absolute -top-2 -right-2 w-12 h-12 bg-gradient-to-r from-neon-orange to-bright-yellow rounded-full flex items-center justify-center shadow-lg neon-glow-orange">
              <span className="text-2xl">⚡</span>
            </div>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Welcome to{' '}
            <span className="text-gradient bg-gradient-to-r from-electric-cyan to-neon-blue bg-clip-text text-transparent neon-text">
              CampusQuest
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-text-light-grey mb-12 max-w-3xl mx-auto leading-relaxed">
            Explore your campus, solve quizzes, and earn coins in this gamified adventure!
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('map')}
            className="btn-cta text-2xl px-12 py-6"
          >
            🚀 Start Adventure
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('leaderboard')}
            className="btn-secondary text-xl px-10 py-5"
          >
            🏆 Leaderboard
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('how-to-play')}
            className="bg-gradient-to-r from-vibrant-purple to-magenta text-white px-10 py-5 rounded-lg font-bold text-xl hover:from-magenta hover:to-vibrant-purple transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
          >
            📖 How to Play
          </motion.button>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          variants={itemVariants}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          <div className="skill-module text-center">
            <div className="text-4xl mb-4">🗺️</div>
            <h3 className="text-xl font-bold mb-3 text-text-white">Explore Campus</h3>
            <p className="text-text-light-grey">Navigate through different campus locations and discover hidden treasures.</p>
          </div>
          
          <div className="skill-module text-center">
            <div className="text-4xl mb-4">🧠</div>
            <h3 className="text-xl font-bold mb-3 text-text-white">Solve Quizzes</h3>
            <p className="text-text-light-grey">Answer questions to earn coins and climb the leaderboard.</p>
          </div>
          
          <div className="skill-module text-center">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-bold mb-3 text-text-white">Compete & Win</h3>
            <p className="text-text-light-grey">Challenge yourself and compete with other players for the top spot.</p>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-8"
        >
          <div className="text-center">
            <p className="text-4xl font-bold text-electric-cyan">5+</p>
            <p className="text-text-light-grey">Campus Locations</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-vibrant-purple">8+</p>
            <p className="text-text-light-grey">Quiz Questions</p>
          </div>
          <div className="text-center">
            <p className="text-4xl font-bold text-neon-orange">360°</p>
            <p className="text-text-light-grey">Virtual Tours</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Home;
