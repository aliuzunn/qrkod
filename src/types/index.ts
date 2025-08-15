export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  available: boolean;
  ingredients?: string[];
  allergens?: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  order: number;
}

export interface Restaurant {
  name: string;
  description: string;
  logo?: string;
  phone: string;
  address: string;
  wifiPassword: string;
  socialMedia: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
    website?: string;
  };
}

export interface AppSettings {
  restaurant: Restaurant;
  categories: Category[];
  menuItems: MenuItem[];
  theme: 'light' | 'dark';
}