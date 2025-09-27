import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { WebView } from 'react-native-webview';

// Simple Pannellum-based HTML to render 360 image inside WebView (works in Expo Go)
const getPanoramaHTML = (imageUrl) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css" />
  <style>
    html, body, #panorama { margin: 0; padding: 0; height: 100%; background: #fff; }
  </style>
</head>
<body>
  <div id="panorama"></div>
  <script src="https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js"></script>
  <script>
    pannellum.viewer('panorama', {
      type: 'equirectangular',
      panorama: '${imageUrl}',
      autoLoad: true,
      showControls: true,
      compass: false,
    });
  </script>
</body>
</html>
`;

const HOTSPOTS = [
  { id: 'mess', label: 'Mess', top: '60%', left: '45%' },
  { id: 'atrium', label: 'Atrium', top: '50%', left: '55%' },
  { id: 'library', label: 'Library', top: '40%', left: '35%' },
  { id: 'arena', label: 'Learners Arena', top: '70%', left: '65%' },
];

export default function LocationScreen({ route, navigation }) {
  const name = route?.params?.location || route?.params?.name || 'Location';
  const providedImageUrl = route?.params?.imageUrl; // if provided for specific spots like Mess
  const providedImageAsset = route?.params?.imageAsset; // local require(...) asset
  const imageUrl = providedImageUrl || 'https://images.unsplash.com/photo-1529336953121-ad5a0d43d0d2?q=80&w=2400&auto=format&fit=crop'; // fallback 360°

  const handleHotspotPress = (spot) => {
    navigation.navigate('Quiz', { spot });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{name}</Text>
      <View style={styles.viewerContainer}>
        {providedImageAsset ? (
          // Render local asset for spots like Mess if provided
          <Image source={providedImageAsset} style={[StyleSheet.absoluteFill, { resizeMode: 'cover' }]} />
        ) : providedImageUrl ? (
          // Render provided remote image URL as flat image
          <Image source={{ uri: providedImageUrl }} style={[StyleSheet.absoluteFill, { resizeMode: 'cover' }]} />
        ) : (
          // Default: 360° panorama via WebView (works in Expo Go)
          <WebView originWhitelist={["*"]} source={{ html: getPanoramaHTML(imageUrl) }} style={StyleSheet.absoluteFill} />
        )}
        {/* Overlay approximate hotspots */}
        {HOTSPOTS.map((h) => (
          <TouchableOpacity
            key={h.id}
            onPress={() => handleHotspotPress(h.label)}
            activeOpacity={0.8}
            style={[styles.hotspot, { top: h.top, left: h.left }]}
          >
            <Text style={styles.hotspotDot}>🔴</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    paddingVertical: 10,
    color: '#111',
  },
  viewerContainer: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#fff',
  },
  hotspot: {
    position: 'absolute',
    transform: [{ translateX: -12 }, { translateY: -12 }],
  },
  hotspotDot: {
    fontSize: 18,
  },
});
