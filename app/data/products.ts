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
    name: 'Bouquet Pink Manis',
    category: 'Bouquet',
    description: 'Bouquet merah muda yang cantik untuk momen-momen istimewa.',
    price: 85000,
    image: '/images/sweet-pink.jpg',
    badge: 'Terlaris',
    accent: 'bubble',
  },
  {
    id: 'sunshine',
    name: 'Bouquet Ceria',
    category: 'Bunga Matahari',
    description: 'Bunga matahari cerah untuk membuat hari seseorang lebih ceria.',
    price: 95000,
    image: '/images/sunshine.jpg',
    accent: 'butter',
  },
  {
    id: 'blue-sky',
    name: 'Bouquet Langit Biru',
    category: 'Bouquet',
    description: 'Rangkaian biru yang sejuk dengan kesan lembut dan menenangkan.',
    price: 120000,
    image: '/images/blue-sky.jpg',
    accent: 'sky',
  },
  {
    id: 'love-story',
    name: 'Bouquet Kisah Cinta',
    category: 'Mawar',
    description: 'Mawar klasik untuk momen yang ingin Anda kenang selamanya.',
    price: 150000,
    image: '/images/love-story.jpg',
    accent: 'lavender',
  },
  {
    id: 'baby-breath',
    name: 'Bouquet Baby Breath',
    category: "Baby's Breath",
    description: 'Bunga kecil yang ringan dan lembut dengan pesona tersendiri.',
    price: 75000,
    image: '/images/baby-breath.jpg',
    accent: 'mint',
  },
  {
    id: 'colorful-garden',
    name: 'Bouquet Taman Berwarna',
    category: 'Bunga Campuran',
    description: 'Perpaduan warna ceria dalam satu bouquet yang menyenangkan.',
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
