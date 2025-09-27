/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Background Colors
        'dark-charcoal': '#2c2c2c',
        'space-black': '#0a0a0a',
        'midnight-blue': '#1a1a2e',
        'dark-navy': '#16213e',
        
        // Primary Accents
        'electric-cyan': '#00ffff',
        'neon-blue': '#0080ff',
        
        // Secondary Accents
        'vibrant-purple': '#8b5cf6',
        'magenta': '#ff00ff',
        
        // CTA/Action Colors
        'neon-orange': '#ff6600',
        'bright-yellow': '#ffff00',
        
        // Text Colors
        'text-white': '#ffffff',
        'text-light-grey': '#e5e5e5',
        
        // Subtle Details/Borders
        'soft-blue': '#87ceeb',
        'lavender': '#e6e6fa',
        
        // Feedback/Alerts
        'success-lime': '#32cd32',
        'error-red': '#ff4444',
        
        // Additional Professional Colors
        'dark-slate': '#1e293b',
        'medium-slate': '#334155',
        'light-slate': '#475569',
      },
      fontFamily: {
        'body': ['Roboto', 'sans-serif'],
        'heading': ['Lato', 'sans-serif'],
        'display': ['Lato', 'sans-serif'],
      },
      animation: {
        'fadeInUp': 'fadeInUp 0.8s ease-out',
        'slideInLeft': 'slideInLeft 0.8s ease-out',
        'slideInRight': 'slideInRight 0.8s ease-out',
        'fadeIn': 'fadeIn 0.6s ease-out',
        'slideUp': 'slideUp 0.6s ease-out',
        'scaleIn': 'scaleIn 0.5s ease-out',
        'progress': 'progress 2s ease-out',
        'pulse-subtle': 'pulse-subtle 2s ease-in-out infinite',
        'glow-professional': 'glow-professional 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeInUp: {
          '0%': {
            opacity: '0',
            transform: 'translateY(30px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        slideInLeft: {
          '0%': {
            opacity: '0',
            transform: 'translateX(-30px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
        slideInRight: {
          '0%': {
            opacity: '0',
            transform: 'translateX(30px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        progress: {
          '0%': { width: '0%' },
          '100%': { width: 'var(--progress-width)' },
        },
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        'glow-professional': {
          '0%': { boxShadow: '0 0 10px rgba(59, 130, 246, 0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}
