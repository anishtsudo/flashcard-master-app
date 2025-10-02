# Troubleshooting Guide

## "Too Many Open Files" Error (EMFILE)

This is a common macOS issue. Here are solutions:

### Quick Fix #1: Use Tunnel Mode

```bash
npm start -- --tunnel
```

This reduces the number of files being watched.

### Quick Fix #2: Try Web Version First

```bash
npm start -- --web
```

This opens the app in your browser - great for quick testing!

### Quick Fix #3: Increase File Limit

Run these commands in your terminal:

```bash
# Increase limit for current session
ulimit -n 4096

# Then start normally
npm start
```

### Permanent Fix (Optional)

Create/edit `~/.zshrc` and add:

```bash
ulimit -n 4096
```

Then restart your terminal.

## Expo Go Not Connecting

### Solution 1: Use Tunnel Mode
```bash
npm start -- --tunnel
```

### Solution 2: Ensure Same WiFi Network
- Your phone and computer must be on the same WiFi
- Disable VPN if active
- Check firewall settings

### Solution 3: Use LAN URL
When the QR code appears, try the "LAN" option instead of "Tunnel"

## Version Mismatch Errors

If you see dependency warnings:

```bash
npx expo install --fix
```

Or install specific version:

```bash
npm install react-native@0.72.10
```

## App Crashes on Expo Go

1. Close Expo Go completely
2. Clear Expo cache:
   ```bash
   npm start -- --clear
   ```
3. Reopen Expo Go and scan QR code

## Alternative Testing Methods

### Option 1: Web Browser (Easiest)
```bash
npm start
# Press 'w' when prompted
```

### Option 2: iOS Simulator (Mac only)
```bash
npm run ios
```

### Option 3: Android (if you have Android Studio)
```bash
npm run android
```

## Still Having Issues?

Try these in order:

1. **Clean install:**
   ```bash
   rm -rf node_modules
   npm install --cache /tmp/npm-cache
   ```

2. **Clear Expo cache:**
   ```bash
   npm start -- --clear
   ```

3. **Restart everything:**
   - Close terminal
   - Close Expo Go
   - Restart computer (if needed)
   - Try again

## npm Permission Errors

If you see EACCES errors, use:

```bash
npm install --cache /tmp/npm-cache
```

This uses a temporary cache directory you have permission to write to.

## Best Testing Method for Quick Preview

**Recommended: Use Web Version**

```bash
cd flashcard-app
npm start -- --web
```

This avoids file watching issues and opens directly in your browser!

## Contact

If nothing works, check:
- Expo documentation: https://docs.expo.dev/
- Your Node.js version: `node --version` (should be 14+)
- Your npm version: `npm --version`

