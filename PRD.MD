import pypandoc

content = r"""# Product Requirements Document (PRD)

## Flower Shop Landing Page

| Informasi           | Detail                                  |
| ------------------- | --------------------------------------- |
| Nama proyek         | Flower Shop Landing Page                |
| Jenis produk        | Website landing page katalog toko bunga |
| Versi dokumen       | 1.0                                     |
| Status              | Draft                                   |
| Framework           | Nuxt 4                                  |
| Frontend            | Vue.js 3 + TypeScript                   |
| Styling             | Tailwind CSS                            |
| Integrasi pemesanan | WhatsApp Click-to-Chat                  |
| Backend             | Tidak diperlukan untuk MVP              |
| Nomor WhatsApp      | 085892174079                            |

---

## 1. Ringkasan Produk

Website ini merupakan landing page untuk toko bunga yang berfungsi sebagai media promosi, katalog produk, dan jalur pemesanan langsung melalui WhatsApp.

Pengalaman visual harus terasa **colorful, playful, creative, cheerful, dan energetic**. Website tidak boleh terasa seperti dashboard korporat atau template e-commerce generik. Gunakan background putih sebagai dasar, warna biru sebagai identitas utama, serta aksen warna cerah seperti pink, kuning, oranye, lavender, dan mint.

Pengunjung dapat melihat katalog bunga, mengetahui harga, lalu menekan tombol pemesanan. Tombol pada setiap produk harus membuka WhatsApp dengan pesan yang sudah terisi sesuai nama produk yang dipilih.

### 1.1 Tujuan

1. Memperkenalkan toko bunga melalui tampilan website yang menarik.
2. Menampilkan produk bunga beserta foto, nama, deskripsi, kategori, dan harga.
3. Memudahkan pelanggan memesan produk tanpa proses checkout yang rumit.
4. Mengarahkan pelanggan ke WhatsApp dengan pesan otomatis sesuai produk.
5. Menyediakan pengalaman yang nyaman di desktop maupun perangkat mobile.

### 1.2 Bukan Tujuan MVP

- Pembayaran online.
- Keranjang belanja dan checkout internal.
- Akun pelanggan dan autentikasi.
- Dashboard admin/CMS.
- Manajemen stok real-time.
- Pelacakan pengiriman.
- Integrasi payment gateway.

Perubahan katalog pada MVP dilakukan melalui data produk statis di source code.

---

## 2. Target Pengguna

### 2.1 Target Utama

- Orang yang ingin membeli bunga untuk hadiah, ulang tahun, wisuda, anniversary, atau acara khusus.
- Pengunjung yang ingin melihat pilihan dan harga bunga sebelum menghubungi penjual.
- Pengguna smartphone yang menginginkan proses pemesanan cepat melalui WhatsApp.

### 2.2 Kebutuhan Pengguna

- Mengetahui jenis bunga yang tersedia.
- Melihat foto produk yang jelas.
- Mengetahui harga tanpa harus bertanya terlebih dahulu.
- Memesan produk tertentu dengan cepat.
- Menghubungi toko melalui WhatsApp dengan pesan yang relevan.

---

## 3. Brand dan Art Direction

### 3.1 Brand Personality

Karakter visual dan komunikasi:

- Playful: menyenangkan, tidak kaku, dan memiliki elemen visual yang ekspresif.
- Colorful: memakai aksen warna cerah secara terkontrol.
- Creative: menggunakan komposisi asimetris, stiker, doodle, dan bentuk organik.
- Energetic: tampilan terasa hidup melalui tipografi dan micro-interaction.
- Friendly: bahasa sederhana, hangat, dan mudah dipahami.

### 3.2 Design Direction

Gunakan pendekatan visual seperti scrapbook modern yang dipadukan dengan editorial florist:

- Background dominan putih atau off-white.
- Kartu produk menyerupai potongan kertas dengan rounded corner.
- Dekorasi berupa flower doodle, bintang, sparkles, pita, tape, dan label kecil.
- Komposisi beberapa elemen dibuat sedikit asimetris, tetapi tetap rapi.
- Foto bouquet menjadi fokus utama katalog.
- Gunakan shadow lembut dan border yang tidak terlalu formal.
- Hindari tampilan yang terlalu ramai hingga mengganggu keterbacaan.

### 3.3 Color Palette

| Token         | Hex       | Penggunaan             |
| ------------- | --------- | ---------------------- |
| White         | `#FFFFFF` | Background utama       |
| Soft White    | `#FFFDF9` | Background alternatif  |
| Electric Blue | `#2864F0` | Warna brand, CTA, link |
| Sky Blue      | `#9EDCFF` | Panel dan dekorasi     |
| Butter Yellow | `#FFE47A` | Aksen ceria            |
| Bubble Pink   | `#FF9CCB` | Kartu dan dekorasi     |
| Fresh Orange  | `#FF9A56` | Aksen dan label        |
| Lavender      | `#C7B5FF` | Aksen visual           |
| Mint Green    | `#A8E6CF` | Aksen visual           |
| Dark Ink      | `#20243A` | Teks utama             |

Proporsi visual yang disarankan:

- 60% putih/off-white.
- 25% biru.
- 15% warna aksen lainnya.

Warna aksen dapat digunakan bergantian pada kartu produk dan elemen dekoratif. Pastikan kontras teks tetap memadai.

### 3.4 Typography

Rekomendasi:

- Fredoka: headline dan heading yang ekspresif.
- Nunito: body text dan deskripsi.
- DM Sans: navigasi, label, dan informasi harga.

Gunakan ukuran heading yang kontras, tetapi pertahankan keterbacaan. Jangan menggunakan terlalu banyak jenis font.

### 3.5 Motion dan Interaction

- Hover kartu produk: sedikit naik dan shadow bertambah.
- Hover gambar produk: zoom ringan.
- Tombol CTA: perubahan warna atau transformasi kecil.
- Elemen dekoratif: animasi floating yang sangat halus bila tidak mengganggu.
- Scroll: gunakan reveal animation secara selektif.
- Hormati preferensi `prefers-reduced-motion`.

---

## 4. Struktur Halaman

Website menggunakan single-page landing page dengan navigasi anchor.

Urutan section:

1. Navbar.
2. Hero.
3. About / Introduction.
4. Flower Catalog.
5. Why Choose Us / Value Proposition.
6. How to Order.
7. Final WhatsApp CTA.
8. Footer.

### 4.1 Navbar

**Tujuan:** Membantu pengunjung berpindah ke bagian penting dan mengakses pemesanan.

Elemen:

- Logo atau wordmark toko.
- Home.
- Our Flowers.
- About.
- How to Order.
- Tombol Order via WhatsApp.

Ketentuan:

- Sticky saat halaman di-scroll.
- Background putih atau putih semi-transparan.
- Tombol CTA berwarna electric blue.
- Mobile menggunakan menu hamburger.
- Navigasi anchor melakukan scroll dengan halus.
- Sediakan focus state untuk keyboard.

### 4.2 Hero Section

**Tujuan:** Menarik perhatian dalam beberapa detik pertama dan mengarahkan pengunjung ke katalog atau WhatsApp.

Contoh headline:

> Flowers That Make Your Day Bloom!

Contoh subheadline:

> Every petal tells a story. Find the perfect bouquet to make someone's day extra special.

CTA:

- Explore Our Flowers — scroll ke katalog.
- Order via WhatsApp — membuka chat WhatsApp umum.

Elemen visual:

- Foto bouquet besar sebagai focal point.
- Flower doodles, sparkles, dan stiker dekoratif.
- Label seperti “Made with Love”.
- Bentuk blob atau lingkaran dengan aksen biru dan warna cerah.
- Background putih dengan dekorasi yang tidak mengganggu teks.

### 4.3 About / Introduction

Headline:

> A Little Happiness in Every Bouquet.

Contoh deskripsi:

> More than just flowers, we create little moments of happiness. Every bouquet is thoughtfully arranged to make your special moments even more memorable.

Konten:

- Deskripsi singkat toko.
- Foto bunga atau proses merangkai bunga.
- Ilustrasi/dekorasi pendukung.

Jangan membuat klaim seperti “bunga selalu fresh”, “pengiriman tercepat”, atau “garansi” sebelum dikonfirmasi oleh pemilik toko.

### 4.4 Flower Catalog

**Tujuan:** Menampilkan produk dan harga secara jelas serta menjadi jalur utama pemesanan.

Setiap product card memuat:

- Foto produk.
- Nama produk.
- Kategori.
- Deskripsi singkat.
- Harga dalam format Rupiah.
- Tombol “Order This Bouquet”.

Contoh data awal (dummy; wajib dikonfirmasi dan diganti sebelum website dipublikasikan):

| Nama Produk             | Kategori      | Harga Dummy |
| ----------------------- | ------------- | ----------: |
| Sweet Pink Bouquet      | Bouquet       |    Rp85.000 |
| Sunshine Bouquet        | Sunflower     |    Rp95.000 |
| Blue Sky Bouquet        | Bouquet       |   Rp120.000 |
| Love Story Bouquet      | Rose          |   Rp150.000 |
| Baby Breath Bouquet     | Baby's Breath |    Rp75.000 |
| Colorful Garden Bouquet | Mixed Flowers |   Rp135.000 |

Fitur katalog:

- Grid responsif: 1 kolom di layar kecil, 2 kolom di tablet, dan 3 atau 4 kolom di desktop sesuai ruang.
- Gambar memiliki rasio dan ukuran yang konsisten.
- Harga ditampilkan dengan format `Rp` dan pemisah ribuan.
- Kategori dapat ditampilkan sebagai badge.
- Kartu dapat memiliki warna aksen berbeda secara konsisten.
- Hover image zoom ringan dan card lift.
- Tombol order tersedia pada setiap kartu.

Jika jumlah produk bertambah, sediakan filter kategori. Untuk katalog kecil, filter dapat ditunda agar tampilan tetap sederhana.

### 4.5 WhatsApp Ordering Integration

**Fitur inti:** Setiap tombol pemesanan produk membuka WhatsApp dengan pesan otomatis yang menyebutkan produk terkait.

Nomor WhatsApp yang diberikan:

- Nomor tampilan: `085892174079`
- Format internasional untuk URL WhatsApp: `6285892174079`

Gunakan URL Click-to-Chat dengan pola:
`https://wa.me/6285892174079?text={encoded_message}`

Contoh pesan produk:

> Halo, saya tertarik untuk memesan Sweet Pink Bouquet dengan harga Rp85.000. Apakah produk ini masih tersedia?

Contoh pesan umum:

> Halo, saya ingin bertanya mengenai katalog dan pemesanan bunga.

Persyaratan:

- Tombol pada setiap produk harus membawa nama produk yang benar.
- Pesan harus di-encode menggunakan `encodeURIComponent`.
- Jangan memasukkan spasi mentah atau karakter khusus yang merusak URL.
- Buka WhatsApp di tab/aplikasi baru.
- Gunakan nomor internasional tanpa tanda `+`, spasi, atau angka nol awal pada URL.
- Tampilkan CTA WhatsApp umum di hero, navbar, dan final CTA.
- Jika harga atau produk berubah, pesan otomatis harus mengambil nilai terbaru dari data produk.

### 4.6 Why Choose Us / Value Proposition

Tujuan section ini adalah memperkuat alasan pelanggan untuk menghubungi toko.

Contoh poin yang dapat digunakan setelah dikonfirmasi pemilik:

- Arranged with Care.
- Thoughtful Gift Ideas.
- Easy WhatsApp Ordering.

Hindari klaim operasional yang belum terbukti, misalnya pengiriman same-day, layanan 24 jam, atau ketersediaan semua jenis bunga.

### 4.7 How to Order

Tampilkan alur pemesanan dalam bentuk kartu bernomor atau ilustrasi langkah.

1. **Choose Your Flowers** — Pilih bouquet dari katalog.
2. **Click Order** — Tekan tombol order pada produk pilihan.
3. **Chat on WhatsApp** — WhatsApp terbuka dengan pesan otomatis.
4. **Confirm Your Order** — Diskusikan detail, ketersediaan, dan pembayaran dengan penjual.

Tambahkan CTA “Start Your Order” menuju WhatsApp.

### 4.8 Final CTA

Contoh headline:

> Ready to Make Someone Smile?

Deskripsi:

> Pick your favorite flowers and let us help make the moment special.

CTA:

- Chat & Order on WhatsApp.

Desain:

- Panel biru dengan teks putih.
- Aksen bunga, bintang, dan stiker.
- Bentuk rounded dan komposisi playful.
- Kontras tombol yang jelas.

### 4.9 Footer

Isi:

- Logo/nama toko.
- Deskripsi singkat.
- Navigasi section.
- Nomor WhatsApp.
- Link WhatsApp.
- Copyright.

Jangan menambahkan alamat, jam operasional, akun media sosial, atau lokasi sebelum informasi tersebut diberikan oleh pemilik toko.

---

## 5. Functional Requirements

| ID    | Fitur                | Persyaratan                                            | Prioritas |
| ----- | -------------------- | ------------------------------------------------------ | --------- |
| FR-01 | Navbar               | Menampilkan identitas brand dan navigasi section       | Must      |
| FR-02 | Sticky Navbar        | Navbar tetap mudah diakses saat scroll                 | Should    |
| FR-03 | Mobile Navigation    | Menu dapat dibuka dan ditutup di mobile                | Must      |
| FR-04 | Hero                 | Menampilkan headline, deskripsi, visual, dan CTA       | Must      |
| FR-05 | Anchor Navigation    | CTA katalog mengarah ke section katalog                | Must      |
| FR-06 | Product Catalog      | Menampilkan daftar produk bunga                        | Must      |
| FR-07 | Product Detail       | Menampilkan foto, nama, kategori, deskripsi, dan harga | Must      |
| FR-08 | Product WhatsApp CTA | Membuka WhatsApp dengan pesan sesuai produk            | Must      |
| FR-09 | General WhatsApp CTA | Membuka chat dengan pesan umum                         | Must      |
| FR-10 | How to Order         | Menjelaskan langkah pemesanan                          | Must      |
| FR-11 | Responsive Layout    | Layout menyesuaikan desktop, tablet, dan mobile        | Must      |
| FR-12 | Footer               | Menampilkan navigasi dan kontak                        | Must      |
| FR-13 | Hover Animation      | Memberikan feedback visual saat interaksi              | Should    |
| FR-14 | Category Filter      | Filter katalog berdasarkan kategori                    | Could     |
| FR-15 | SEO Metadata         | Title, description, dan metadata halaman               | Must      |

---

## 6. Data Structure

Karena MVP tidak menggunakan backend, data produk disimpan secara lokal dalam file TypeScript.

Contoh tipe data:

```ts
export interface FlowerProduct {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
}
```

Contoh data:

```ts
export const products: FlowerProduct[] = [
  {
    id: "sweet-pink",
    name: "Sweet Pink Bouquet",
    category: "Bouquet",
    description: "A lovely pink bouquet for special moments.",
    price: 85000,
    image: "/images/sweet-pink.jpg",
    badge: "Best Seller",
  },
];
```

Ketentuan data:

- ID harus unik.
- Harga disimpan sebagai angka, bukan string.
- Path gambar harus valid.
- Nama produk menjadi sumber pesan WhatsApp.
- Harga ditampilkan melalui formatter Rupiah.
- Data dummy wajib diganti dengan data dan harga aktual.

---

## 7. Technical Requirements

### 7.1 Technology Stack

| Teknologi             | Penggunaan       |
| --------------------- | ---------------- |
| Nuxt 4                | Framework utama  |
| Vue 3                 | UI dan component |
| TypeScript            | Type safety      |
| Tailwind CSS          | Styling          |
| Nuxt Image (opsional) | Optimasi gambar  |
| Lucide Icons          | Ikon             |
| Google Fonts          | Typography       |

### 7.2 Rekomendasi Struktur Folder

```text
flower-shop/
├── app/
│   ├── assets/
│   │   └── css/
│   │       └── main.css
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppNavbar.vue
│   │   │   └── AppFooter.vue
│   │   ├── sections/
│   │   │   ├── HeroSection.vue
│   │   │   ├── AboutSection.vue
│   │   │   ├── CatalogSection.vue
│   │   │   ├── WhyChooseUsSection.vue
│   │   │   ├── HowToOrderSection.vue
│   │   │   └── FinalCtaSection.vue
│   │   ├── product/
│   │   │   └── ProductCard.vue
│   │   └── ui/
│   │       ├── BaseButton.vue
│   │       └── DecorativeSticker.vue
│   ├── composables/
│   │   └── useWhatsApp.ts
│   ├── data/
│   │   └── products.ts
│   ├── pages/
│   │   └── index.vue
│   └── app.vue
├── public/
│   └── images/
├── nuxt.config.ts
├── package.json
└── tsconfig.json
```

Struktur ini merupakan rekomendasi awal. Komponen dapat disesuaikan saat implementasi, tanpa membuat abstraksi yang tidak diperlukan.

### 7.3 WhatsApp Composable

Buat composable agar logika pembuatan link WhatsApp tidak ditulis berulang kali.

Contoh:

```ts
const WHATSAPP_NUMBER = "6285892174079";

export const useWhatsApp = () => {
  const createWhatsAppUrl = (message: string) => {
    const encodedMessage = encodeURIComponent(message);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
  };

  const orderProduct = (productName: string, price: number) => {
    const formattedPrice = new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);

    const message =
      `Halo, saya tertarik untuk memesan ${productName} ` +
      `dengan harga ${formattedPrice}. Apakah produk ini masih tersedia?`;

    return createWhatsAppUrl(message);
  };

  return {
    createWhatsAppUrl,
    orderProduct,
  };
};
```

Gunakan URL hasil composable pada link atau tombol pemesanan. Pastikan link membuka tab baru dan menerapkan `rel="noopener noreferrer"` bila menggunakan `target="_blank"`.

### 7.4 Non-Functional Requirements

| ID     | Kategori        | Persyaratan                                                |
| ------ | --------------- | ---------------------------------------------------------- |
| NFR-01 | Responsive      | Berfungsi pada mobile, tablet, dan desktop                 |
| NFR-02 | Performance     | Optimasi ukuran gambar dan hindari JavaScript berlebihan   |
| NFR-03 | Accessibility   | Semantic HTML, alt text, keyboard navigation, dan kontras  |
| NFR-04 | SEO             | Metadata title, description, dan social sharing metadata   |
| NFR-05 | Maintainability | Komponen dan data dipisahkan secara terstruktur            |
| NFR-06 | Browser         | Mendukung browser modern                                   |
| NFR-07 | Security        | Tidak menyimpan data pelanggan atau kredensial di frontend |
| NFR-08 | Usability       | CTA pemesanan mudah ditemukan dan digunakan                |

---

## 8. Responsive Design

### Desktop

- Navbar horizontal.
- Hero menggunakan layout dua kolom atau komposisi editorial.
- Katalog 3–4 kolom sesuai lebar layar.
- Dekorasi visual lebih ekspresif.
- CTA tetap terlihat jelas.

### Tablet

- Hero dapat berubah menjadi komposisi vertikal.
- Katalog 2 kolom.
- Ukuran dekorasi disesuaikan.
- Navigasi tetap mudah digunakan.

### Mobile

- Navbar menggunakan hamburger menu.
- Hero disusun vertikal.
- CTA memiliki area sentuh yang nyaman.
- Katalog 1–2 kolom sesuai lebar layar.
- Tidak boleh ada horizontal overflow.
- Teks dan harga mudah dibaca.
- Animasi dekoratif dikurangi bila mengganggu performa.

---

## 9. SEO dan Content Requirements

Rekomendasi awal:

**Meta title**
`Flower Shop | Beautiful Bouquets for Every Moment`

**Meta description**
`Discover beautiful flower bouquets for birthdays, celebrations, and special moments. Explore our flower collection and order easily via WhatsApp.`

Ketentuan:

- Setiap gambar produk memiliki alt text deskriptif.
- Gunakan satu H1 utama.
- Heading section disusun secara hierarkis.
- URL dan metadata mudah dipahami.
- Tambahkan Open Graph image untuk preview ketika link dibagikan.
- Jangan memasukkan klaim atau informasi toko yang belum dikonfirmasi.

---

## 10. Acceptance Criteria

Website dianggap memenuhi MVP apabila:

- [ ] Landing page dapat dibuka tanpa error.
- [ ] Semua section utama tersedia.
- [ ] Identitas visual sesuai arahan: putih, biru, colorful, playful, dan energetic.
- [ ] Navbar mengarah ke section yang benar.
- [ ] Seluruh produk menampilkan gambar, nama, deskripsi, dan harga.
- [ ] Harga menggunakan format Rupiah.
- [ ] Tombol setiap produk membuka nomor WhatsApp `6285892174079`.
- [ ] Pesan WhatsApp menyebutkan nama produk yang dipilih.
- [ ] CTA umum membuka WhatsApp dengan pesan umum.
- [ ] Website responsif di mobile, tablet, dan desktop.
- [ ] Tidak ada gambar rusak atau link yang salah.
- [ ] Navigasi dapat digunakan dengan keyboard.
- [ ] Metadata dasar SEO telah dipasang.
- [ ] Tidak ada harga dummy yang tertinggal saat production.

---

## 11. Scope dan Prioritas Pengembangan

### Phase 1 — MVP

1. Setup Nuxt 4, TypeScript, dan Tailwind CSS.
2. Setup typography, color tokens, dan global styles.
3. Membuat navbar dan hero.
4. Membuat about section.
5. Membuat data katalog dan product card.
6. Mengintegrasikan WhatsApp CTA per produk.
7. Membuat how-to-order, final CTA, dan footer.
8. Responsive refinement.
9. SEO dasar dan testing.

### Phase 2 — Enhancement

- Filter kategori.
- Testimoni pelanggan jika tersedia.
- Galeri foto.
- Integrasi Instagram.
- Animasi dan micro-interaction tambahan.
- Analytics untuk mengukur klik WhatsApp.

### Phase 3 — Future (Opsional)

- CMS atau dashboard admin.
- Pengelolaan katalog tanpa mengubah source code.
- Manajemen stok.
- Formulir permintaan bouquet custom.

---

## 12. Risiko dan Catatan

| Risiko                      | Mitigasi                                                 |
| --------------------------- | -------------------------------------------------------- |
| Foto produk tidak tersedia  | Gunakan placeholder sementara dan ganti dengan foto asli |
| Harga belum pasti           | Tandai sebagai dummy selama development                  |
| Nomor WhatsApp salah format | Uji URL dengan format internasional                      |
| Desain terlalu ramai        | Jaga whitespace, hirarki visual, dan keterbacaan         |
| Gambar memperlambat website | Kompres gambar dan gunakan format WebP/AVIF              |
| Klaim toko tidak akurat     | Konfirmasi seluruh konten kepada pemilik                 |

---

## 13. Informasi yang Perlu Dikonfirmasi

Sebelum website dipublikasikan, konfirmasi:

1. Nama resmi toko dan logo.
2. Daftar produk bunga yang benar.
3. Foto asli masing-masing produk.
4. Harga aktual setiap produk.
5. Deskripsi dan kategori produk.
6. Apakah tersedia layanan custom bouquet.
7. Alamat atau area layanan jika ingin ditampilkan.
8. Jam operasional jika ingin ditampilkan.
9. Akun Instagram atau media sosial lain jika ingin dihubungkan.

---

## 14. Definisi Sukses

Keberhasilan MVP dinilai dari:

- Pengunjung dapat memahami produk dan harga dengan cepat.
- Pengunjung dapat menemukan CTA WhatsApp tanpa kesulitan.
- Klik pemesanan produk menghasilkan chat dengan nama produk yang tepat.
- Website tampil konsisten di berbagai ukuran layar.
- Visual website membangun identitas brand yang kreatif, menyenangkan, dan mudah diingat.

**Prinsip utama produk:** Make flower shopping feel like opening a little box of happiness — colorful, simple, and delightful.
"""

output_path = "/mnt/data/prd.md"
pypandoc.convert_text(content, "md", format="md", outputfile=output_path, extra_args=["--standalone"])
print(f"Created: {output_path}")

## CLEAN CODE

WAJIB MELAKUKAN REUSABLE COMPONENT JIKA ADA CARD ATAU APAPUN ITU, PISAHKAN DATA KEDALAM file data.ts
