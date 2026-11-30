# CampusStore

CampusStore is a mobile app for browsing campus essentials: stationery, snacks, study gear, bottles and room essentials. It is a browsing interface only, with no checkout.

It is built with Expo, Expo Router, React Native core components and TypeScript. The app grows over five assignments in this one repository, and each assignment is tagged (`assignment-1` to `assignment-5`).

Demo videos for all five assignments: [Google Drive folder](https://drive.google.com/drive/folders/1Ea4Q2fvVqs2r2TPSiQs16oWNbRqwMnQi)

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
    _layout.tsx        root Stack navigator
    (tabs)/
      _layout.tsx      native tabs (Home + Explore)
      index.tsx        Home screen
      explore.tsx      Explore tab
    category/
      [id].tsx         dynamic category screen
  components/
    CategoryCard.tsx   reusable category tile
    ProductCard.tsx    reusable product tile with ADD
  constants/
    theme.ts           CampusColors palette and spacing
  data/
    categories.ts      Category type and local category list
    products.ts        Product type and local product list
```

## Navigation flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs)  ── native tab bar, Stack header hidden
│   ├── Home    /            header, search, category grid, campus notes
│   └── Explore /explore
└── category/[id]  ── pushed on top of the tabs, Stack header with back arrow
        /category/stationery   → category header + 2-column product list
        /category/<empty>      → category header + "No products yet"
        /category/999          → full-screen "Category not found"

Home ──tap category card──▶ router.push({ pathname: '/category/[id]', params: { id } })
Category ──back arrow / "Back to Home"──▶ Home
```

`unstable_settings.anchor = '(tabs)'` keeps Home under a category screen even when the app is opened straight on a category link.

## TypeScript models

```ts
// src/data/categories.ts
type Category = {
  id: string;     // used in the URL: /category/<id>
  name: string;
  image: string;  // remote image URL
};

// src/data/products.ts
type Product = {
  id: string;
  categoryId: Category['id']; // must match a Category.id
  name: string;
  price: number;              // stored as a number; the UI adds ₹
  quantity: string;           // pack size, e.g. "750 ml"
  image: string;
};

// Component props
type CategoryCardProps = { category: Category; onPress: (category: Category) => void };
type ProductCardProps  = { product: Product;  onAdd: (product: Product) => void };
```

## Test scenarios

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the app | Home shows the header, search box, 6 categories and the tab bar, with no crash |
| 2 | Type `pens` in search | ✕ appears and "Searching for: “pens”" shows; the categories are not filtered |
| 3 | Tap ✕ | The text, ✕ and preview all disappear |
| 4 | Type only spaces | ✕ appears but no preview (the text is trimmed) |
| 5 | Tap each category card | Its own screen opens with the right title, ID and image |
| 6 | Check every category | It lists only its own products, two per row |
| 7 | Tap ADD on a product | Alert "Cart coming soon" names that exact product |
| 8 | Temporarily set the category's products to `[]` | "0 items" and "No products yet" show under the category header |
| 9 | Open `/category/999` | A different, full-screen "Category not found" view shows, with no crash |
| 10 | Back arrow / "Back to Home" | Returns to Home with the search and grid intact |
| 11 | Tap the Explore tab, then Home | The tabs switch; the tab bar is hidden on category screens |
| 12 | Run `npx tsc --noEmit` and `npx expo lint` | No errors or warnings |

## Assignment 1: static home shell

**Demo video:** [a1-demo.mp4](https://drive.google.com/file/d/1s6g0CFsR8zHImQuwkb1FebsAg1wBYJNe/view?usp=sharing)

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

## Assignment 2: interactive home and data-driven categories

**Demo video:** [a2-demo.mp4](https://drive.google.com/file/d/1J4PZciKtgoPmAfLbmaGUcTMM6hyw28oU/view?usp=sharing)

What changed:

- **Controlled search:** the search `TextInput` keeps its text in `useState` (`value` + `onChangeText`).
- **Clear button:** a ✕ button appears only while the search box has text, and resets it.
- **Search preview:** a "Searching for: …" line appears when the trimmed text is not empty. Nothing is filtered yet.
- **Category data:** `src/data/categories.ts` exports the `Category` type (`id`, `name`, `image`) and six campus categories.
- **Reusable card:** `src/components/CategoryCard.tsx` takes `category: Category` and `onPress: (category: Category) => void`. It renders a remote image, the name and an accessible `Pressable`.
- **Category grid:** Home builds a 2-column `flexWrap` grid with `categories.map`, keyed by `category.id`.
- **Tap action:** tapping a card shows an `Alert` with that category's name. Navigation comes in Assignment 3.

### Screenshots

| Search and categories | Category alert |
| --- | --- |
| ![Search preview and category grid](docs/screenshots/a2-search-grid.png) | ![Alert after tapping a category](docs/screenshots/a2-alert.png) |

## Assignment 3: category navigation

**Demo video:** [a3-demo.mp4](https://drive.google.com/file/d/14KipIGc8zEbdGs7GaZ6LmTA_QAZLfGK-/view?usp=sharing)

What changed:

- **Root Stack:** `src/app/_layout.tsx` is now a `Stack` holding the `(tabs)` group (header hidden) and `category/[id]`.
- **Tabs group:** Home and Explore moved into `src/app/(tabs)/`. Its layout renders the existing native tabs. The group name does not appear in URLs, so Home is still `/`.
- **Dynamic route:** a single `src/app/category/[id].tsx` screen shows whichever category was opened. There is no separate file per category.
- **Navigation from Home:** tapping a card calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })` instead of showing an alert.
- **Lookup:** the screen reads `id` with typed `useLocalSearchParams<{ id: string }>()` and finds the category with `categories.find(item => item.id === id)`.
- **Header title:** set with `category?.name ?? 'Category'`.
- **Invalid IDs:** an unknown ID such as `/category/999` shows a "Category not found" view instead of crashing.
- **Back navigation:** the header back arrow and the "Back to Home" button return to Home. `unstable_settings.anchor = '(tabs)'` keeps Home underneath even when a category link is opened directly.

Navigation flow:

```text
Home (tab) --tap category--> /category/[id] (Stack) --Back--> Home
Explore (tab)
```

### Screenshots

| Category screen | Invalid category |
| --- | --- |
| ![Stationery category screen](docs/screenshots/a3-category.png) | ![Category not found for ID 999](docs/screenshots/a3-not-found.png) |

## Assignment 4: product data and reusable cards

**Demo video:** [a4-demo.mp4](https://drive.google.com/file/d/1uphCTJTXhfSjYqElVdiyGjHr8-qY8FNG/view?usp=sharing)

What changed:

- **Product data:** `src/data/products.ts` exports the `Product` type (`id`, `categoryId`, `name`, `price: number`, `quantity`, `image`) and 12 campus products, two in each of the six categories.
- **Relationship:** every product's `categoryId` matches a real `Category.id`.
- **Prices:** prices are stored as plain numbers. The UI adds the ₹ sign and Indian digit grouping (₹1,199).
- **Reusable card:** `src/components/ProductCard.tsx` takes `product: Product` and `onAdd: (product: Product) => void`. It shows the image, the name (at most two lines), the pack size, the ₹ price and an accessible ADD `Pressable`.
- **Filtering:** the category screen keeps only matching products with `products.filter(product => product.categoryId === id)`. It renders them in a two-column grid with `ScrollView` + `map`, keyed by `product.id`, under a "Products · n items" header.
- **ADD:** ADD shows an `Alert` naming that product ("Cart coming soon"). There is no cart state, counter or storage.
- **Unknown IDs:** `/category/999` still shows the "Category not found" view.

### Screenshots

| Products in a category | ADD alert |
| --- | --- |
| ![Study Gear products in a two-column grid](docs/screenshots/a4-products.png) | ![Cart coming soon alert for headphones](docs/screenshots/a4-add-alert.png) |

## Assignment 5: complete browsing experience

**Demo video:** [a5-demo.mp4](https://drive.google.com/file/d/1wd51OkX70aTnKwKzZA9QtlmFxybP8kB7/view?usp=sharing)

What changed:

- **FlatList:** the category screen renders its products with a `FlatList` instead of `ScrollView` + `map`: `data={categoryProducts}`, `renderItem={({ item }) => …}`, `keyExtractor={(item) => item.id}`, `numColumns={2}`.
- **Two-column rows:** `columnWrapperStyle` lays out each row of two equal cards. A lone last card stays half width.
- **Header and footer:** `ListHeaderComponent` holds the category image, name, ID and the "Products · n items" count. `ListFooterComponent` holds the "Back to Home" button.
- **Empty vs invalid:** `ListEmptyComponent` shows "No products yet" inside the page of a real category that has no products. An unknown ID shows the separate full-screen "Category not found" view.
- **ADD:** still shows only the product-specific alert. There is no cart.
- **Regression:** search, the category grid, navigation, Back and the tabs from Assignments 1–4 all still work.
- **Docs:** this README now covers the navigation flow, folder tree, TypeScript models and test scenarios.

### Screenshots

| Two-column FlatList | Empty category | Invalid category |
| --- | --- | --- |
| ![Snacks products in a FlatList](docs/screenshots/a5-flatlist.png) | ![No products yet empty state](docs/screenshots/a5-empty.png) | ![Category not found for ID 999](docs/screenshots/a3-not-found.png) |
