import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Footer = ({ isDarkMode }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      // Simulate API call
      setTimeout(() => {
        setIsSubscribed(false);
      }, 3000);
    }
  };

  const footerLinks = {
    platform: [
      { name: 'Features', href: '#features' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'API Documentation', href: '#api' },
      { name: 'Integration Guide', href: '#integration' }
    ],
    resources: [
      { name: 'Help Center', href: '#help' },
      { name: 'User Guide', href: '#guide' },
      { name: 'Best Practices', href: '#practices' },
      { name: 'Case Studies', href: '#cases' }
    ],
    support: [
      { name: 'Contact Support', href: '#contact' },
      { name: 'System Status', href: '#status' },
      { name: 'Privacy Policy', href: '#privacy' },
      { name: 'Terms of Service', href: '#terms' }
    ],
    social: [
      { name: 'LinkedIn', href: '#', icon: '💼', color: 'text-blue-600' },
      { name: 'Twitter', href: '#', icon: '🐦', color: 'text-blue-400' },
      { name: 'GitHub', href: '#', icon: '💻', color: 'text-gray-600' },
      { name: 'YouTube', href: '#', icon: '📺', color: 'text-red-600' }
    ]
  };

  return (
    <footer className={`${isDarkMode ? 'bg-corp-gray-900' : 'bg-corp-gray-50'} text-corp-gray-600 relative`}>
      {/* Newsletter Section */}
      <div className="border-b border-corp-gray-200">
        <div className="container-custom py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-corp-blue to-corp-accent rounded-xl flex items-center justify-center text-white text-2xl mr-4 shadow-lg">
                📚
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Lato, sans-serif' }}>
                  Resource Hub
                </h3>
                <p className="text-corp-gray-500">Stay updated with professional insights and platform updates</p>
              </div>
            </div>
            
            <p className="text-lg text-corp-gray-600 mb-8">
              Get the latest updates on platform features, professional development resources, and campus engagement strategies.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your professional email"
                className="flex-1 px-4 py-3 rounded-lg bg-white border border-corp-gray-300 text-corp-gray-700 placeholder-corp-gray-400 focus:outline-none focus:ring-2 focus:ring-corp-blue focus:border-transparent"
                required
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={isSubscribed}
                className={`px-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  isSubscribed
                    ? 'bg-corp-success cursor-not-allowed'
                    : 'bg-gradient-to-r from-corp-blue to-corp-accent hover:from-corp-accent hover:to-corp-blue text-white'
                }`}
              >
                {isSubscribed ? '✓ Subscribed!' : 'Subscribe for Updates'}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container-custom py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-corp-blue to-corp-accent rounded-lg flex items-center justify-center text-white font-bold">
                  CQ
                </div>
                <div>
                  <span className="text-2xl font-bold" style={{ fontFamily: 'Lato, sans-serif' }}>
                    CampusQuest
                  </span>
                  <div className="text-corp-gray-500 text-sm">Professional Campus Platform</div>
                </div>
              </div>
              
              <p className="text-corp-gray-600 mb-6 max-w-md leading-relaxed">
                Transform your campus experience with our professional-grade platform designed for educational institutions and corporate training environments.
              </p>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                {footerLinks.social.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-10 h-10 rounded-lg bg-corp-gray-100 hover:bg-corp-gray-200 flex items-center justify-center text-lg transition-all duration-200 ${social.color}`}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).filter(([key]) => key !== 'social').map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-bold mb-4 text-corp-gray-900" style={{ fontFamily: 'Lato, sans-serif' }}>
                {category === 'platform' ? 'Platform' : 
                 category === 'resources' ? 'Resources' : 'Support'}
              </h4>
              <ul className="space-y-3">
                {links.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-corp-gray-600 hover:text-corp-blue transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-corp-gray-200">
        <div className="container-custom py-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
          >
            <div className="text-corp-gray-500 text-sm flex items-center">
              <span className="mr-2">© 2024 CampusQuest</span>
              <span className="text-corp-gray-300">•</span>
              <span className="ml-2">All rights reserved</span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-corp-gray-500">
              <span className="flex items-center">
                <span className="mr-2">Built with</span>
                <motion.span
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-corp-blue"
                >
                  ❤️
                </motion.span>
                <span className="ml-2">for educational excellence</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Professional Decoration */}
      <div className="absolute bottom-4 right-4 text-3xl opacity-10">
        <motion.div
          animate={{ 
            y: [0, -8, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          🎓
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;