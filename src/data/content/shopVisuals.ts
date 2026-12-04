interface CategoryVisuals {
  heroImage: string;
  itemImages: string[];
  baseBuyPrice: number;
  baseRentPrice: number | null;
  rentable: boolean;
  sizes: string[];
}

export const CATEGORY_VISUALS: Record<string, CategoryVisuals> = {
  footwear: {
    heroImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85',
    itemImages: [
      'https://images.unsplash.com/photo-1575987116913-e96e7d490b8a?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1600100315778-850119b19220?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1581888748626-2a3f240a6f9f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1637437757614-6491c8e915b5?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=900&q=80',
      'https://plus.unsplash.com/premium_photo-1664297992055-adf42a5f71ee?auto=format&fit=crop&w=900&q=80',
    ],
    baseBuyPrice: 165,
    baseRentPrice: 12,
    rentable: true,
    sizes: ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
  },
  'outdoor-clothing': {
    heroImage: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=85',
    itemImages: ['https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80'],
    baseBuyPrice: 120,
    baseRentPrice: 10,
    rentable: true,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  'backpacks-bags': {
    heroImage: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85',
    itemImages: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=900&q=80'],
    baseBuyPrice: 140,
    baseRentPrice: 9,
    rentable: true,
    sizes: ['35L Daypack', '55L Trek', '75L Expedition'],
  },
  'trekking-equipment': {
    heroImage: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1000&q=85',
    itemImages: ['https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=900&q=80'],
    baseBuyPrice: 75,
    baseRentPrice: 6,
    rentable: true,
    sizes: ['Standard Adjustable', 'Pro Carbon'],
  },
  'camping-equipment': {
    heroImage: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1000&q=85',
    itemImages: ['https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1517824806704-9040b037703b?auto=format&fit=crop&w=900&q=80'],
    baseBuyPrice: 240,
    baseRentPrice: 18,
    rentable: true,
    sizes: ['1-Person Alpine', '2-Person 4-Season', '4-Person Basecamp'],
  },
  'travel-essentials': {
    heroImage: 'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1000&q=85',
    itemImages: ['https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1526406915894-7bcd65f60845?auto=format&fit=crop&w=900&q=80'],
    baseBuyPrice: 45,
    baseRentPrice: null,
    rentable: false,
    sizes: ['One Size'],
  },
  'photo-gear': {
    heroImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85',
    itemImages: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80'],
    baseBuyPrice: 95,
    baseRentPrice: 14,
    rentable: true,
    sizes: ['Universal Fit'],
  },
  'urban-camping-collection': {
    heroImage: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=85',
    itemImages: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80'],
    baseBuyPrice: 55,
    baseRentPrice: null,
    rentable: false,
    sizes: ['S', 'M', 'L', 'XL'],
  },
  'ethiopia-travel-heritage': {
    heroImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=85',
    itemImages: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80'],
    baseBuyPrice: 68,
    baseRentPrice: null,
    rentable: false,
    sizes: ['Artisanal Standard'],
  },
  'gifts-souvenirs': {
    heroImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=85',
    itemImages: ['https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=900&q=80'],
    baseBuyPrice: 38,
    baseRentPrice: null,
    rentable: false,
    sizes: ['Gift Boxed'],
  },
};
