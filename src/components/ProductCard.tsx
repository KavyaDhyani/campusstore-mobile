/**
 * ProductCard: one reusable product tile in the category screen's 2-column grid.
 * Like CategoryCard, it doesn't decide what ADD does: it calls onAdd with its product.
 */
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { CampusColors } from '@/constants/theme';
import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageWrap}>
        <Image style={styles.image} source={{ uri: product.image }} />
      </View>

      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>

      <View style={styles.footer}>
        <Text style={styles.price}>₹{product.price.toLocaleString('en-IN')}</Text>
        <Pressable
          style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
          onPress={() => onAdd(product)}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}
        >
          <Text style={styles.addButtonText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: CampusColors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CampusColors.border,
    padding: 8,
    boxShadow: '0px 2px 8px rgba(26, 31, 28, 0.06)',
  },
  imageWrap: {
    height: 110,
    borderRadius: 12,
    overflow: 'hidden', // clips the image to the rounded corners
    backgroundColor: CampusColors.sage, // shows if the image fails to load
  },
  image: {
    width: '100%',
    height: '100%',
  },
  name: {
    color: CampusColors.ink,
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 18,
    minHeight: 36, // always 2 lines tall, so cards in a row line up
    marginTop: 10,
    paddingHorizontal: 4,
  },
  quantity: {
    color: CampusColors.muted,
    fontSize: 12,
    marginTop: 2,
    paddingHorizontal: 4,
  },
  // Price on the left, ADD on the right.
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingHorizontal: 4,
    paddingBottom: 2,
  },
  price: {
    color: CampusColors.ink,
    fontSize: 16,
    fontWeight: '800',
  },
  addButton: {
    borderWidth: 1.5,
    borderColor: CampusColors.board,
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: CampusColors.white,
  },
  // Light green fill while the finger is down (the green text stays readable).
  addButtonPressed: {
    backgroundColor: CampusColors.sage,
  },
  addButtonText: {
    color: CampusColors.board,
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
