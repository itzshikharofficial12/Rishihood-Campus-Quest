import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const HowItWorks = ({ isDarkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const journeySteps = [
    {
      number: "01",
      title: "Create Your Profile",
      description: "Set up your professional profile and customize your learning preferences. Choose your areas of interest and skill level.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      color: "from-corp-blue to-corp-accent",
      details: "Professional profile setup with skill assessment and goal setting."
    },
    {
      number: "02",
      title: "Explore the Map",
      description: "Navigate through campus locations using our interactive map. Tap markers to access 360° virtual tours and location details.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      color: "from-corp-slate to-corp-gray-600",
      details: "Interactive campus exploration with professional navigation tools."
    },
    {
      number: "03",
      title: "Engage with Challenges",
      description: "Participate in AI-driven challenges and tasks tailored to your location. Complete assessments and earn professional credentials.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      color: "from-corp-gold to-corp-warning",
      details: "Professional skill development through location-based challenges."
    },
    {
      number: "04",
      title: "Track Your Success",
      description: "Monitor your progress, review achievements, and access detailed analytics. Share your accomplishments and connect with peers.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      color: "from-corp-success to-corp-accent",
      details: "Comprehensive progress tracking and professional achievement management."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="how-it-works" className={`section-padding ${isDarkMode ? 'bg-corp-gray-900' : 'bg-corp-gray-50'}`}>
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
            className={`text-4xl sm:text-5xl font-bold mb-6 ${
              isDarkMode ? 'text-white' : 'text-corp-gray-900'
            }`}
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            Journey{' '}
            <span className="text-gradient bg-gradient-to-r from-corp-blue to-corp-accent bg-clip-text text-transparent">
              Roadmap
            </span>
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className={`text-xl max-w-3xl mx-auto ${
              isDarkMode ? 'text-corp-gray-300' : 'text-corp-gray-600'
            }`}
          >
            Follow this professional development path to maximize your campus experience and skill acquisition.
          </motion.p>
        </motion.div>

        {/* Desktop Journey Roadmap */}
        <div className="hidden lg:block">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative"
          >
            {/* Professional Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 transform -translate-y-1/2">
              <div className="flex justify-between">
                {[...Array(3)].map((_, index) => (
                  <motion.div
                    key={index}
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 2, delay: index * 0.5 }}
                    className={`h-1 bg-gradient-to-r from-corp-blue to-corp-accent rounded-full ${
                      index === 0 ? 'w-1/3' : index === 1 ? 'w-1/3' : 'w-1/3'
                    }`}
                  />
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-8">
              {journeySteps.map((step, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative"
                >
                  {/* Step Number Badge */}
                  <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gradient-to-r ${step.color} border-4 ${
                    isDarkMode ? 'border-corp-gray-800' : 'border-white'
                  } z-10 shadow-lg flex items-center justify-center`}>
                    <span className="text-white font-bold text-sm">
                      {step.number}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <div className="text-center pt-8">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className={`w-16 h-16 rounded-xl bg-gradient-to-r ${step.color} flex items-center justify-center text-white mb-4 mx-auto shadow-lg`}
                    >
                      {step.icon}
                    </motion.div>
                    
                    {/* Title */}
                    <h3 className={`text-lg font-bold mb-3 ${
                      isDarkMode ? 'text-white' : 'text-corp-gray-900'
                    }`} style={{ fontFamily: 'Lato, sans-serif' }}>
                      {step.title}
                    </h3>
                    
                    {/* Description */}
                    <p className={`text-sm leading-relaxed mb-3 ${
                      isDarkMode ? 'text-corp-gray-300' : 'text-corp-gray-600'
                    }`}>
                      {step.description}
                    </p>

                    {/* Details */}
                    <p className={`text-xs ${
                      isDarkMode ? 'text-corp-gray-400' : 'text-corp-gray-500'
                    }`}>
                      {step.details}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Mobile Journey Roadmap */}
        <div className="lg:hidden">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-8"
          >
            {journeySteps.map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`flex items-start space-x-4 p-6 rounded-xl ${
                  isDarkMode ? 'bg-corp-gray-800' : 'bg-white'
                } shadow-lg`}
              >
                {/* Step Number */}
                <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                  {step.number}
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  {/* Icon and Title */}
                  <div className="flex items-center mb-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${step.color} flex items-center justify-center text-white mr-3 shadow-lg`}>
                      {step.icon}
                    </div>
                    <h3 className={`text-lg font-bold ${
                      isDarkMode ? 'text-white' : 'text-corp-gray-900'
                    }`} style={{ fontFamily: 'Lato, sans-serif' }}>
                      {step.title}
                    </h3>
                  </div>
                  
                  <p className={`text-sm leading-relaxed mb-3 ${
                    isDarkMode ? 'text-corp-gray-300' : 'text-corp-gray-600'
                  }`}>
                    {step.description}
                  </p>

                  <p className={`text-xs ${
                    isDarkMode ? 'text-corp-gray-400' : 'text-corp-gray-500'
                  }`}>
                    {step.details}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Professional CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-center mt-16"
        >
          <div className={`inline-block p-8 rounded-xl ${
            isDarkMode ? 'bg-corp-gray-800' : 'bg-white'
          } shadow-xl border border-corp-gray-200`}>
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
              Ready to Begin Your Professional Journey?
            </h3>
            <p className={`mb-6 ${
              isDarkMode ? 'text-corp-gray-300' : 'text-corp-gray-600'
            }`}>
              Join thousands of professionals already advancing their skills through CampusQuest.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-professional"
            >
              Start Your Journey
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;