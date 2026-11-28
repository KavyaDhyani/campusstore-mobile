# CampusStore

CampusStore is a mobile app for browsing campus essentials: stationery, snacks, study gear, bottles and room essentials. It is a browsing interface only, with no checkout.

It is built with Expo, Expo Router, React Native core components and TypeScript. The app grows over five assignments in this one repository, and each assignment is tagged (`assignment-1` to `assignment-5`).

## Run the app

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS), or press `a` for an Android emulator.

Checks:

```bash
npx expo lint
npx tsc --noEmit
```

## Project structure

```text
src/
  app/
    _layout.tsx        root layout (native tabs)
    index.tsx          Home screen
    explore.tsx        Explore tab
  constants/
    theme.ts           CampusColors palette and spacing
```

## Assignment 1: static home shell

What changed:

- **Home screen** (`src/app/index.tsx`) replaces the Expo starter screen.
- **Safe area:** `SafeAreaView` keeps content clear of the notch and status bar.
- **Header card:** app name, tagline, and a horizontal Flexbox row (`flexDirection: 'row'`) with the campus location pill and opening hours.
- **Search bar:** an uncontrolled `TextInput` with a placeholder.
- **Scrolling:** a `ScrollView` holds the "Shop by Category" title, its intro text and campus note cards, so everything stays readable on small phones.
- **Styles:** all styles are in `StyleSheet.create`. Colours come from the "Chalkboard Green" `CampusColors` palette in `src/constants/theme.ts`.
- **Text rule:** every string is inside a `Text` component, never raw inside a `View`.
- **App config:** the app is locked to light mode and uses a green splash screen.

### Screenshots

| Home | Scrolled |
| --- | --- |
| ![Home screen](docs/screenshots/a1-home.png) | ![Home screen scrolled](docs/screenshots/a1-home-scrolled.png) |
