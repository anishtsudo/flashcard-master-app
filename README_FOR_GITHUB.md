# 🎴 FlashCard Master

> A beautiful, feature-rich flashcard app for iOS built with React Native and Expo. Study smarter with spaced repetition!

[![React Native](https://img.shields.io/badge/React%20Native-0.72-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-49.0-000020.svg)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.1-blue.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## ✨ Features

- 📚 **Create Custom Decks** - Organize flashcards into color-coded decks
- 🃏 **Smart Flashcards** - Easy create, edit, and delete operations
- 🧠 **Spaced Repetition** - Uses SM-2 algorithm for optimal learning
- 📊 **Progress Tracking** - Detailed statistics on your study sessions
- 🎨 **Beautiful UI** - Modern, intuitive interface with smooth animations
- 💾 **Offline First** - All data stored locally, no internet required
- 📱 **iOS Ready** - Can be deployed to the App Store

## 🚀 Quick Start

### Prerequisites

- Node.js 14+ 
- npm or yarn
- Expo Go app (for mobile testing)
- Xcode (for iOS Simulator, Mac only)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/flashcard-master-app.git
cd flashcard-master-app

# Install dependencies
npm install

# Start the development server
npm start
```

### Running the App

**Option 1: On Your Phone**
1. Install [Expo Go](https://expo.dev/client) from App Store
2. Scan the QR code with your camera
3. The app opens in Expo Go!

**Option 2: iOS Simulator (Mac)**
```bash
npm run ios
```

**Option 3: Web Browser**
```bash
npm start -- --web
```

## 📱 Screenshots

<img src="screenshots/home.png" width="200" alt="Home Screen" /> <img src="screenshots/study.png" width="200" alt="Study Mode" /> <img src="screenshots/stats.png" width="200" alt="Statistics" />

*(Add screenshots to a /screenshots folder)*

## 🏗️ Tech Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - Development and build tooling
- **TypeScript** - Type safety and better DX
- **React Navigation** - Smooth navigation
- **AsyncStorage** - Local data persistence
- **Expo Haptics** - Tactile feedback

## 📖 How It Works

### Spaced Repetition Algorithm

The app uses the **SuperMemo 2 (SM-2)** algorithm:
- Cards you know well appear less frequently
- Difficult cards appear more often
- Optimizes long-term memory retention

### Study Flow

1. Create a deck (e.g., "Spanish Vocabulary")
2. Add flashcards with questions and answers
3. Tap "Study Now" to begin
4. Flip cards and rate difficulty:
   - 😰 **Hard** - See it again soon
   - 🤔 **Good** - Normal progression
   - 🎉 **Easy** - Schedule for later
5. Track your progress in the Stats tab

## 📂 Project Structure

```
flashcard-app/
├── src/
│   ├── screens/           # All app screens
│   ├── navigation/        # Navigation setup
│   ├── services/          # Data storage
│   ├── utils/             # Spaced repetition algorithm
│   └── types/             # TypeScript definitions
├── App.tsx                # App entry point
├── app.json              # Expo configuration
└── package.json          # Dependencies
```

## 🚢 Deploy to App Store

Want to publish this to the Apple App Store?

1. Get an [Apple Developer account](https://developer.apple.com) ($99/year)
2. Follow our comprehensive guide: [APP_STORE_GUIDE.md](APP_STORE_GUIDE.md)
3. Build with EAS: `eas build --platform ios`
4. Submit via App Store Connect

Full instructions included in the repository!

## 🎨 Customization

Make it your own:

```typescript
// Change primary color (search & replace #6366f1)
// In any screen file:
backgroundColor: '#YOUR_COLOR'

// Update app name
// In app.json:
"name": "Your App Name"

// Add more features
// See our enhancement ideas in PROJECT_SUMMARY.md
```

## 🐛 Troubleshooting

Having issues? Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

Common issues:
- "Too many open files" → `ulimit -n 4096`
- Version mismatch → `npx expo install --fix`
- Expo Go won't connect → Use tunnel mode: `npm start -- --tunnel`

## 📄 License

MIT License - feel free to use this project for learning, portfolio, or commercial purposes!

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 🌟 Show Your Support

If you found this helpful:
- ⭐ Star this repository
- 🍴 Fork it for your own projects
- 📢 Share it with others
- 💬 Provide feedback

## 👤 Author

**Your Name**
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- Portfolio: [your-website.com](https://your-website.com)

## 🙏 Acknowledgments

- Built with [Expo](https://expo.dev)
- Inspired by spaced repetition research
- SM-2 algorithm by Piotr Woźniak

---

**Ready to study smarter?** Clone this repo and start building your flashcard collection today! 🚀

