# CampusQuest Mobile (Expo)

A minimal Expo React Native app with navigation, a zoomable campus map with pins, a 360° location view with hotspots, and a placeholder quiz screen.

## Features
- Stack navigation via `@react-navigation/native-stack`.
- `CampusMapScreen` with zoom/pan using `react-native-image-pan-zoom` and tappable pins that scale/move with the map.
- `LocationScreen` with a 360° panorama displayed via a WebView running Pannellum.
- `QuizScreen` with a basic multiple-choice placeholder.

## Folder Structure
- `src/App.js`
- `src/screens/CampusMapScreen.js`
- `src/screens/LocationScreen.js`
- `src/screens/QuizScreen.js`
- `index.js`
- `app.json`
- `babel.config.js`
- `package.json`

## Getting Started
1. Install dependencies:
   ```bash
   cd "CampusQuestMobile"
   npm install
   ```
2. Start the Expo dev server:
   ```bash
   npm start
   ```
3. Open in Expo Go (iOS/Android) by scanning the QR code, or run on a simulator.

## Notes on 360° Viewer
- This project uses a WebView + Pannellum approach so it works in Expo Go with no native build.
- If you prefer using `react-native-panorama-view` as requested, you must use an Expo Dev Build (or bare React Native) because it’s a native module:
  ```bash
  npx expo prebuild
  npx expo run:ios   # or run:android
  ```
  Then replace the `WebView` implementation in `LocationScreen` with `react-native-panorama-view`.

## Customization
- Replace the map image in `CampusMapScreen.js` by setting:
  ```js
  const MAP_IMAGE = require('./assets/campus_map.png');
  ```
  and put your image at `CampusQuestMobile/assets/campus_map.png`.
- Adjust base image size constants `IMAGE_WIDTH` and `IMAGE_HEIGHT` to match your map image for correct pin positioning.
- Update pins and coordinates in `PINS` inside `CampusMapScreen.js`.
- Update the 360° panorama URL in `LocationScreen.js` to your asset or hosted equirectangular image.
- Edit hotspot positions in `LocationScreen.js` (`HOTSPOTS` array). These are approximate overlay positions.

## Dependencies
- `@react-navigation/native`
- `@react-navigation/native-stack`
- `react-native-gesture-handler`
- `react-native-reanimated`
- `react-native-screens`
- `react-native-safe-area-context`
- `react-native-webview`
- `react-native-image-pan-zoom`

`react-native-reanimated` requires the Babel plugin configured in `babel.config.js` (already set) and should be the last plugin.

## License
MIT
