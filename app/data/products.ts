export interface FlowerProduct {
  id: string
  name: string
  category: string
  description: string
  price: number
  image: string
  badge?: string
  accent?: 'sky' | 'butter' | 'bubble' | 'orange' | 'lavender' | 'mint'
}

// ponytail: data contoh, ganti dengan nama/foto/harga final sebelum produksi.
export const products: FlowerProduct[] = [
  {
    id: 'sweet-pink',
    name: 'Sweet Pink Bouquet',
    category: 'Bouquet',
    description: 'A lovely pink bouquet for special moments.',
    price: 85000,
    image: '/images/sweet-pink.jpg',
    badge: 'Best Seller',
    accent: 'bubble',
  },
  {
    id: 'sunshine',
    name: 'Sunshine Bouquet',
    category: 'Sunflower',
    description: 'Bright sunflowers to cheer up someone’s day.',
    price: 95000,
    image: '/images/sunshine.jpg',
    accent: 'butter',
  },
  {
    id: 'blue-sky',
    name: 'Blue Sky Bouquet',
    category: 'Bouquet',
    description: 'A cool blue arrangement with a dreamy feel.',
    price: 120000,
    image: '/images/blue-sky.jpg',
    accent: 'sky',
  },
  {
    id: 'love-story',
    name: 'Love Story Bouquet',
    category: 'Rose',
    description: 'Classic roses for the moments you want to remember.',
    price: 150000,
    image: '/images/love-story.jpg',
    accent: 'lavender',
  },
  {
    id: 'baby-breath',
    name: 'Baby Breath Bouquet',
    category: "Baby's Breath",
    description: 'Airy, delicate blooms with a soft charm.',
    price: 75000,
    image: '/images/baby-breath.jpg',
    accent: 'mint',
  },
  {
    id: 'colorful-garden',
    name: 'Colorful Garden Bouquet',
    category: 'Mixed Flowers',
    description: 'A playful mix of colors in one happy bouquet.',
    price: 135000,
    image: '/images/colorful-garden.jpg',
    accent: 'orange',
  },
]

export const formatPrice = (price: number): string =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(price)
