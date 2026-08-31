export interface Product {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  description: string;
  image_url: string;
  gallery: string[];
  price: number;
  old_price?: number;
  discount?: number;
  currency: string;
  affiliate_url: string;
  cta_text: string;
  badge?: 'Best Seller' | 'Trending' | "Editor's Pick" | 'New' | 'Hot Deal' | 'None';
  features: string[];
  category_id: string;
  tag_ids: string[];
  status: 'published' | 'draft';
  is_featured: boolean;
  is_trending: boolean;
  click_count: number;
  rating: number;
  rating_count: number;
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  created_at: string;
  updated_at: string;
  published_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  image_url?: string;
  is_active: boolean;
  display_order: number;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  color?: string;
}

export interface MediaItem {
  id: string;
  name?: string;
  filename?: string;
  url: string;
  size?: string;
  size_bytes?: number;
  type?: string;
  mime_type?: string;
  created_at: string;
}

export interface SearchHistoryItem {
  id: string;
  query: string;
  count: number;
  last_searched_at: string;
  results_count: number;
}

export type SearchLog = SearchHistoryItem;

export interface ClickLog {
  id: string;
  product_id: string;
  product_title?: string;
  timestamp: string;
  created_at?: string;
  referrer: string;
  user_agent?: string;
}

export interface SiteSettings {
  site_name: string;
  site_tagline: string;
  site_description: string;
  logo_url: string;
  favicon_url: string;
  public_url: string;
  admin_email: string;
  contact_email?: string;
  footer_copyright: string;
  currency_symbol: string;
  default_currency?: string;
  amazon_associate_id: string;
  amazon_affiliate_tag?: string;
  default_cta_text: string;
  affiliate_disclosure: string;
  announcement_text: string;
  announcement_link: string;
  show_announcement: boolean;
  announcement_enabled?: boolean;
  default_seo_title: string;
  default_seo_description: string;
  social_links: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
    youtube?: string;
    telegram?: string;
    pinterest?: string;
  };
}

export interface AdminUser {
  id: string;
  email: string;
  password_hash: string;
  name: string;
  avatar_url: string;
  role: 'admin' | 'editor';
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
  status: 'unread' | 'read';
}

export interface DatabaseSchema {
  products: Product[];
  categories: Category[];
  tags: Tag[];
  media: MediaItem[];
  search_history: SearchHistoryItem[];
  click_tracking: ClickLog[];
  settings: SiteSettings;
  admin_users: AdminUser[];
  contact_messages: ContactMessage[];
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
