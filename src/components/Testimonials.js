import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const Testimonials = ({ isDarkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [animatedStats, setAnimatedStats] = useState({
    users: 0,
    locations: 0,
    challenges: 0,
    achievements: 0
  });

  const testimonials = [
    {
      id: 1,
      name: "Dr. Sarah Chen",
      role: "Campus Coordinator",
      organization: "Stanford University",
      content: "CampusQuest elevated our engagement metrics by 300%. The professional interface and comprehensive analytics have transformed how students interact with campus resources.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      achievement: "Top Performer",
      department: "Student Affairs"
    },
    {
      id: 2,
      name: "Prof. Michael Rodriguez",
      role: "Academic Director",
      organization: "UC Berkeley",
      content: "The AI-driven challenges have significantly improved student learning outcomes. The professional design and seamless integration make it a valuable educational tool.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      achievement: "Innovation Leader",
      department: "Computer Science"
    },
    {
      id: 3,
      name: "Dr. Emily Watson",
      role: "Student Success Manager",
      organization: "NYU",
      content: "The 360° exploration features have revolutionized campus orientation. Students are more engaged and better prepared for their academic journey.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      achievement: "Excellence Award",
      department: "Student Services"
    },
    {
      id: 4,
      name: "Prof. David Kim",
      role: "Technology Director",
      organization: "MIT",
      content: "The professional-grade analytics and reporting features provide invaluable insights into student engagement patterns and learning effectiveness.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      achievement: "Tech Innovation",
      department: "Information Technology"
    },
    {
      id: 5,
      name: "Dr. Lisa Thompson",
      role: "Campus Engagement Lead",
      organization: "Yale University",
      content: "CampusQuest has transformed our approach to student engagement. The professional interface and comprehensive features make it an essential tool for modern education.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      achievement: "Leadership Excellence",
      department: "Campus Life"
    },
    {
      id: 6,
      name: "Prof. James Wilson",
      role: "Digital Learning Specialist",
      organization: "UCLA",
      content: "The platform's professional design and robust analytics have made it our go-to solution for campus engagement and student success initiatives.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
      achievement: "Digital Innovation",
      department: "Educational Technology"
    }
  ];

  const stats = [
    { key: 'users', number: 500, label: 'Active Users', icon: '👥' },
    { key: 'locations', number: 50, label: 'Campus Locations', icon: '📍' },
    { key: 'challenges', number: 1000, label: 'Challenges Completed', icon: '🎯' },
    { key: 'achievements', number: 25, label: 'Achievement Categories', icon: '🏆' }
  ];

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setAnimatedStats({
          users: 500,
          locations: 50,
          challenges: 1000,
          achievements: 25
        });
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [isInView]);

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

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <motion.span
        key={index}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: index * 0.1, type: "spring", bounce: 0.3 }}
        className={`text-xl ${
          index < rating ? 'text-corp-gold' : 'text-corp-gray-300'
        }`}
      >
        ⭐
      </motion.span>
    ));
  };

  return (
    <section id="testimonials" className={`section-padding ${isDarkMode ? 'bg-corp-gray-900' : 'bg-corp-gray-50'}`}>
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
            Professional{' '}
            <span className="text-gradient bg-gradient-to-r from-corp-blue to-corp-accent bg-clip-text text-transparent">
              Testimonials
            </span>
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className={`text-xl max-w-3xl mx-auto ${
              isDarkMode ? 'text-corp-gray-300' : 'text-corp-gray-600'
            }`}
          >
            Hear from campus professionals who have transformed their institutions with CampusQuest.
          </motion.p>
        </motion.div>

        {/* Animated Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="text-center"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1 + index * 0.2, type: "spring", bounce: 0.3 }}
                className={`text-3xl sm:text-4xl font-bold mb-2 ${
                  isDarkMode ? 'text-white' : 'text-corp-gray-900'
                }`}
                style={{ fontFamily: 'Lato, sans-serif' }}
              >
                {animatedStats[stat.key].toLocaleString()}+
              </motion.div>
              <div className={`text-sm font-medium ${
                isDarkMode ? 'text-corp-gray-300' : 'text-corp-gray-600'
              }`}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Professional Testimonials */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -4 }}
              className={`professional-card group ${
                isDarkMode ? 'bg-corp-gray-800' : 'bg-white'
              }`}
            >
              {/* Rating Stars */}
              <div className="flex items-center mb-4">
                {renderStars(testimonial.rating)}
              </div>

              {/* Content */}
              <blockquote className={`text-sm leading-relaxed mb-6 ${
                isDarkMode ? 'text-corp-gray-300' : 'text-corp-gray-600'
              }`}>
                "{testimonial.content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-corp-blue"
                />
                <div className="flex-1">
                  <div className={`font-bold ${
                    isDarkMode ? 'text-white' : 'text-corp-gray-900'
                  }`} style={{ fontFamily: 'Lato, sans-serif' }}>
                    {testimonial.name}
                  </div>
                  <div className={`text-sm ${
                    isDarkMode ? 'text-corp-gray-400' : 'text-corp-gray-500'
                  }`}>
                    {testimonial.role}
                  </div>
                  <div className={`text-xs ${
                    isDarkMode ? 'text-corp-gray-500' : 'text-corp-gray-400'
                  }`}>
                    {testimonial.organization}
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-xs font-semibold ${
                    isDarkMode ? 'text-corp-gold' : 'text-corp-blue'
                  }`}>
                    {testimonial.achievement}
                  </div>
                  <div className={`text-xs ${
                    isDarkMode ? 'text-corp-gray-500' : 'text-corp-gray-400'
                  }`}>
                    {testimonial.department}
                  </div>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-corp-blue to-corp-accent opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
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
          <div className={`inline-block p-8 rounded-xl ${
            isDarkMode ? 'bg-corp-gray-800' : 'bg-white'
          } shadow-xl border border-corp-gray-200`}>
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Lato, sans-serif' }}>
              Ready to Transform Your Campus?
            </h3>
            <p className={`mb-6 ${
              isDarkMode ? 'text-corp-gray-300' : 'text-corp-gray-600'
            }`}>
              Join leading institutions already using CampusQuest to enhance student engagement and success.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-professional"
            >
              Start Your Professional Journey
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;