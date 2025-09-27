import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const LocationView = ({ location, onNavigate, onOpenQuiz }) => {
  const viewerRef = useRef(null);
  const [isViewerReady, setIsViewerReady] = useState(false);
  const [hotspots, setHotspots] = useState([]);

  // Sample 360° images for different locations
  const locationImages = {
    mess: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80',
    library: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    labs: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    cafe: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2047&q=80',
    atrium: 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=2086&q=80'
  };

  // Sample hotspots for each location
  const locationHotspots = {
    mess: [
      { id: 1, name: 'Food Counter', position: { x: 30, y: 40 }, question: 'What is typically served in a campus mess?' },
      { id: 2, name: 'Seating Area', position: { x: 70, y: 60 }, question: 'What is the primary function of a campus mess hall?' }
    ],
    library: [
      { id: 1, name: 'Bookshelf', position: { x: 20, y: 30 }, question: 'What is the main purpose of a university library?' },
      { id: 2, name: 'Study Desk', position: { x: 60, y: 50 }, question: 'How many books can a typical university library hold?' }
    ],
    labs: [
      { id: 1, name: 'Lab Equipment', position: { x: 40, y: 35 }, question: 'What equipment is commonly found in university labs?' },
      { id: 2, name: 'Safety Station', position: { x: 70, y: 70 }, question: 'What safety equipment is essential in university labs?' }
    ],
    cafe: [
      { id: 1, name: 'Coffee Machine', position: { x: 25, y: 45 }, question: 'What is the main purpose of a campus cafe?' }
    ],
    atrium: [
      { id: 1, name: 'Central Area', position: { x: 50, y: 50 }, question: 'What is an atrium typically used for?' }
    ]
  };

  useEffect(() => {
    if (location) {
      setHotspots(locationHotspots[location.id] || []);
    }
  }, [location]);

  useEffect(() => {
    if (location && viewerRef.current) {
      // For now, we'll create a simple 360° viewer simulation
      // In a real implementation, you would use PhotoSphereViewer here
      setIsViewerReady(true);
    }
  }, [location]);

  const handleHotspotClick = (hotspot) => {
    // Find a question related to this location
    const question = {
      id: hotspot.id,
      question: hotspot.question,
      options: [
        "Option A",
        "Option B", 
        "Option C",
        "Option D"
      ],
      correct: 1,
      location: location.name
    };
    onOpenQuiz(question);
  };

  if (!location) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-white mb-4">No location selected</h2>
          <button
            onClick={() => onNavigate('map')}
            className="btn-primary"
          >
            Back to Map
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-space-black/95 backdrop-blur-sm border-b border-electric-cyan/30 p-4">
        <div className="container-custom flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onNavigate('map')}
              className="text-electric-cyan hover:text-neon-blue transition-colors"
            >
              ← Back to Map
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center">
                <span className="text-3xl mr-3">{location.icon}</span>
                {location.name}
              </h1>
              <p className="text-text-light-grey">{location.description}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-electric-cyan font-medium">360° View</p>
            <p className="text-text-light-grey text-sm">Click hotspots to find quizzes</p>
          </div>
        </div>
      </div>

      {/* 360° Viewer Container */}
      <div className="relative h-screen">
        {/* Simulated 360° Image */}
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat relative overflow-hidden"
          style={{
            backgroundImage: `url(${locationImages[location.id]})`
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-space-black/20 via-transparent to-midnight-blue/20"></div>
          
          {/* Hotspots */}
          {hotspots.map((hotspot) => (
            <motion.button
              key={hotspot.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleHotspotClick(hotspot)}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-r from-electric-cyan to-neon-blue rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-white/30 hover:border-white/60 neon-glow"
              style={{
                left: `${hotspot.position.x}%`,
                top: `${hotspot.position.y}%`,
              }}
            >
              <span className="text-white text-lg">❓</span>
            </motion.button>
          ))}

          {/* Instructions Overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-space-black/80 backdrop-blur-sm rounded-lg p-4 border border-electric-cyan/30">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-electric-cyan font-bold mb-1">Quiz Hotspots Found!</h3>
                  <p className="text-text-light-grey text-sm">
                    Click on the glowing question marks to start quizzes and earn coins
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-neon-orange font-bold">{hotspots.length} Quiz{hotspots.length !== 1 ? 'es' : ''} Available</p>
                  <p className="text-text-light-grey text-sm">+10 coins per correct answer</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
          <div className="flex flex-col space-y-2">
            <button className="w-12 h-12 bg-space-black/80 backdrop-blur-sm rounded-full flex items-center justify-center text-electric-cyan hover:bg-electric-cyan/20 transition-all duration-300">
              ↑
            </button>
            <button className="w-12 h-12 bg-space-black/80 backdrop-blur-sm rounded-full flex items-center justify-center text-electric-cyan hover:bg-electric-cyan/20 transition-all duration-300">
              ↓
            </button>
          </div>
        </div>

        <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
          <div className="flex flex-col space-y-2">
            <button className="w-12 h-12 bg-space-black/80 backdrop-blur-sm rounded-full flex items-center justify-center text-electric-cyan hover:bg-electric-cyan/20 transition-all duration-300">
              ←
            </button>
            <button className="w-12 h-12 bg-space-black/80 backdrop-blur-sm rounded-full flex items-center justify-center text-electric-cyan hover:bg-electric-cyan/20 transition-all duration-300">
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationView;
