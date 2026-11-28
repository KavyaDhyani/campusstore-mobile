/**
 * CampusStore categories: local mock data (no API).
 */
export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'snacks',
    name: 'Snacks',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'bottles',
    name: 'Bottles & Flasks',
    image: 'https://images.unsplash.com/photo-1625708458528-802ec79b1ed8?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'room-essentials',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=80&auto=format&fit=crop',
  },
  {
    id: 'tech',
    name: 'Tech & Audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80&auto=format&fit=crop',
  },
];
