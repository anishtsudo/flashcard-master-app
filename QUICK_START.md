# Quick Start Guide

Get your flashcard app running in under 5 minutes!

## Step 1: Install Dependencies

```bash
cd flashcard-app
npm install
```

## Step 2: Start Development Server

```bash
npm start
```

This will open Expo DevTools in your browser.

## Step 3: Run on Your Device

### Option A: Physical iPhone/iPad

1. Install "Expo Go" from the App Store
2. Scan the QR code shown in the terminal with your camera
3. The app will open in Expo Go

### Option B: iOS Simulator (Mac only)

```bash
npm run ios
```

This will launch the iOS Simulator automatically.

## First Time Using the App

1. **Create a Deck**: Tap the "+" button on the home screen
2. **Add Cards**: Open your deck and tap "+ Add Card"
3. **Study**: Tap "Study Now" to begin learning
4. **Track Progress**: Check the Stats tab to see your progress

## Common Issues

### "Expo CLI not found"

```bash
npm install -g expo-cli
```

### "Unable to resolve module"

```bash
rm -rf node_modules
npm install
```

### Simulator won't open

Make sure Xcode is installed:
```bash
xcode-select --install
```

## Next Steps

- Read `README.md` for full documentation
- Read `APP_STORE_GUIDE.md` for deployment instructions
- Create your app icons in the `assets/` directory
- Customize the app colors in the screen components

## Development Tips

### Hot Reloading

The app supports hot reloading - just save your files and see changes instantly!

### Debugging

- Shake your device to open the developer menu
- Press `j` in the terminal to open React DevTools
- Press `m` in the terminal to toggle menu

### Project Structure

```
src/
├── screens/          # All app screens
│   ├── HomeScreen.tsx
│   ├── DeckDetailScreen.tsx
│   ├── AddEditDeckScreen.tsx
│   ├── AddEditCardScreen.tsx
│   ├── StudyScreen.tsx
│   └── StatsScreen.tsx
├── navigation/       # Navigation setup
├── services/        # Storage logic
├── utils/           # Spaced repetition algorithm
└── types/           # TypeScript definitions
```

## Customization Ideas

1. **Change Colors**: Edit the color values in each screen's stylesheet
2. **Add More Stats**: Extend the StatsScreen with graphs
3. **New Features**: Add images to flashcards, audio pronunciation, etc.
4. **Themes**: Implement dark mode

## Need Help?

- Check the README.md for detailed information
- Review the code comments
- Visit Expo documentation: https://docs.expo.dev

Happy coding! 🚀

