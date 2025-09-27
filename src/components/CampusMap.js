import React from 'react';
import { motion } from 'framer-motion';

// Background image for the map section (Google Drive direct thumbnail URL)
// Make sure the Drive file is shared: Anyone with the link can view
const backgroundImageUrl = 'https://drive.google.com/thumbnail?id=1YJiJBvXkbRcvTEiqXr6dLJk8RQeuNO2Y&sz=w2000';

const CampusMap = ({ onNavigate }) => {
  const locations = [
    {
      id: 'mess',
      name: 'Mess Hall',
      description: 'Where students gather for meals',
      icon: '🍽️',
      position: { x: 20, y: 30 },
      color: 'from-neon-orange to-bright-yellow'
    },
    {
      id: 'library',
      name: 'Library',
      description: 'Quiet study space with vast resources',
      icon: '📚',
      position: { x: 60, y: 20 },
      color: 'from-electric-cyan to-neon-blue'
    },
    {
      id: 'labs',
      name: 'Laboratories',
      description: 'Research and experimentation hub',
      icon: '🔬',
      position: { x: 80, y: 60 },
      color: 'from-vibrant-purple to-magenta'
    },
    {
      id: 'cafe',
      name: 'Campus Cafe',
      description: 'Coffee and casual dining spot',
      icon: '☕',
      position: { x: 30, y: 70 },
      color: 'from-neon-orange to-bright-yellow'
    },
    {
      id: 'atrium',
      name: 'Atrium',
      description: 'Central gathering space',
      icon: '🏛️',
      position: { x: 50, y: 50 },
      color: 'from-electric-cyan to-neon-blue'
    }
  ];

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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 100,
      },
    },
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="w-full max-w-6xl"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Campus{' '}
            <span className="text-gradient bg-gradient-to-r from-electric-cyan to-neon-blue bg-clip-text text-transparent neon-text">
              Map
            </span>
          </h1>
          <p className="text-xl text-text-light-grey">
            Click on any location to explore in 360° view
          </p>
        </motion.div>

        {/* Map Container */
        }
        <motion.div 
          variants={itemVariants}
          className="relative bg-gradient-to-br from-midnight-blue to-dark-navy rounded-2xl p-8 shadow-2xl border border-electric-cyan/30"
        >
          {/* Campus Map Background (fixed, fit image fully inside box) */}
          <div className="relative w-full h-96 sm:h-[500px] rounded-xl overflow-hidden bg-space-black/40">
            <img
              src={backgroundImageUrl}
              alt="Campus map"
              className="absolute inset-0 w-full h-full object-contain select-none"
              referrerPolicy="no-referrer"
              draggable={false}
              onError={(e) => {
                const parent = e.currentTarget.parentElement;
                if (parent) {
                  e.currentTarget.style.display = 'none';
                  parent.style.background = 'linear-gradient(135deg, rgba(10,10,10,0.7), rgba(26,26,46,0.7))';
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-space-black/10 to-midnight-blue/10 pointer-events-none"></div>
          </div>

          {/* Location Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {locations.map((location, index) => (
              <motion.div
                key={location.id}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -2 }}
                className="skill-module cursor-pointer"
                onClick={() => onNavigate('location', location)}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-2xl">{location.icon}</span>
                  <h3 className="text-lg font-bold text-text-white">{location.name}</h3>
                </div>
                <p className="text-text-light-grey text-sm">{location.description}</p>
                <div className="mt-3 flex items-center text-electric-cyan text-sm font-medium">
                  <span className="mr-2">👆</span>
                  Click to explore
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Instructions */}
        <motion.div 
          variants={itemVariants}
          className="text-center mt-8"
        >
          <p className="text-text-light-grey">
            💡 <strong>Tip:</strong> Click on any location marker to enter 360° view and discover quiz hotspots!
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default CampusMap;
