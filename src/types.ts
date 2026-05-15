export type Language = 'ru' | 'en' | 'ky';

export interface Place {
  id: string;
  name: { [key in Language]: string };
  category: string;
  description: { [key in Language]: string };
  history: { [key in Language]: string };
  images: string[];
  rating: number;
  reviewsCount: number;
  coordinates: {
    lat: number;
    lng: number;
  };
  twoGisId?: string;
  price?: { [key in Language]: string };
  hours?: { [key in Language]: string };
  bestTime?: { [key in Language]: string };
  weather?: string;
}

export type Category = 'mountains' | 'lakes' | 'parks' | 'restaurants' | 'hotels' | 'history' | 'entertainment';

export interface CategoryInfo {
  id: Category;
  label: { [key in Language]: string };
  icon: string;
}
