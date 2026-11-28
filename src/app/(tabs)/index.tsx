/**
 * CampusStore — Home screen.
 * Header card, search bar and the "Shop by Category" section, plus campus notes.
 */
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { BottomTabInset, CampusColors, Spacing } from '@/constants/theme';
import { categories, type Category } from '@/data/categories';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  const router = useRouter();

  const clearSearch = () => {
    setSearchQuery('');
  };

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        // Taps on buttons work even while the keyboard is open
        // (otherwise the first tap only closes the keyboard).
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.headerCard}>
          <Text style={styles.appName}>CampusStore</Text>
          <Text style={styles.tagline}>Ready for your next class?</Text>

          <View style={styles.headerRow}>
            <View style={styles.locationPill}>
              <Text style={styles.locationText} numberOfLines={1}>
                📍 Hostel B, Main Campus
              </Text>
            </View>

            <Text style={styles.hoursText}>Open 8 AM – 11 PM</Text>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchSection}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search pens, snacks, bottles..."
              placeholderTextColor={CampusColors.muted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <Pressable
                style={styles.clearButton}
                onPress={clearSearch}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                hitSlop={8}
              >
                <Text style={styles.clearText}>✕</Text>
              </Pressable>
            )}
          </View>

          {trimmedQuery.length > 0 && (
            <Text style={styles.searchPreview}>
              Searching for:{' '}
              <Text style={styles.searchPreviewQuery}>“{trimmedQuery}”</Text>
            </Text>
          )}
        </View>

        {/* Shop by Category */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <View style={styles.titleUnderline} />
          <Text style={styles.sectionIntro}>
            Everything you need between lectures, labs and late-night study
            sessions.
          </Text>

          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <View key={category.id} style={styles.gridItem}>
                <CategoryCard category={category} onPress={handleCategoryPress} />
              </View>
            ))}
          </View>
        </View>

        {/* Campus notes */}
        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>Today on Campus</Text>
          <Text style={styles.noteText}>
            Fresh stock has arrived! Visit the campus store near the main
            entrance to explore new products.
          </Text>
        </View>

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>Exam Week Updates</Text>
          <Text style={styles.noteText}>
            The library will remain open until 10 PM during exam week. Make
            sure to plan your study sessions!
          </Text>
        </View>

        <View style={styles.noteCard}>
          <Text style={styles.noteTitle}>Order Pickup</Text>
          <Text style={styles.noteText}>
            Collect your orders from the pickup counter near the college
            cafeteria. Keep your order ID ready.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Screen
  safeArea: {
    flex: 1,
    backgroundColor: CampusColors.page,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.five, // keeps the last card above the tab bar
    gap: Spacing.four,
  },

  // Header card
  headerCard: {
    backgroundColor: CampusColors.board,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 20,
    boxShadow: '0px 6px 16px rgba(31, 77, 58, 0.25)',
  },
  appName: {
    color: CampusColors.boardText,
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  tagline: {
    color: CampusColors.sage,
    fontSize: 16,
    fontWeight: '500',
    marginTop: 4,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginTop: 18,
  },
  locationPill: {
    backgroundColor: CampusColors.chalk,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 12,
    flexShrink: 1, // shrinks on narrow phones so the hours stay visible
  },
  locationText: {
    color: CampusColors.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  hoursText: {
    color: CampusColors.sage,
    fontSize: 13,
    fontWeight: '600',
  },

  // Search
  // Groups the search box and the preview line so they sit close together.
  searchSection: {
    gap: 10,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 52,
    paddingHorizontal: 14,
    backgroundColor: CampusColors.white,
    borderWidth: 1.5,
    borderColor: CampusColors.board,
    borderRadius: 14,
  },
  searchIcon: {
    fontSize: 18,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: CampusColors.ink,
    paddingVertical: 0, // removes Android's default vertical padding
  },
  // Small round "✕" button at the right end of the search box.
  clearButton: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: CampusColors.sage,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    color: CampusColors.board,
    fontSize: 12,
    fontWeight: '800',
  },
  // "Searching for: ..." line under the search box.
  searchPreview: {
    color: CampusColors.muted,
    fontSize: 14,
    paddingHorizontal: 4,
  },
  // Highlights the query inside the preview line.
  searchPreviewQuery: {
    color: CampusColors.board,
    fontWeight: '700',
  },

  // Shop by Category
  section: {
    gap: 8,
  },
  sectionTitle: {
    color: CampusColors.ink,
    fontSize: 22,
    fontWeight: '800',
  },
  titleUnderline: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: CampusColors.chalk,
  },
  sectionIntro: {
    color: CampusColors.muted,
    fontSize: 15,
    lineHeight: 22,
  },
  // 2-column grid: items flow left to right and wrap onto the next line.
  // space-between pushes the two 48% items to the edges, leaving a 4% gutter.
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
    marginTop: 8,
  },
  // One grid cell. Two of these (48% + 48%) fit on a row.
  gridItem: {
    width: '48%',
  },

  // Campus notes
  noteCard: {
    backgroundColor: CampusColors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CampusColors.border,
    borderLeftWidth: 5,
    borderLeftColor: CampusColors.board,
    padding: 16,
    gap: 6,
  },
  noteTitle: {
    color: CampusColors.ink,
    fontSize: 16,
    fontWeight: '700',
  },
  noteText: {
    color: CampusColors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
});
