import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preview = ({ isDarkMode }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const platformHighlights = [
    {
      id: 1,
      title: "Interactive Campus Navigation",
      description: "Professional map interface with clean markers and intuitive navigation. Access detailed location information and 360° exploration features.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["Clean UI Design", "Professional Markers", "360° Integration", "Real-time Updates"],
      status: "Achievement Unlocked",
      progress: "85%"
    },
    {
      id: 2,
      title: "360° Virtual Exploration",
      description: "Immersive campus tours with professional-grade interface. Navigate through key locations with tagged hotspots for enhanced engagement.",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["Immersive Experience", "Professional Interface", "Interactive Hotspots", "Smooth Navigation"],
      status: "Feature Available",
      progress: "100%"
    },
    {
      id: 3,
      title: "AI Challenge Interface",
      description: "Clean, professional challenge interface with progress tracking and real-time feedback. Designed for optimal learning and engagement.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["Progress Tracking", "Real-time Feedback", "Professional Design", "Adaptive Learning"],
      status: "In Progress",
      progress: "60%"
    },
    {
      id: 4,
      title: "Achievement Dashboard",
      description: "Professional achievement tracking with detailed analytics and progress visualization. Monitor your development and share accomplishments.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["Analytics Dashboard", "Progress Visualization", "Achievement Tracking", "Professional Reports"],
      status: "Completed",
      progress: "100%"
    },
    {
      id: 5,
      title: "Social Collaboration",
      description: "Professional networking and collaboration features. Connect with peers, share achievements, and participate in team challenges.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      features: ["Professional Networking", "Team Challenges", "Achievement Sharing", "Collaborative Learning"],
      status: "Coming Soon",
      progress: "25%"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % platformHighlights.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + platformHighlights.length) % platformHighlights.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Removed unused function to fix linting warning

  const getStatusBg = (status) => {
    switch (status) {
      case 'Achievement Unlocked': return 'bg-corp-success';
      case 'Feature Available': return 'bg-corp-blue';
      case 'In Progress': return 'bg-corp-warning';
      case 'Completed': return 'bg-corp-gold';
      case 'Coming Soon': return 'bg-corp-gray-500';
      default: return 'bg-corp-blue';
    }
  };

  return (
    <section id="preview" className={`section-padding ${isDarkMode ? 'bg-corp-gray-800' : 'bg-corp-gray-50'}`}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className={`text-4xl sm:text-5xl font-bold mb-6 ${
            isDarkMode ? 'text-white' : 'text-corp-gray-900'
          }`} style={{ fontFamily: 'Lato, sans-serif' }}>
            Platform{' '}
            <span className="text-gradient bg-gradient-to-r from-corp-blue to-corp-accent bg-clip-text text-transparent">
              Highlights
            </span>
          </h2>
          
          <p className={`text-xl max-w-3xl mx-auto ${
            isDarkMode ? 'text-corp-gray-300' : 'text-corp-gray-600'
          }`}>
            Experience our professional-grade platform features designed for optimal learning and engagement.
          </p>
        </motion.div>

        {/* Platform Highlights Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative max-w-6xl mx-auto"
        >
          {/* Main Carousel */}
          <div className="relative overflow-hidden rounded-xl shadow-2xl border border-corp-gray-200">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -300 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="relative"
              >
                {/* Image */}
                <div className="relative h-96 sm:h-[500px] lg:h-[600px]">
                  <img
                    src={platformHighlights[currentSlide].image}
                    alt={platformHighlights[currentSlide].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  
                  {/* Professional UI Overlay */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-corp-blue rounded-lg flex items-center justify-center text-white font-bold text-sm">
                        CQ
                      </div>
                      <span className="text-white font-semibold">CampusQuest</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-white font-semibold">Progress: {platformHighlights[currentSlide].progress}</span>
                      <div className="w-20 h-2 bg-white/20 rounded-full">
                        <div 
                          className="h-full bg-corp-accent rounded-full transition-all duration-1000"
                          style={{ width: platformHighlights[currentSlide].progress }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.5, type: "spring", bounce: 0.3 }}
                      className={`px-6 py-3 rounded-lg text-white font-semibold shadow-xl ${getStatusBg(platformHighlights[currentSlide].status)}`}
                    >
                      {platformHighlights[currentSlide].status}
                    </motion.div>
                  </div>
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-2xl sm:text-3xl font-bold mb-4"
                    style={{ fontFamily: 'Lato, sans-serif' }}
                  >
                    {platformHighlights[currentSlide].title}
                  </motion.h3>
                  
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg sm:text-xl mb-6 max-w-2xl"
                  >
                    {platformHighlights[currentSlide].description}
                  </motion.p>

                  {/* Features */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-wrap gap-2 mb-4"
                  >
                    {platformHighlights[currentSlide].features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </motion.div>

                  {/* Progress Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-4">
                      <span className="px-4 py-2 bg-corp-accent text-white rounded-lg font-semibold">
                        {platformHighlights[currentSlide].progress} Complete
                      </span>
                      <span className="text-sm opacity-90">Professional Platform Feature</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-200 shadow-lg"
              aria-label="Previous highlight"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-200 shadow-lg"
              aria-label="Next highlight"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {platformHighlights.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide
                    ? 'bg-corp-blue scale-125 shadow-lg'
                    : isDarkMode
                    ? 'bg-corp-gray-600 hover:bg-corp-gray-500'
                    : 'bg-corp-gray-300 hover:bg-corp-gray-400'
                }`}
                aria-label={`Go to highlight ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Professional Mobile Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <div className={`inline-block p-8 rounded-xl ${
            isDarkMode ? 'bg-corp-gray-800' : 'bg-white'
          } shadow-xl border border-corp-gray-200`}>
            <div className="w-64 h-96 bg-gradient-to-br from-corp-blue to-corp-accent rounded-xl mx-auto flex items-center justify-center relative overflow-hidden">
              {/* Mobile UI */}
              <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center text-corp-blue text-xs font-bold">
                    CQ
                  </div>
                  <span className="text-white text-sm font-semibold">CampusQuest</span>
                </div>
                <div className="text-white text-sm font-semibold">85%</div>
              </div>
              
              <div className="text-center text-white">
                <motion.div
                  animate={{ 
                    scale: [1, 1.05, 1],
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-5xl mb-4"
                >
                  📱
                </motion.div>
                <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Lato, sans-serif' }}>
                  Mobile App
                </h3>
                <p className="text-sm opacity-90 mb-4">Professional Mobile Experience</p>
                <div className="flex justify-center space-x-1">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Preview;