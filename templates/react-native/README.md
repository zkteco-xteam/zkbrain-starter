# ZKBrain React Native (TypeScript) Cross-Platform Starter

> Cross-platform Android & iOS starter bridging the official commercial ZKBrain native SDK (`@zkteco/react-native-zkbrain-sdk` -> Android AAR & iOS XCFramework) with a 5-Tab BCI console.

---

## Key Features

1. **1:1 Native SDK Bridge (`@zkteco/react-native-zkbrain-sdk`)**:
   - **Android**: Kotlin `ZKBrainRnModule` + `ZKBrainRnCore` bridging `zkbrain-android-1.2.1.aar` with 33ms batched Raw EEG streaming.
   - **iOS**: Swift/Objective-C `ZKBrainRn` (`RCTEventEmitter`) bridging `zkbrain_parser.xcframework` via CocoaPods (`react-native-zkbrain-sdk.podspec`).
2. **5-Tab Full Console**:
   - **Device**: BLE scan/connect, 12-metric EEG grid, 12-metric chart toggles, ASCII command console;
   - **Waveform**: Real-time Raw EEG oscilloscope, 12-metric trend polylines, band power spectrum & 6-axis MEMS attitude;
   - **Record**: Local EEG archive recording (`ZKBrainRecordManager`);
   - **OTA / Stress**: Nordic DFU / JL OTA firmware upgrade & multi-round connection stability stress test;
   - **Diagnostics**: SDK self-check & diagnostic archive export.
3. **Android 12+ & iOS Runtime BLE Permissions**:
   - Automatic `PermissionsAndroid` request for `BLUETOOTH_SCAN`, `BLUETOOTH_CONNECT`, and `ACCESS_FINE_LOCATION`;
   - `AndroidManifest.xml` pre-configured with BLE permissions & feature declarations.

---

## Quickstart

### 1. Install JS Dependencies & Typecheck

```bash
npm install
npm run typecheck
```

### 2. Run on Android

```bash
# Ensure Android SDK is configured (ANDROID_HOME or android/local.properties)
npm run android
```

Or build APK directly via Gradle:

```bash
cd android
./gradlew assembleDebug
```

### 3. Run on iOS (macOS + Xcode)

Place the official `zkbrain_parser.xcframework` into `packages/react-native-zkbrain-sdk/ios/Frameworks/zkbrain_parser.xcframework`, then run:

```bash
cd ios && pod install && cd ..
npm run ios
```
