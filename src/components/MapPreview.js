import React, { useState, useCallback } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const MapPreview = ({ isDarkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedMarker, setSelectedMarker] = useState(null);

  // Google Maps API key (replace with your actual API key)
  const GOOGLE_MAPS_API_KEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY_HERE';

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
    libraries: ['places']
  });

  // Professional campus locations
  const campusLocations = [
    {
      id: 1,
      name: 'Canteen',
      position: { lat: 12.9716, lng: 77.5946 },
      description: 'Access 360° exploration and dining challenges at the main canteen.',
      type: 'Dining',
      status: 'Available',
      icon: '🍽️',
      color: '#3b82f6',
      has360View: true
    },
    {
      id: 2,
      name: 'Mess Hall',
      position: { lat: 12.9726, lng: 77.5956 },
      description: 'Explore the mess hall with interactive 360° virtual tours.',
      type: 'Dining',
      status: 'Available',
      icon: '🏛️',
      color: '#0ea5e9',
      has360View: true
    },
    {
      id: 3,
      name: 'Hostel Block A',
      position: { lat: 12.9706, lng: 77.5936 },
      description: 'Your residential base for campus exploration and daily challenges.',
      type: 'Residential',
      status: 'Completed',
      icon: '🏠',
      color: '#10b981',
      has360View: true
    },
    {
      id: 4,
      name: 'Library',
      position: { lat: 12.9736, lng: 77.5966 },
      description: 'Knowledge hub with specialized academic challenges and resources.',
      type: 'Academic',
      status: 'Locked',
      icon: '📚',
      color: '#64748b',
      has360View: false
    },
    {
      id: 5,
      name: 'Sports Complex',
      position: { lat: 12.9696, lng: 77.5926 },
      description: 'Physical activity challenges and team-based engagement opportunities.',
      type: 'Recreation',
      status: 'Available',
      icon: '⚽',
      color: '#f59e0b',
      has360View: true
    }
  ];

  const mapContainerStyle = {
    width: '100%',
    height: '500px',
    borderRadius: '12px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
  };

  const center = {
    lat: 12.9716,
    lng: 77.5946
  };

  const options = {
    disableDefaultUI: true,
    zoomControl: true,
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: false,
    styles: isDarkMode ? [
      {
        featureType: 'all',
        elementType: 'geometry',
        stylers: [{ color: '#1e293b' }]
      },
      {
        featureType: 'all',
        elementType: 'labels.text.stroke',
        stylers: [{ color: '#1e293b' }]
      },
      {
        featureType: 'all',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#94a3b8' }]
      },
      {
        featureType: 'administrative.locality',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#f59e0b' }]
      },
      {
        featureType: 'poi',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#f59e0b' }]
      },
      {
        featureType: 'poi.park',
        elementType: 'geometry',
        stylers: [{ color: '#0f172a' }]
      },
      {
        featureType: 'poi.park',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#10b981' }]
      },
      {
        featureType: 'road',
        elementType: 'geometry',
        stylers: [{ color: '#334155' }]
      },
      {
        featureType: 'road',
        elementType: 'geometry.stroke',
        stylers: [{ color: '#1e293b' }]
      },
      {
        featureType: 'road',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#cbd5e1' }]
      },
      {
        featureType: 'road.highway',
        elementType: 'geometry',
        stylers: [{ color: '#475569' }]
      },
      {
        featureType: 'road.highway',
        elementType: 'geometry.stroke',
        stylers: [{ color: '#0f172a' }]
      },
      {
        featureType: 'road.highway',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#f59e0b' }]
      },
      {
        featureType: 'transit',
        elementType: 'geometry',
        stylers: [{ color: '#1e293b' }]
      },
      {
        featureType: 'transit.station',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#f59e0b' }]
      },
      {
        featureType: 'water',
        elementType: 'geometry',
        stylers: [{ color: '#0f172a' }]
      },
      {
        featureType: 'water',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#64748b' }]
      },
      {
        featureType: 'water',
        elementType: 'labels.text.stroke',
        stylers: [{ color: '#0f172a' }]
      }
    ] : []
  };

  const onLoad = useCallback((map) => {
    // Map loaded callback
  }, []);

  const onUnmount = useCallback((map) => {
    // Map unmount callback
  }, []);

  const handleMarkerClick = (location) => {
    setSelectedMarker(location);
  };

  const handleInfoWindowClose = () => {
    setSelectedMarker(null);
  };

  // Removed unused function to fix linting warning

  const getStatusBg = (status) => {
    switch (status) {
      case 'Available': return 'bg-corp-success';
      case 'Completed': return 'bg-corp-gold';
      case 'Locked': return 'bg-corp-gray-500';
      default: return 'bg-corp-blue';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="map-preview" className={`section-padding ${isDarkMode ? 'bg-corp-gray-800' : 'bg-white'}`}>
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-12"
        >
          <motion.h2
            variants={itemVariants}
            className={`text-4xl sm:text-5xl font-bold mb-6 ${
              isDarkMode ? 'text-white' : 'text-corp-gray-900'
            }`}
            style={{ fontFamily: 'Lato, sans-serif' }}
          >
            Interactive{' '}
            <span className="text-gradient bg-gradient-to-r from-corp-blue to-corp-accent bg-clip-text text-transparent">
              Campus Map
            </span>
          </motion.h2>
          
          <motion.p
            variants={itemVariants}
            className={`text-xl max-w-3xl mx-auto ${
              isDarkMode ? 'text-corp-gray-300' : 'text-corp-gray-600'
            }`}
          >
            Navigate through key campus locations and access professional 360° exploration features.
          </motion.p>
        </motion.div>

        {/* Map Container */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative mb-12"
        >
          {isLoaded ? (
            <div className="relative">
              <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={center}
                zoom={16}
                onLoad={onLoad}
                onUnmount={onUnmount}
                options={options}
              >
                {campusLocations.map((location) => (
                  <Marker
                    key={location.id}
                    position={location.position}
                    onClick={() => handleMarkerClick(location)}
                    icon={{
                      url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
                        <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="20" cy="20" r="18" fill="${location.color}" stroke="white" stroke-width="2"/>
                          <text x="20" y="26" text-anchor="middle" font-size="16" fill="white">${location.icon}</text>
                          ${location.has360View ? '<circle cx="30" cy="10" r="8" fill="#f59e0b" stroke="white" stroke-width="2"/><text x="30" y="14" text-anchor="middle" font-size="8" fill="white" font-weight="bold">360°</text>' : ''}
                        </svg>
                      `)}`,
                      scaledSize: new window.google.maps.Size(40, 40),
                      anchor: new window.google.maps.Point(20, 20)
                    }}
                  />
                ))}

                {selectedMarker && (
                  <InfoWindow
                    position={selectedMarker.position}
                    onCloseClick={handleInfoWindowClose}
                  >
                    <div className="p-4 max-w-xs">
                      <div className="flex items-center mb-3">
                        <span className="text-2xl mr-3">{selectedMarker.icon}</span>
                        <div>
                          <h3 className="font-bold text-lg text-corp-gray-900">{selectedMarker.name}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold text-white ${getStatusBg(selectedMarker.status)}`}>
                            {selectedMarker.status}
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-corp-gray-600 text-sm mb-3">{selectedMarker.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-corp-gray-500">{selectedMarker.type}</span>
                        {selectedMarker.has360View && (
                          <div className="flex items-center text-corp-blue text-sm font-semibold">
                            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                            </svg>
                            Access 360° Exploration
                          </div>
                        )}
                      </div>
                    </div>
                  </InfoWindow>
                )}
              </GoogleMap>

              {/* Professional Map Overlay */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg">
                <div className="flex items-center text-sm font-semibold text-corp-gray-700">
                  <div className="w-3 h-3 bg-corp-blue rounded-full mr-2"></div>
                  Interactive Preview
                </div>
              </div>
            </div>
          ) : (
            <div className={`w-full h-96 rounded-xl flex items-center justify-center ${
              isDarkMode ? 'bg-corp-gray-700' : 'bg-corp-gray-200'
            }`}>
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-corp-blue border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className={`text-lg font-semibold ${
                  isDarkMode ? 'text-white' : 'text-corp-gray-700'
                }`}>
                  Loading Campus Map...
                </p>
                <p className={`text-sm ${
                  isDarkMode ? 'text-corp-gray-300' : 'text-corp-gray-500'
                }`}>
                  {GOOGLE_MAPS_API_KEY === 'YOUR_API_KEY_HERE' 
                    ? 'Add your Google Maps API key to see the interactive map'
                    : 'Preparing your campus exploration...'
                  }
                </p>
              </div>
            </div>
          )}
        </motion.div>

        {/* Location Cards */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {campusLocations.map((location) => (
            <motion.div
              key={location.id}
              whileHover={{ scale: 1.02, y: -2 }}
              className={`professional-card cursor-pointer ${
                isDarkMode ? 'bg-corp-gray-800' : 'bg-white'
              }`}
              onClick={() => handleMarkerClick(location)}
            >
              <div className="flex items-start space-x-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl shadow-lg"
                  style={{ backgroundColor: location.color }}
                >
                  {location.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={`font-bold ${
                      isDarkMode ? 'text-white' : 'text-corp-gray-900'
                    }`}>
                      {location.name}
                    </h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold text-white ${getStatusBg(location.status)}`}>
                      {location.status}
                    </span>
                  </div>
                  <p className={`text-sm ${
                    isDarkMode ? 'text-corp-gray-300' : 'text-corp-gray-600'
                  }`}>
                    {location.description}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <span className={`text-xs ${
                      isDarkMode ? 'text-corp-gray-400' : 'text-corp-gray-500'
                    }`}>
                      {location.type}
                    </span>
                    {location.has360View && (
                      <div className="flex items-center text-corp-blue text-xs font-semibold">
                        <span className="mr-1">360°</span>
                        Available
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Professional CTA */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-professional"
          >
            Explore Campus Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default MapPreview;