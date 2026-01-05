# Quick Start Guide

## Running the App in Expo Go

The app is now ready to run! Follow these steps:

### 1. Start the Development Server
The server is already running. You should see a QR code in the terminal.

### 2. Install Expo Go on Your Phone
- **iOS**: Download from [App Store](https://apps.apple.com/app/expo-go/id982107779)
- **Android**: Download from [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

### 3. Open the App
- **iOS**: Open Camera app and scan the QR code
- **Android**: Open Expo Go app and scan the QR code

### 4. App Features
Once opened, you'll see:
- **Home Screen**: Browse 4 assembly products (Engine, Gearbox, Pump, Motor)
- **Assembly Steps**: Step-by-step guidance with progress tracking
- **MR Status**: Device connection and statistics
- **Help**: User guide and troubleshooting
- **Settings**: Customize app behavior
- **Completion**: Summary after finishing assembly

## Troubleshooting

### Can't connect?
1. Make sure your phone and computer are on the same WiFi network
2. Check if firewall is blocking port 8081
3. Try restarting the Expo server: Press `Ctrl+C` then run `npm start` again

### App not loading?
1. Clear Expo Go cache (shake device → Dev Menu → Reload)
2. Update Expo Go to the latest version

## Development Commands

From the terminal, you can press:
- `r` - Reload the app
- `m` - Toggle dev menu
- `j` - Open debugger
- `Ctrl+C` - Stop the server

## Next Steps

The app is fully functional and ready for Expo Go! You can now:
1. Test on your physical device via Expo Go
2. Modify screens in `src/screens/`
3. Add more features as needed
4. Customize styles and colors

Enjoy your MR Assembly Companion app! 🎉
