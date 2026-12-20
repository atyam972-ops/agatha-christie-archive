export type Lang = 'en' | 'ar';

export type Book = {
  id: number;
  slug: string;
  sort_order: number;
  title_en: string;
  title_ar: string;
  year: number;
  series_en: string;
  series_ar: string;
  genre_en: string;
  genre_ar: string;
  pages: number;
  publisher: string;
  price: number;
  stock: number;
  rating: number;
  cover_style: string;
  synopsis_en: string;
  synopsis_ar: string;
  trivia_en: string;
  trivia_ar: string;
  created_at?: string;
  updated_at?: string;
};

export type OrderStatus = 'new' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled';

export const ORDER_STATUSES: OrderStatus[] = ['new', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'];

export type OrderItem = {
  id: number;
  order_id: number;
  book_id: number;
  slug: string;
  title_en: string;
  title_ar: string;
  unit_price: number;
  qty: number;
};

export type Order = {
  id: number;
  order_code: string;
  customer_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  notes: string;
  payment_method: string;
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  created_at: string;
  items?: OrderItem[];
};

export type CartItem = {
  bookId: number;
  slug: string;
  title_en: string;
  title_ar: string;
  series_en: string;
  series_ar: string;
  year: number;
  price: number;
  stock: number;
  cover_style: string;
  qty: number;
};

export type JournalEntry = {
  id: string;
  date_label: string;
  dateline: string;
  category: string;
  headline: string;
  standfirst: string;
  body: string[];
  source: string;
  image: string;
  image_alt: string;
  image_credit: string;
};

export type JournalSeed = {
  slug: string;
  sort_order: number;
  date_label_en: string;
  date_label_ar: string;
  dateline_en: string;
  dateline_ar: string;
  category_en: string;
  category_ar: string;
  headline_en: string;
  headline_ar: string;
  standfirst_en: string;
  standfirst_ar: string;
  body_en: string;
  body_ar: string;
  source: string;
  image: string;
  image_alt_en: string;
  image_credit: string;
};

export const FREE_SHIPPING_THRESHOLD = 75;
export const SHIPPING_FLAT = 6;
