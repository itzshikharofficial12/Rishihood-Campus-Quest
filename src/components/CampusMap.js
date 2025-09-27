import React from 'react';
import { motion } from 'framer-motion';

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

        {/* Map Container */}
        <motion.div 
          variants={itemVariants}
          className="relative bg-gradient-to-br from-midnight-blue to-dark-navy rounded-2xl p-8 shadow-2xl border border-electric-cyan/30"
        >
          {/* Campus Map Background */}
          <div className="relative w-full h-96 sm:h-[500px] bg-gradient-to-br from-space-black/50 to-midnight-blue/50 rounded-xl overflow-hidden">
            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-20">
              <div className="w-full h-full" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20c0-5.523-4.477-10-10-10s-10 4.477-10 10 4.477 10 10 10 10-4.477 10-10zm-10-9c4.971 0 9 4.029 9 9s-4.029 9-9 9-9-4.029-9-9 4.029-9 9-9z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: '40px 40px'
              }}></div>
            </div>

            {/* Campus Buildings */}
            <div className="absolute inset-0">
              {/* Main Building */}
              <div className="absolute top-1/4 left-1/4 w-32 h-24 bg-gradient-to-br from-electric-cyan/30 to-neon-blue/30 rounded-lg border border-electric-cyan/50"></div>
              <div className="absolute top-1/3 left-1/3 w-24 h-16 bg-gradient-to-br from-vibrant-purple/30 to-magenta/30 rounded-lg border border-vibrant-purple/50"></div>
              <div className="absolute top-1/2 left-1/2 w-28 h-20 bg-gradient-to-br from-neon-orange/30 to-bright-yellow/30 rounded-lg border border-neon-orange/50"></div>
            </div>

            {/* Location Markers */}
            {locations.map((location, index) => (
              <motion.button
                key={location.id}
                variants={itemVariants}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('location', location)}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br ${location.color} rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-white/20 hover:border-white/40`}
                style={{
                  left: `${location.position.x}%`,
                  top: `${location.position.y}%`,
                }}
              >
                <span className="text-2xl">{location.icon}</span>
              </motion.button>
            ))}

            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {locations.map((location, index) => {
                if (index === 0) return null;
                const prevLocation = locations[index - 1];
                return (
                  <motion.line
                    key={`line-${index}`}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    x1={`${prevLocation.position.x}%`}
                    y1={`${prevLocation.position.y}%`}
                    x2={`${location.position.x}%`}
                    y2={`${location.position.y}%`}
                    stroke="url(#gradient)"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    opacity="0.6"
                  />
                );
              })}
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00ffff" />
                  <stop offset="100%" stopColor="#0080ff" />
                </linearGradient>
              </defs>
            </svg>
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
