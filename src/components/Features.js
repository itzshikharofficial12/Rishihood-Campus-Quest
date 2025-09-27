import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Features = ({ isDarkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillModules = [
    {
      id: 1,
      title: "AI-Powered Challenges",
      description: "Tackle NLP-driven trivia and tasks tailored to your location.",
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      color: "from-corp-blue to-corp-accent",
      iconBg: "from-corp-blue to-corp-accent",
      features: ["Adaptive Learning", "Location-Based Content", "Real-time Feedback"],
      level: "Advanced"
    },
    {
      id: 2,
      title: "Interactive Campus Map",
      description: "Navigate key spots like canteen or hostels with 360-degree insights.",
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      color: "from-corp-slate to-corp-gray-600",
      iconBg: "from-corp-slate to-corp-gray-600",
      features: ["360° Views", "Interactive Markers", "Real-time Navigation"],
      level: "Intermediate"
    },
    {
      id: 3,
      title: "Professional Rewards",
      description: "Earn badges, track XP, and lead on leaderboards.",
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      color: "from-corp-gold to-corp-warning",
      iconBg: "from-corp-gold to-corp-warning",
      features: ["Achievement System", "Progress Tracking", "Leaderboards"],
      level: "Expert"
    },
    {
      id: 4,
      title: "Virtual Exploration",
      description: "Explore 360 tours with tagged challenges for deeper engagement.",
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      color: "from-corp-success to-corp-accent",
      iconBg: "from-corp-success to-corp-accent",
      features: ["Immersive Tours", "Interactive Hotspots", "Engagement Analytics"],
      level: "Advanced"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // Removed unused function to fix linting warning

  return (
    <section id="features" className="section-padding bg-gradient-to-br from-space-black via-midnight-blue to-dark-charcoal">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-5xl font-bold mb-6 text-text-white"
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            Skill{' '}
            <span className="text-gradient bg-gradient-to-r from-electric-cyan to-neon-blue bg-clip-text text-transparent neon-text">
              Modules
            </span>
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className="text-xl max-w-3xl mx-auto text-text-light-grey"
          >
            Master your campus experience with our comprehensive skill development modules.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {skillModules.map((module, index) => (
            <motion.div
              key={module.id}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.02,
                y: -4,
                transition: { duration: 0.2 }
              }}
              className="skill-module group"
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${module.iconBg} flex items-center justify-center text-white mb-6 shadow-lg`}>
                {module.icon}
              </div>
              
              {/* Level Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-corp-gray-100 text-corp-gray-700`}>
                  {module.level}
                </span>
                <div className={`w-2 h-2 rounded-full ${module.color.replace('from-', 'bg-').replace(' to-', '-')}`}></div>
              </div>
              
              {/* Title */}
              <h3 className={`text-xl font-bold mb-3 ${
                isDarkMode ? 'text-white' : 'text-corp-gray-900'
              }`} style={{ fontFamily: 'Lato, sans-serif' }}>
                {module.title}
              </h3>
              
              {/* Description */}
              <p className={`text-sm leading-relaxed mb-4 ${
                isDarkMode ? 'text-corp-gray-300' : 'text-corp-gray-600'
              }`}>
                {module.description}
              </p>

              {/* Features List */}
              <ul className="space-y-2 mb-4">
                {module.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className={`text-xs flex items-center ${
                    isDarkMode ? 'text-corp-gray-400' : 'text-corp-gray-500'
                  }`}>
                    <svg className="w-3 h-3 text-corp-success mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Progress Indicator */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-corp-gray-500 mb-1">
                  <span>Progress</span>
                  <span>{75 + index * 5}%</span>
                </div>
                <div className="progress-bar">
                  <motion.div
                    className={`progress-fill bg-gradient-to-r ${module.color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${75 + index * 5}%` }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                  />
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${module.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Professional CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <div className={`inline-flex items-center px-8 py-4 rounded-xl ${
            isDarkMode ? 'bg-corp-gray-800' : 'bg-white'
          } shadow-lg border border-corp-gray-200`}>
            <svg className="w-6 h-6 text-corp-blue mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className={`font-semibold ${
              isDarkMode ? 'text-white' : 'text-corp-gray-900'
            }`}>
              Ready to unlock these skill modules? Start your professional journey today.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;