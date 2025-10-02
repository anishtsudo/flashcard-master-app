# FlashCard Master

A beautiful, feature-rich flashcard app for iOS built with React Native and Expo. Study smarter with spaced repetition algorithm and track your progress.

## Features

- 📚 **Create Custom Decks** - Organize your flashcards into color-coded decks
- 🃏 **Flashcard Management** - Easy CRUD operations for flashcards
- 🧠 **Spaced Repetition** - Uses SM-2 algorithm for optimal learning
- 📊 **Progress Tracking** - View detailed statistics on your study sessions
- 🎨 **Beautiful UI** - Modern, intuitive interface with smooth animations
- 💾 **Offline Storage** - All data stored locally using AsyncStorage
- 📱 **iOS Optimized** - Ready for App Store deployment

## Screenshots

(Add your screenshots here after running the app)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for Mac) or physical iOS device with Expo Go app

### Installation

1. Navigate to the flashcard-app directory:
```bash
cd flashcard-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on iOS:
```bash
npm run ios
```

Or scan the QR code with your iPhone using the Expo Go app.

## Building for App Store

### Step 1: Create an Apple Developer Account

1. Sign up at https://developer.apple.com
2. Pay the $99/year enrollment fee

### Step 2: Configure Your App

1. Update `app.json` with your bundle identifier:
```json
"ios": {
  "bundleIdentifier": "com.yourname.flashcardmaster"
}
```

2. Update app name and other details in `app.json`

### Step 3: Create App Icons and Splash Screen

You need to create the following assets:

- **Icon** (1024x1024px): `assets/icon.png`
- **Splash Screen** (2048x2048px): `assets/splash.png`
- **Adaptive Icon** (1024x1024px): `assets/adaptive-icon.png`
- **Favicon** (48x48px): `assets/favicon.png`

Tips:
- Use simple, recognizable designs
- Follow Apple's Human Interface Guidelines
- Test on various device sizes

### Step 4: Build with EAS (Expo Application Services)

1. Install EAS CLI:
```bash
npm install -g eas-cli
```

2. Login to your Expo account:
```bash
eas login
```

3. Configure the build:
```bash
eas build:configure
```

4. Build for iOS:
```bash
eas build --platform ios
```

This will create an `.ipa` file that you can submit to the App Store.

### Step 5: Submit to App Store

1. Download your `.ipa` file from the Expo dashboard
2. Open Xcode and go to Window > Organizer
3. Upload your build to App Store Connect
4. Fill in all required metadata:
   - App name
   - Description
   - Keywords
   - Screenshots (required for various device sizes)
   - Privacy policy URL
   - Support URL
   - Category
   - Age rating

5. Submit for review

**Important**: Apple review process typically takes 1-3 days. Make sure your app:
- Works as described
- Doesn't crash
- Has a clear purpose
- Follows App Store Review Guidelines

## Alternative: Using Expo's Managed Workflow

If you don't want to manage the build process yourself:

```bash
expo build:ios
```

Follow the prompts to let Expo handle the build for you.

## Project Structure

```
flashcard-app/
├── App.tsx                 # Main app entry point
├── app.json               # Expo configuration
├── src/
│   ├── navigation/        # Navigation setup
│   ├── screens/          # All app screens
│   ├── services/         # Storage & data services
│   ├── types/            # TypeScript types
│   └── utils/            # Utility functions (spaced repetition)
└── assets/               # Images and app assets
```

## Technologies Used

- **React Native** - Mobile app framework
- **Expo** - Development and build tooling
- **TypeScript** - Type safety
- **React Navigation** - Navigation library
- **AsyncStorage** - Local data persistence
- **Expo Haptics** - Tactile feedback

## Spaced Repetition Algorithm

The app uses the SuperMemo 2 (SM-2) algorithm for spaced repetition:

- Cards are reviewed at increasing intervals
- Difficulty ratings affect future review scheduling
- Optimal for long-term memory retention

## Future Enhancements

- [ ] Export/Import deck functionality
- [ ] Share decks with other users
- [ ] Image support on flashcards
- [ ] Audio pronunciation
- [ ] Multiple study modes (multiple choice, typing)
- [ ] Dark mode support
- [ ] Cloud sync
- [ ] Achievement badges
- [ ] Daily streaks

## Support

For issues or questions, please open an issue on GitHub or contact support.

## License

MIT License - feel free to use this project for your own learning or as a template for your app.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using React Native and Expo

