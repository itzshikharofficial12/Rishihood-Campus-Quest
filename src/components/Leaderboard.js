import React from 'react';
import { motion } from 'framer-motion';

const Leaderboard = ({ leaderboard, userCoins, onNavigate }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `#${rank}`;
    }
  };

  const getRankColor = (rank) => {
    switch (rank) {
      case 1: return 'from-bright-yellow to-neon-orange';
      case 2: return 'from-electric-cyan to-neon-blue';
      case 3: return 'from-vibrant-purple to-magenta';
      default: return 'from-midnight-blue to-dark-navy';
    }
  };

  const getRankBorder = (rank) => {
    switch (rank) {
      case 1: return 'border-bright-yellow/50';
      case 2: return 'border-electric-cyan/50';
      case 3: return 'border-vibrant-purple/50';
      default: return 'border-soft-blue/30';
    }
  };

  // Update leaderboard with current user coins
  const updatedLeaderboard = leaderboard.map(player => 
    player.name === 'You' ? { ...player, coins: userCoins } : player
  ).sort((a, b) => b.coins - a.coins).map((player, index) => ({
    ...player,
    rank: index + 1
  }));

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
            🏆{' '}
            <span className="text-gradient bg-gradient-to-r from-bright-yellow to-neon-orange bg-clip-text text-transparent">
              Leaderboard
            </span>
          </h1>
          <p className="text-xl text-text-light-grey mb-8">
            Compete with other players and climb the rankings!
          </p>
          
          {/* User Stats */}
          <div className="bg-gradient-to-r from-electric-cyan/20 to-neon-blue/20 rounded-xl p-6 border border-electric-cyan/30 mb-8">
            <div className="flex items-center justify-center space-x-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-electric-cyan">{userCoins}</div>
                <div className="text-text-light-grey">Your Coins</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-neon-orange">
                  {updatedLeaderboard.find(p => p.name === 'You')?.rank || 'N/A'}
                </div>
                <div className="text-text-light-grey">Your Rank</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-vibrant-purple">
                  {updatedLeaderboard.length}
                </div>
                <div className="text-text-light-grey">Total Players</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Leaderboard */}
        <motion.div 
          variants={itemVariants}
          className="bg-gradient-to-br from-midnight-blue to-dark-navy rounded-2xl p-8 shadow-2xl border border-electric-cyan/30"
        >
          <div className="space-y-4">
            {updatedLeaderboard.map((player, index) => (
              <motion.div
                key={player.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 5 }}
                className={`p-6 rounded-xl border-2 transition-all duration-300 ${
                  player.name === 'You' 
                    ? 'bg-gradient-to-r from-electric-cyan/20 to-neon-blue/20 border-electric-cyan/50 shadow-lg' 
                    : `bg-gradient-to-r ${getRankColor(player.rank)}/10 ${getRankBorder(player.rank)}`
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {/* Rank */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold ${
                      player.rank <= 3 
                        ? 'bg-gradient-to-r from-bright-yellow to-neon-orange text-space-black' 
                        : 'bg-midnight-blue text-electric-cyan'
                    }`}>
                      {getRankIcon(player.rank)}
                    </div>

                    {/* Avatar & Name */}
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">{player.avatar}</span>
                      <div>
                        <h3 className={`text-xl font-bold ${
                          player.name === 'You' ? 'text-electric-cyan' : 'text-white'
                        }`}>
                          {player.name}
                          {player.name === 'You' && ' (You)'}
                        </h3>
                        <p className="text-text-light-grey text-sm">
                          {player.rank === 1 ? 'Campus Champion' : 
                           player.rank === 2 ? 'Silver Scholar' :
                           player.rank === 3 ? 'Bronze Brain' : 'Adventurer'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Coins */}
                  <div className="text-right">
                    <div className="text-2xl font-bold text-neon-orange flex items-center">
                      <span className="text-2xl mr-2">🪙</span>
                      {player.coins}
                    </div>
                    <div className="text-text-light-grey text-sm">coins</div>
                  </div>
                </div>

                {/* Progress Bar for top 3 */}
                {player.rank <= 3 && (
                  <div className="mt-4">
                    <div className="flex justify-between text-sm text-text-light-grey mb-2">
                      <span>Progress to next level</span>
                      <span>{player.coins}/200</span>
                    </div>
                    <div className="w-full bg-dark-navy rounded-full h-2">
                      <motion.div
                        className={`h-full rounded-full ${
                          player.rank === 1 ? 'bg-gradient-to-r from-bright-yellow to-neon-orange' :
                          player.rank === 2 ? 'bg-gradient-to-r from-electric-cyan to-neon-blue' :
                          'bg-gradient-to-r from-vibrant-purple to-magenta'
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((player.coins / 200) * 100, 100)}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('map')}
            className="btn-cta text-lg px-8 py-4"
          >
            🗺️ Explore Campus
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

        {/* Tips */}
        <motion.div 
          variants={itemVariants}
          className="text-center mt-8"
        >
          <div className="bg-gradient-to-r from-vibrant-purple/20 to-magenta/20 rounded-lg p-4 border border-vibrant-purple/30">
            <h3 className="text-electric-cyan font-bold mb-2">💡 Pro Tips</h3>
            <p className="text-text-light-grey text-sm">
              • Answer quiz questions correctly to earn 10 coins each<br/>
              • Wrong answers cost 2 coins, so think carefully!<br/>
              • Explore all campus locations to find more quizzes
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Leaderboard;
