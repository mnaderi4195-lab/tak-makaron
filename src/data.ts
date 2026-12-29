
import { catalogPart1 } from './catalog-part1'
import { catalogPart2 } from './catalog-part2'

export interface Category {
  title: string
  note: string
  image: string
}

export interface Product {
  name: string
  weight?: string
  size?: string
  tag: string
  image: string
}

export interface Recipe {
  title: string
  summary: string
  time: string
  image: string
}

const webpImages = new Set([
  'alphabet.jpg',
  'bells.jpg',
  'butterfly.jpg',
  'horse.jpg',
  'farfalle.jpg',
  'lasagna-250.png',
  'lasagna-450.png',
  'penne.jpg',
  'picotak-banana.png',
  'picotak-chocolate.png',
  'picotak-milky.jpg',
  'picotak-orange.jpg',
  'picotak-strawberry.png',
  'pizza-flour.jpg',
  'popcorn.jpg',
  'ready-pasta.jpg',
  'sponge-cake.png',
  'wheels.jpg',
])

const img = (file: string) => {
  if (file === 'pop-corn-1-1.jpg') {
    return '/images/optimized/popcorn.webp'
  }

  if (webpImages.has(file)) {
    const webpFile = file.replace(/\.(jpg|jpeg|png)$/i, '.webp')
    return `/images/optimized/${webpFile}`
  }

  return `/images/${file}`
}

export const logo = img('logo.gif')

export const navItems = [
  { label: 'دسته‌بندی‌ها', href: '#categories' },
  { label: 'محصولات منتخب', href: '#products' },
  { label: 'داستان برند', href: '#story' },
  { label: 'دستور پخت', href: '#recipes' },
]

export const categories: Category[] = [
  { title: 'پاستا', note: 'پنه، فارفاله و انواع پاستای سبزیجات', image: img('penne.jpg') },
  { title: 'لازانیا', note: 'ورق لازانیا در بسته‌های ۲۵۰ و ۴۵۰ گرمی', image: img('lasagna-450.png') },
  { title: 'پاستای شکل‌دار', note: 'شکل‌های بامزه برای سفره کودکان', image: img('butterfly.jpg') },
  { title: 'پیکوتک', note: 'تنقلات خوشمزه با طعم‌های متنوع', image: img('picotak-orange.jpg') },
  { title: 'پاپ‌کورن', note: 'ذرت بوداده برای لحظه‌های تماشا', image: img('popcorn.jpg') },
  { title: 'مخلوط‌های آماده', note: 'آرد پیتزا، پودر کیک و ادویه', image: img('sponge-cake.png') },
]

export const products: Product[] = [
  // Kids Snacks - 6 verified products
  { name: 'هیپوتاک پرتقال', tag: 'تنقلات کودکان', image: img('placeholder.svg') },
  { name: 'پیکوتک توت‌فرنگی', tag: 'تنقلات کودکان', image: img('picotak-strawberry.png') },
  { name: 'پیکوتک موز یونیکورن', tag: 'تنقلات کودکان', image: img('picotak-banana.png') },
  { name: 'پیکوتک شکلات یونیکورن', tag: 'تنقلات کودکان', image: img('picotak-chocolate.png') },
  { name: 'پیکوتک شیری', weight: '۳۰۰ گرم', tag: 'تنقلات کودکان', image: img('picotak-milky.jpg') },
  { name: 'پیکوتک پرتقال', weight: '۳۰۰ گرم', tag: 'تنقلات کودکان', image: img('picotak-orange.jpg') },

  // Pasta - 5 verified products (including educational)
  { name: 'لازانیا', weight: '۲۵۰ گرم', tag: 'پاستا', image: img('lasagna-250.png') },
  { name: 'لازانیا', weight: '۴۵۰ گرم', tag: 'پاستا', image: img('lasagna-450.png') },
  { name: 'پنه ریگاته', tag: 'پاستا', image: img('penne.jpg') },
  { name: 'پنه ریگاته سبزیجات', tag: 'پاستا', image: img('placeholder.svg') },
  { name: 'پاستای الفبای آموزشی', tag: 'پاستا', image: img('alphabet.jpg') },

  // Other products - 4 verified products
  { name: 'پاستای آماده سبزیجات', tag: 'آماده پخت', image: img('ready-pasta.jpg') },
  { name: 'آرد پیتزا', weight: '۵۰۰ گرم', tag: 'آماده پخت', image: img('pizza-flour.jpg') },
  { name: 'پاپ کورن', tag: 'تنقلات', image: img('pop-corn-1-1.jpg') },
  { name: 'پاستای الفبای آموزشی ۳', tag: 'پاستا', image: img('placeholder.svg') },
  ...catalogPart1,
  ...catalogPart2,
]

export const featuredProducts: Product[] = [
  products[6], // لازانیا ۲۵۰ گرم
  products[8], // پنه ریگاته
  {
    name: 'پاستا',
    tag: 'پاستا',
    image: img('bells.jpg'),
  },
  products[1], // پیکوتک توت‌فرنگی
  products[12], // آرد پیتزا
  {
    name: 'مینی کروسان پیکوتک',
    tag: 'تنقلات کودکان',
    image: img('mini-croissant-picotak.webp.webp'),
  },
]

export const recipes: Recipe[] = [
  {
    title: 'پاستای سبزیجات خانگی',
    summary: 'پنه را آبکش کنید، با سبزیجات تازه و کمی سیر تفت دهید و گرم سرو کنید.',
    time: '۲۰ دقیقه',
    image: img('cooking.jpg'),
  },
  {
    title: 'پیتزای دست‌ساز',
    summary: 'خمیر را با آرد پیتزا آماده کنید، رویه دلخواه بچینید و در فر داغ بپزید.',
    time: '۴۵ دقیقه',
    image: img('pizza-flour.jpg'),
  },
  {
    title: 'کیک اسفنجی ساده',
    summary: 'پودر کیک را طبق دستور روی بسته مخلوط کنید و برای عصرانه‌ای گرم و معطر بپزید.',
    time: '۳۵ دقیقه',
    image: img('sponge-cake.png'),
  },
]

export const gallery: string[] = [
  img('alphabet.jpg'),
  img('bells.jpg'),
  img('wheels.jpg'),
  img('horse.jpg'),
]
