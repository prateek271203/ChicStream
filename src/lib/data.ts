import type { Product } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const findImage = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    if (!image) {
        // Fallback for safety, though in a real app this should be handled more gracefully
        return { imageUrl: 'https://picsum.photos/seed/default/600/800', imageHint: 'placeholder' };
    }
    return image;
};

export const products: Product[] = [
  {
    id: '1',
    name: 'Ethereal Rose Gown',
    description: 'A flowing gown in muted rose, perfect for evening events. Crafted from lightweight chiffon.',
    price: 250,
    images: [
      { url: findImage('dress-1').imageUrl, hint: findImage('dress-1').imageHint },
      { url: findImage('dress-detail-1').imageUrl, hint: findImage('dress-detail-1').imageHint },
      { url: findImage('dress-detail-2').imageUrl, hint: findImage('dress-detail-2').imageHint },
    ],
    category: 'Dresses',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Muted Rose', 'Ivory'],
    material: '100% Silk Chiffon',
    care: 'Dry clean only',
    rating: 4.8,
    reviews: [
      { id: 'r1', author: 'Jane D.', rating: 5, comment: 'Absolutely stunning! Felt like a princess.', date: '2023-05-20' },
      { id: 'r2', author: 'Emily R.', rating: 4, comment: 'Beautiful dress, though a bit long for me.', date: '2023-06-01' },
    ],
    isNew: true,
    popularity: 95,
  },
  {
    id: '2',
    name: 'Classic Noir Dress',
    description: 'A timeless little black dress with a modern silhouette. A versatile wardrobe staple.',
    price: 180,
    images: [{ url: findImage('dress-2').imageUrl, hint: findImage('dress-2').imageHint }],
    category: 'Dresses',
    sizes: ['S', 'M', 'L'],
    colors: ['Black'],
    material: 'Crepe',
    care: 'Machine wash cold, hang dry',
    rating: 4.9,
    reviews: [
      { id: 'r3', author: 'Sarah P.', rating: 5, comment: 'The perfect LBD. Fits like a glove.', date: '2023-07-10' },
    ],
    popularity: 98,
  },
  {
    id: '3',
    name: 'Ivory Silk Blouse',
    description: 'An elegant silk blouse with delicate button details. Ideal for work or a chic day out.',
    price: 120,
    images: [{ url: findImage('top-1').imageUrl, hint: findImage('top-1').imageHint }],
    category: 'Tops',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Ivory', 'Black'],
    material: '100% Mulberry Silk',
    care: 'Hand wash or dry clean',
    rating: 4.7,
    reviews: [],
    popularity: 85,
  },
  {
    id: '4',
    name: 'Lavender Knit Top',
    description: 'A cozy and stylish knit top in a lovely dusty lavender shade.',
    price: 75,
    images: [{ url: findImage('top-2').imageUrl, hint: findImage('top-2').imageHint }],
    category: 'Tops',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Dusty Lavender'],
    material: 'Cotton-Cashmere Blend',
    care: 'Machine wash cold',
    rating: 4.5,
    reviews: [],
    isNew: true,
    popularity: 88,
  },
  {
    id: '5',
    name: 'Beige Wide-Leg Trousers',
    description: 'Sophisticated wide-leg trousers that offer both comfort and style.',
    price: 150,
    images: [{ url: findImage('bottoms-1').imageUrl, hint: findImage('bottoms-1').imageHint }],
    category: 'Bottoms',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Beige', 'Navy'],
    material: 'Linen Blend',
    care: 'Machine wash cold',
    rating: 4.6,
    reviews: [],
    popularity: 92,
  },
  {
    id: '6',
    name: 'Classic Trench Coat',
    description: 'An iconic trench coat for all seasons. Water-resistant and fully lined.',
    price: 350,
    images: [{ url: findImage('outerwear-1').imageUrl, hint: findImage('outerwear-1').imageHint }],
    category: 'Outerwear',
    sizes: ['S', 'M', 'L'],
    colors: ['Khaki'],
    material: 'Cotton Gabardine',
    care: 'Dry clean only',
    rating: 4.9,
    reviews: [],
    popularity: 99,
  },
];

export const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
export const sizes = ['All', ...Array.from(new Set(products.flatMap(p => p.sizes)))].sort((a, b) => {
    const order = ['XS', 'S', 'M', 'L', 'XL'];
    if (a === 'All') return -1;
    if (b === 'All') return 1;
    return order.indexOf(a) - order.indexOf(b);
});
export const colors = ['All', ...Array.from(new Set(products.flatMap(p => p.colors)))];
