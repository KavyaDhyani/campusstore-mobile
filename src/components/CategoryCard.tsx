/**
 * CategoryCard: one reusable tile in the Home "Shop by Category" grid.
 * It calls onPress with its own category; the parent screen decides what happens.
 */
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { CampusColors } from '@/constants/theme';
import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={category.name}
    >
      <View style={styles.imageWrap}>
        <Image style={styles.image} source={{ uri: category.image }} />
      </View>

      <View style={styles.nameRow}>
        <Text style={styles.name} numberOfLines={1}>
          {category.name}
        </Text>
        <Text style={styles.arrow}>›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: CampusColors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: CampusColors.border,
    padding: 8,
    boxShadow: '0px 2px 8px rgba(26, 31, 28, 0.06)',
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  imageWrap: {
    height: 104,
    borderRadius: 12,
    overflow: 'hidden', // clips the image to the rounded corners
    backgroundColor: CampusColors.sage, // shows if the image fails to load
  },
  image: {
    width: '100%',
    height: '100%',
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 6,
    paddingTop: 10,
    paddingBottom: 4,
  },
  name: {
    flexShrink: 1, // long names truncate instead of pushing the arrow out
    color: CampusColors.ink,
    fontSize: 15,
    fontWeight: '700',
  },
  arrow: {
    color: CampusColors.board,
    fontSize: 20,
    fontWeight: '700',
  },
});
