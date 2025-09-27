import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import ImageZoom from 'react-native-image-pan-zoom';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Map image from local assets (uploaded map). Place your file at assets/campus_map.jpeg
const MAP_IMAGE = require('../../assets/campus_map.jpeg');

// Define the base size to match your map image's pixel size for accurate pin placement
// Provided image is ~1024x682
const IMAGE_WIDTH = 1024;
const IMAGE_HEIGHT = 682;

// Five exact locations with initial approximate coordinates for the uploaded map layout
// Adjust x,y as needed (units are pixels on a 1024x682 base image)
const PINS = [
  // 🍴 Mess → top-left large building
  { id: 'mess', label: 'Mess', emoji: '🍴', x: 180, y: 160, imageUrl: 'https://drive.google.com/thumbnail?id=1wozZJRfluFliQ5D2LeiI9iDLgr3ltRmm&sz=w2000' },
  // 🏛️ Atrium → small connector beside Mess
  { id: 'atrium', label: 'Atrium', emoji: '🏛️', x: 260, y: 220 },
  // 📚 Library → bottom-left building
  { id: 'library', label: 'Library', emoji: '📚', x: 220, y: 520 },
  // 🎯 Learners Arena → middle-right large hall building
  { id: 'arena', label: 'Learners Arena', emoji: '🎯', x: 760, y: 400 },
  // ☕ Chai Adda → top-right side, above Learners Arena
  { id: 'chai', label: 'Chai Adda', emoji: '☕', x: 780, y: 260 },
];

export default function CampusMapScreen({ navigation }) {
  const zoomRef = useRef(null);
  const [showCoords, setShowCoords] = useState(false);
  const [lastTap, setLastTap] = useState(null); // {x,y}
  const [centerMode, setCenterMode] = useState(true);

  const handlePinPress = (pin) => {
    navigation.navigate('Location', { location: pin.label, imageUrl: pin.imageUrl });
  };

  return (
    <View style={styles.container}>
      <ImageZoom
        ref={zoomRef}
        cropWidth={screenWidth}
        cropHeight={screenHeight}
        imageWidth={IMAGE_WIDTH}
        imageHeight={IMAGE_HEIGHT}
        minScale={1}
        maxScale={4}
        enableCenterFocus
        pinchToZoom
        enableDoubleClickZoom
        swipeDownThreshold={1000}
        style={styles.zoom}
      >
        <View
          style={{ width: IMAGE_WIDTH, height: IMAGE_HEIGHT, position: 'relative' }}
          onStartShouldSetResponder={() => showCoords}
          onResponderRelease={(e) => {
            if (!showCoords) return;
            const { locationX, locationY } = e.nativeEvent;
            setLastTap({ x: Math.round(locationX), y: Math.round(locationY) });
          }}
        >
          <Image source={MAP_IMAGE} style={styles.mapImage} resizeMode="cover" pointerEvents="none" />
          {(centerMode
            ? [
                { ...PINS.find(p => p.id==='mess') || {label:'Mess', emoji:'🍴'}, x: IMAGE_WIDTH/2 - 200, y: IMAGE_HEIGHT/2 - 120 },
                { ...PINS.find(p => p.id==='atrium') || {label:'Atrium', emoji:'🏛️'}, x: IMAGE_WIDTH/2 - 60, y: IMAGE_HEIGHT/2 - 80 },
                { ...PINS.find(p => p.id==='library') || {label:'Library', emoji:'📚'}, x: IMAGE_WIDTH/2 - 220, y: IMAGE_HEIGHT/2 + 80 },
                { ...PINS.find(p => p.id==='arena') || {label:'Learners Arena', emoji:'🎯'}, x: IMAGE_WIDTH/2 + 140, y: IMAGE_HEIGHT/2 + 40 },
                { ...PINS.find(p => p.id==='chai') || {label:'Chai Adda', emoji:'☕'}, x: IMAGE_WIDTH/2 + 160, y: IMAGE_HEIGHT/2 - 140 },
              ]
            : PINS
          ).map((pin) => (
            <TouchableOpacity
              key={pin.id}
              onPress={() => handlePinPress(pin)}
              activeOpacity={0.8}
              style={[styles.pin, { left: pin.x - 22, top: pin.y - 22 }]}
            >
              <View style={styles.pinCircle}>
                <Text style={styles.pinEmoji}>{pin.emoji}</Text>
              </View>
              <Text style={styles.pinLabel}>{pin.label}</Text>
            </TouchableOpacity>
          ))}
          {/* Dev: center test pin to confirm overlay stacking */}
          {showCoords && (
            <View style={[styles.pin, { left: 512 - 22, top: 341 - 22, backgroundColor: 'rgba(0, 153, 255, 0.9)' }]}> 
              <View style={[styles.pinCircle, { backgroundColor: 'rgba(255,255,255,0.9)' }]}>
                <Text style={[styles.pinEmoji, { color: '#0099ff' }]}>📍</Text>
              </View>
              <Text style={[styles.pinLabel, { color: '#fff' }]}>Test</Text>
            </View>
          )}
        </View>
      </ImageZoom>
      {/* Dev tools: coordinate readout + center pins toggle */}
      <View style={styles.coordsToggleWrap}>
        <TouchableOpacity
          onPress={() => setShowCoords((s) => !s)}
          style={[styles.coordsToggle, showCoords && styles.coordsToggleActive]}
        >
          <Text style={styles.coordsToggleText}>{showCoords ? 'Coords: ON' : 'Coords: OFF'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setCenterMode((s) => !s)}
          style={[styles.coordsToggle, { marginTop: 8 }, centerMode && styles.coordsToggleActive]}
        >
          <Text style={styles.coordsToggleText}>{centerMode ? 'Center Pins: ON' : 'Center Pins: OFF'}</Text>
        </TouchableOpacity>
        {showCoords && lastTap && (
          <View style={styles.coordsBadge}>
            <Text style={styles.coordsBadgeText}>{lastTap.x}, {lastTap.y}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  zoom: {
    flex: 1,
  },
  mapImage: {
    width: IMAGE_WIDTH,
    height: IMAGE_HEIGHT,
  },
  pin: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: 'rgba(0,0,0,0.85)',
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#ffffff',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    zIndex: 999,
    elevation: 8,
  },
  pinCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#ff4757',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
    borderWidth: 2,
    borderColor: '#ffffff'
  },
  pinEmoji: {
    fontSize: 18,
    color: '#ffffff',
  },
  pinLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: '#ffffff',
  },
  coordsToggleWrap: {
    position: 'absolute',
    right: 12,
    top: 12,
    alignItems: 'flex-end',
  },
  coordsToggle: {
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
  },
  coordsToggleActive: {
    backgroundColor: 'rgba(0,128,255,0.7)',
  },
  coordsToggleText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  coordsBadge: {
    marginTop: 8,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e5e5',
  },
  coordsBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#111',
  },
});
