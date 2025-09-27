# CampusQuest Landing Page

A modern, responsive React landing page for CampusQuest - an AI-powered campus adventure game that turns college campuses into RPG-style experiences.

## 🎮 Features

- **Modern Design**: Beautiful, responsive design with campus-inspired colors and animations
- **Interactive Elements**: Smooth animations using Framer Motion
- **Google Maps Integration**: Interactive campus map with custom markers for key locations
- **360° Virtual Tours**: Immersive campus exploration with tagged hotspots for challenges
- **Mobile-First**: Fully responsive design that works on all devices
- **Dark/Light Mode**: Theme toggle for better user experience
- **Accessibility**: Semantic HTML and ARIA labels for screen readers
- **Performance**: Optimized images and lazy loading
- **SEO Ready**: Meta tags and structured content

## 🚀 Tech Stack

- **React 18** - Frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Google Maps API** - Interactive campus map integration
- **Swiper.js** - Carousel/slider functionality
- **React Router** - Navigation (ready for implementation)
- **Heroicons** - Icon library
- **Unsplash** - High-quality images

## 📦 Installation

1. **Prerequisites**: Make sure you have Node.js (v14 or higher) installed on your system.

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Google Maps API Setup** (Optional for full functionality):
   - Get a Google Maps API key from [Google Cloud Console](https://developers.google.com/maps/documentation/javascript/get-api-key)
   - Create a `.env` file in the root directory
   - Add your API key: `REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key_here`
   - Without the API key, the map will show a placeholder with instructions

4. **Start the development server**:
   ```bash
   npm start
   ```

5. **Open your browser** and navigate to `http://localhost:3000`

## 🛠️ Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## 🎨 Customization

### Colors
The app uses a custom color palette defined in `tailwind.config.js`:
- Campus Green: `#2D5A27`
- Campus Blue: `#1E40AF`
- Campus Gold: `#F59E0B`
- Campus Sky: `#0EA5E9`

### Fonts
- **Headings**: Inter (Google Fonts)
- **Body**: Poppins (Google Fonts)

### Components
All components are located in the `src/components/` directory:
- `Header.js` - Navigation bar with theme toggle
- `Hero.js` - Main hero section with CTA
- `Features.js` - Feature cards grid
- `HowItWorks.js` - Step-by-step timeline
- `Preview.js` - Interactive carousel
- `Testimonials.js` - User testimonials and stats
- `Footer.js` - Footer with newsletter signup

## 📱 Responsive Design

The landing page is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Screen reader friendly
- High contrast mode support
- Reduced motion support

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with zero configuration

### Netlify
1. Build the project: `npm run build`
2. Upload the `build` folder to Netlify
3. Configure redirects for SPA routing

### Other Platforms
The app can be deployed to any static hosting service that supports React applications.

## 🎯 Performance

- Optimized images with proper sizing
- Lazy loading for better performance
- Minimal bundle size
- Fast loading times
- Mobile-optimized

## 🔧 Development

### Adding New Components
1. Create a new component file in `src/components/`
2. Import and use in `App.js`
3. Follow the existing naming conventions

### Styling
- Use Tailwind CSS classes
- Add custom styles in `src/index.css`
- Follow the existing color scheme

### Animations
- Use Framer Motion for animations
- Follow the existing animation patterns
- Ensure animations are accessible

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support or questions, please contact the development team or create an issue in the repository.

---

**CampusQuest** - Turn your campus into an epic adventure! 🎮🏫
