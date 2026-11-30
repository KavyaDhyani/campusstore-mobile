/**
 * CampusStore products: local mock data (no API).
 * Each product belongs to one category through `categoryId`, which must match
 * the `id` of a category in src/data/categories.ts. Prices are stored as numbers;
 * the UI adds the ₹ sign.
 */

import type { Category } from './categories';

export type Product = {
  id: string;
  categoryId: Category['id']; // same type as a category's id
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  // Stationery
  {
    id: 'a5-notebook',
    categoryId: 'stationery',
    name: 'A5 Ruled Notebook',
    price: 60,
    quantity: '200 pages',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'colour-pencils',
    categoryId: 'stationery',
    name: 'Colour Pencils',
    price: 120,
    quantity: 'Pack of 12',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400&q=80&auto=format&fit=crop',
  },

  // Snacks
  {
    id: 'choco-cookies',
    categoryId: 'snacks',
    name: 'Choco Chip Cookies',
    price: 40,
    quantity: '150 g',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'butter-popcorn',
    categoryId: 'snacks',
    name: 'Butter Popcorn',
    price: 50,
    quantity: '90 g',
    image: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=400&q=80&auto=format&fit=crop',
  },

  // Study Gear
  {
    id: 'desk-calculator',
    categoryId: 'study-gear',
    name: 'Desk Calculator',
    price: 650,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1564939558297-fc396f18e5c7?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'laptop-backpack',
    categoryId: 'study-gear',
    name: 'Laptop Backpack',
    price: 1199,
    quantity: '25 L',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80&auto=format&fit=crop',
  },

  // Bottles & Flasks
  {
    id: 'steel-bottle',
    categoryId: 'bottles',
    name: 'Insulated Steel Bottle',
    price: 449,
    quantity: '750 ml',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'coffee-mug',
    categoryId: 'bottles',
    name: 'Ceramic Coffee Mug',
    price: 199,
    quantity: '350 ml',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80&auto=format&fit=crop',
  },

  // Room Essentials
  {
    id: 'soft-pillow',
    categoryId: 'room-essentials',
    name: 'Soft Hostel Pillow',
    price: 349,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'desk-lamp',
    categoryId: 'room-essentials',
    name: 'LED Desk Lamp',
    price: 799,
    quantity: '1 pc',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80&auto=format&fit=crop',
  },

  // Tech & Audio
  {
    id: 'headphones',
    categoryId: 'tech',
    name: 'Wired Over-Ear Headphones',
    price: 899,
    quantity: '1 pc, 1.2 m cable',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'charger',
    categoryId: 'tech',
    name: '20W Fast Charger + Cable',
    price: 549,
    quantity: '1 set',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&q=80&auto=format&fit=crop',
  },
];
