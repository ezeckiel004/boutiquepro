export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  badge?: string;
}

export const products: Product[] = [
  // Tech Products
  {
    id: '1',
    name: 'MacBook Pro 14" M3 - Configuration Pro',
    price: 2499.00,
    originalPrice: 2799.00,
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=400',
    category: 'tech',
    rating: 4.8,
    reviews: 234,
    badge: 'Nouveau'
  },
  {
    id: '2',
    name: 'iPhone 15 Pro Max - Titane Naturel 256GB',
    price: 1479.00,
    originalPrice: 1599.00,
    image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'tech',
    rating: 4.9,
    reviews: 1205,
    badge: 'Bestseller'
  },
  {
    id: '3',
    name: 'Sony WH-1000XM5 - Casque Sans Fil Premium',
    price: 349.99,
    originalPrice: 399.99,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'tech',
    rating: 4.7,
    reviews: 892,
  },
  {
    id: '4',
    name: 'Samsung Galaxy Watch 6 Classic - Acier Inoxydable',
    price: 429.00,
    image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'tech',
    rating: 4.6,
    reviews: 456,
  },

  // Fashion Products
  {
    id: '5',
    name: 'Veste en Cuir Premium - Style Biker Intemporel',
    price: 299.00,
    originalPrice: 399.00,
    image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'fashion',
    rating: 4.5,
    reviews: 178,
    badge: 'Promo'
  },
  {
    id: '6',
    name: 'Baskets Air Max - Edition Limitée Streetwear',
    price: 159.99,
    originalPrice: 189.99,
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'fashion',
    rating: 4.8,
    reviews: 967,
    badge: 'Limited'
  },
  {
    id: '7',
    name: 'Robe d\'été Bohème - Coton Bio Certifié',
    price: 89.00,
    image: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'fashion',
    rating: 4.4,
    reviews: 234,
  },
  {
    id: '8',
    name: 'Montre Automatique - Mouvement Suisse Premium',
    price: 899.00,
    originalPrice: 1199.00,
    image: 'https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'fashion',
    rating: 4.9,
    reviews: 145,
    badge: 'Luxe'
  },

  // Home Products
  {
    id: '9',
    name: 'Canapé Modulable Scandinave - Tissu Premium',
    price: 1299.00,
    originalPrice: 1599.00,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'home',
    rating: 4.6,
    reviews: 89,
    badge: 'Nouveau'
  },
  {
    id: '10',
    name: 'Lampe Design LED - Variateur Intégré',
    price: 199.00,
    image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'home',
    rating: 4.5,
    reviews: 267,
  },
  {
    id: '11',
    name: 'Set de Casseroles Inox - Qualité Professionnelle',
    price: 249.99,
    originalPrice: 329.99,
    image: 'https://images.pexels.com/photos/4110256/pexels-photo-4110256.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'home',
    rating: 4.7,
    reviews: 345,
  },
  {
    id: '12',
    name: 'Plaid Cachemire - Douceur Exceptionnelle',
    price: 159.00,
    image: 'https://images.pexels.com/photos/1329711/pexels-photo-1329711.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'home',
    rating: 4.8,
    reviews: 123,
    badge: 'Cocooning'
  },

  // Beauty Products
  {
    id: '13',
    name: 'Sérum Anti-Âge Premium - Acide Hyaluronique',
    price: 89.00,
    originalPrice: 119.00,
    image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'beauty',
    rating: 4.9,
    reviews: 567,
    badge: 'Bestseller'
  },
  {
    id: '14',
    name: 'Parfum Unisexe - Notes Boisées & Florales',
    price: 129.00,
    image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'beauty',
    rating: 4.6,
    reviews: 298,
  },
  {
    id: '15',
    name: 'Palette Maquillage Professionnelle - 48 Teintes',
    price: 69.99,
    originalPrice: 89.99,
    image: 'https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'beauty',
    rating: 4.7,
    reviews: 423,
  },
  {
    id: '16',
    name: 'Brosse Nettoyante Visage - Technologie Sonique',
    price: 199.00,
    image: 'https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'beauty',
    rating: 4.5,
    reviews: 189,
    badge: 'Innovation'
  }
];