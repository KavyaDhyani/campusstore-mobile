/**
 * Category screen: ONE dynamic route for every category.
 * [id] in the file name means /category/stationery gives id = 'stationery'.
 * Unknown ids (e.g. /category/999) show a "Category not found" view instead.
 */
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { CampusColors, Spacing } from '@/constants/theme';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const category = categories.find((item) => item.id === id);
  const title = category?.name ?? 'Category';

  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} can be added once the cart is ready.`);
  };

  if (!category) {
    return (
      <>
        <Stack.Screen options={{ title }} />

        <SafeAreaView edges={['bottom']} style={styles.safeArea}>
          <View style={styles.notFound}>
            <Text style={styles.notFoundEmoji}>🧭</Text>
            <Text style={styles.notFoundTitle}>Category not found</Text>
            <Text style={styles.notFoundText}>
              We couldn’t find a category with ID “{id}”.
            </Text>
            <Pressable
              style={styles.backButton}
              onPress={() => router.back()}
              accessibilityRole="button"
            >
              <Text style={styles.backButtonText}>Back to Home</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title }} />

      <SafeAreaView edges={['bottom']} style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.heroCard}>
            <Image style={styles.heroImage} source={{ uri: category.image }} />
          </View>

          <View style={styles.titleBlock}>
            <Text style={styles.kicker}>Category</Text>
            <Text style={styles.title}>{category.name}</Text>
            <View style={styles.idChip}>
              <Text style={styles.idChipText}>ID: {category.id}</Text>
            </View>
          </View>

          <View style={styles.productsSection}>
            <View style={styles.productsHeader}>
              <Text style={styles.productsTitle}>Products</Text>
              <Text style={styles.productsCount}>{categoryProducts.length} items</Text>
            </View>

            <View style={styles.productGrid}>
              {categoryProducts.map((product) => (
                <View key={product.id} style={styles.productGridItem}>
                  <ProductCard product={product} onAdd={handleAdd} />
                </View>
              ))}
            </View>
          </View>

          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
          >
            <Text style={styles.backButtonText}>Back to Home</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: CampusColors.page,
  },
  content: {
    padding: 20,
    paddingBottom: Spacing.five,
    gap: Spacing.four,
  },

  // Found: hero image
  heroCard: {
    borderRadius: 20,
    overflow: 'hidden', // clips the image to the rounded corners
    backgroundColor: CampusColors.sage, // shows if the image fails to load
    boxShadow: '0px 6px 16px rgba(31, 77, 58, 0.18)',
  },
  heroImage: {
    width: '100%',
    height: 190,
  },

  // Found: title block
  titleBlock: {
    gap: 6,
    alignItems: 'flex-start', // keeps the ID chip only as wide as its text
  },
  kicker: {
    textTransform: 'uppercase',
    color: CampusColors.muted,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  title: {
    color: CampusColors.ink,
    fontSize: 28,
    fontWeight: '800',
  },
  idChip: {
    backgroundColor: CampusColors.chalk,
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginTop: 2,
  },
  idChipText: {
    color: CampusColors.ink,
    fontSize: 12,
    fontWeight: '700',
  },


  // Products
  productsSection: {
    gap: 12,
  },
  // "Products" on the left, the item count on the right.
  productsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  productsTitle: {
    color: CampusColors.ink,
    fontSize: 20,
    fontWeight: '800',
  },
  productsCount: {
    color: CampusColors.muted,
    fontSize: 13,
    fontWeight: '600',
  },
  // 2-column grid, same idea as the category grid on Home.
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  productGridItem: {
    width: '48%',
  },

  // Not found
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center', // centres the message in the middle of the screen
    gap: 8,
    padding: 32,
  },
  notFoundEmoji: {
    fontSize: 48,
    marginBottom: 4,
  },
  notFoundTitle: {
    color: CampusColors.ink,
    fontSize: 22,
    fontWeight: '800',
  },
  notFoundText: {
    color: CampusColors.muted,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  backButton: {
    alignSelf: 'center',
    marginTop: 16,
    backgroundColor: CampusColors.board,
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 22,
  },
  backButtonText: {
    color: CampusColors.boardText,
    fontSize: 15,
    fontWeight: '700',
  },
});
