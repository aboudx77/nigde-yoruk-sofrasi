export type Language = 'tr' | 'en';

export interface MenuItem {
  id: string;
  name_tr: string;
  name_en: string;
  price: number;
  is_popular?: boolean;
  is_chef_pick?: boolean;
  is_vegetarian?: boolean;
  serves?: string;
  description_tr?: string;
  description_en?: string;
  side_dishes_tr?: string;
  side_dishes_en?: string;
  allergens?: string[];
  image?: string;
}

export interface MenuCategory {
  category_id: string;
  category_name_tr: string;
  category_name_en: string;
  items: MenuItem[];
}

export interface FeastItem {
  item: MenuItem;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date_tr: string;
  date_en: string;
  comment_tr: string;
  comment_en: string;
  highlight_tr: string;
  highlight_en: string;
}

export interface GalleryPhoto {
  id: string;
  title_tr: string;
  title_en: string;
  category: 'food' | 'ambience' | 'prep';
  url: string;
}
