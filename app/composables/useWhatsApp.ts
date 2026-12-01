import { formatPrice } from '~/data/products'

const WHATSAPP_NUMBER = '6285892174079'

const createWhatsAppUrl = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const useWhatsApp = () => {
  const orderProduct = (productName: string, price: number): string =>
    createWhatsAppUrl(
      `Halo, saya tertarik untuk memesan ${productName} dengan harga ${formatPrice(price)}. Apakah produk ini masih tersedia?`,
    )

  const generalUrl = createWhatsAppUrl(
    'Halo, saya ingin bertanya mengenai katalog dan pemesanan bunga.',
  )

  return { createWhatsAppUrl, orderProduct, generalUrl }
}
