/**
 * Root layout: the whole app lives inside ONE Stack navigator.
 *
 *   Stack (this file)
 *   ├─ (tabs) ............ the tab navigator: Home + Explore   (no Stack header)
 *   └─ category/[id] ..... one dynamic category screen        (Stack header + back arrow)
 *
 * Opening a category pushes it ON TOP of the tabs, so the tab bar is hidden there
 * and Back pops it off again.
 */
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { CampusColors } from '@/constants/theme';

SplashScreen.preventAutoHideAsync();

// When the app is opened straight on a deep link (e.g. /category/999), put the tabs
// underneath it first, so Back always has a Home screen to return to.
export const unstable_settings = {
  anchor: '(tabs)',
};

// Header look for every Stack screen that shows a header (the category screen).
const stackScreenOptions = {
  headerStyle: { backgroundColor: CampusColors.board },
  headerTintColor: CampusColors.boardText, // back arrow + title colour
  headerTitleStyle: { fontWeight: '700' as const },
  headerShadowVisible: false,
  contentStyle: { backgroundColor: CampusColors.page }, // page colour behind every screen
};

export default function RootLayout() {
  const colorScheme = useColorScheme();


  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <Stack screenOptions={stackScreenOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="category/[id]" />
      </Stack>
    </ThemeProvider>
  );
}
