# MR Assembly Companion - Expo App

A React Native app built with Expo for Mixed Reality assembly guidance.

## Features

- 📱 Native mobile experience optimized for Expo Go
- 🔄 Step-by-step assembly guidance
- 📊 MR device status monitoring
- ⚙️ Customizable settings
- ✅ Assembly completion tracking

## Getting Started

### Prerequisites

- Node.js installed
- Expo Go app installed on your mobile device ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Open on Android device/emulator
- `npm run ios` - Open on iOS device/simulator (macOS only)
- `npm run web` - Open in web browser

## Project Structure

```
assembly-companion/
├── src/
│   ├── screens/          # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── AssemblyStepScreen.tsx
│   │   ├── MRStatusScreen.tsx
│   │   ├── HelpScreen.tsx
│   │   ├── CompletionScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── navigation/       # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── components/       # Reusable components
│   │   └── ProductCard.tsx
│   └── types/           # TypeScript type definitions
│       └── index.ts
├── App.tsx              # Root component
└── app.json            # Expo configuration

```

## Screens

- **Home**: Browse available assembly products
- **Assembly Step**: Step-by-step assembly instructions with progress tracking
- **MR Status**: Monitor MR device connection and statistics
- **Help**: Getting started guide and troubleshooting
- **Completion**: Assembly completion summary
- **Settings**: Customize app behavior and MR device settings

## Technologies

- React Native
- Expo
- TypeScript
- React Navigation

## Running on Expo Go

This app is fully compatible with Expo Go. Simply:
1. Run `npm start`
2. Scan the QR code with your device
3. The app will open in Expo Go

## Notes

- Optimized for mobile devices
- All UI components are native React Native elements
- No web-specific dependencies
- Ready for Expo Go without ejecting
