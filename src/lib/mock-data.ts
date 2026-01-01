import type { Business, Rating } from './types';

export const businesses: Business[] = [
  {
    id: '1',
    name: "McDonald's",
    category: 'Fast Food',
    address: '123 Burger Lane, Foodville, USA',
    imageUrl: 'https://picsum.photos/seed/mcdonalds-ext/800/600',
    imageHint: 'restaurant exterior',
    location: { lat: 40.7128, lng: -74.006 },
    services: [
      {
        id: 's1',
        name: 'Big Mac Meal',
        description: 'The classic Big Mac with fries and a drink.',
        imageUrl: 'https://picsum.photos/seed/big-mac/400/300',
        imageHint: 'burger meal',
      },
      {
        id: 's2',
        name: 'McFlurry',
        description: 'Creamy soft serve with your choice of mix-ins.',
        imageUrl: 'https://picsum.photos/seed/mcflurry/400/300',
        imageHint: 'ice cream',
      },
    ],
  },
  {
    id: '2',
    name: 'The Daily Grind',
    category: 'Coffee Shop',
    address: '456 Caffeine Ave, Beantown, USA',
    imageUrl: 'https://picsum.photos/seed/coffeeshop-ext/800/600',
    imageHint: 'cafe exterior',
    location: { lat: 40.758, lng: -73.9855 },
    services: [
      {
        id: 's3',
        name: 'Artisanal Latte',
        description: 'Espresso with steamed milk and beautiful latte art.',
        imageUrl: 'https://picsum.photos/seed/latte-art/400/300',
        imageHint: 'coffee latte',
      },
      {
        id: 's4',
        name: 'Butter Croissant',
        description: 'Freshly baked, flaky, and buttery.',
        imageUrl: 'https://picsum.photos/seed/croissant/400/300',
        imageHint: 'pastry croissant',
      },
    ],
  },
  {
    id: '3',
    name: 'GadgetFix',
    category: 'Electronics Repair',
    address: '789 Tech Street, Silicon City, USA',
    imageUrl: 'https://picsum.photos/seed/techstore-ext/800/600',
    imageHint: 'store exterior',
    location: { lat: 37.7749, lng: -122.4194 },
    services: [
      {
        id: 's5',
        name: 'Screen Replacement',
        description: 'Cracked screen repair for all major phone models.',
        imageUrl: 'https://picsum.photos/seed/phonerepair/400/300',
        imageHint: 'phone repair',
      },
    ],
  },
];

export const myRatings: Rating[] = [
  {
    id: 'r1',
    userId: 'user1',
    businessId: '1',
    serviceId: 's1',
    rating: 2,
    review: "The Big Mac was cold and the fries were soggy. Very disappointing experience. The staff seemed overwhelmed and it took forever to get my food. Not what I expect from McDonald's.",
    photos: ['https://picsum.photos/seed/review1/200/200'],
    photoHints: ['food burger'],
    createdAt: '2023-10-26T10:00:00Z',
  },
  {
    id: 'r2',
    userId: 'user1',
    businessId: '2',
    serviceId: 's3',
    rating: 5,
    review: 'Absolutely the best latte in town! The foam was perfect and the coffee was so smooth. The barista was super friendly too. Will definitely be back tomorrow morning!',
    photos: [],
    photoHints: [],
    createdAt: '2023-10-25T09:00:00Z',
  },
];
