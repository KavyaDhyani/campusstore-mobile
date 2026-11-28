/**
 * Tabs layout: everything inside the (tabs) folder is a tab (Home + Explore).
 * "(tabs)" is a group, so it doesn't appear in the URL: Home is still "/".
 */
import AppTabs from '@/components/app-tabs';

export default function TabLayout() {
  return <AppTabs />;
}
