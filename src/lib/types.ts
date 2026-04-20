export interface Review {
  id: string;
  title: string;
  content: string;
  author: string;
  category: CategorySlug;
  drinkName: string;
  rating: number;
  imageUrl?: string;
  createdAt: string;
  comments: Comment[];
  isHongPick?: boolean;
  hongFeedback?: string;
}

export interface Comment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
}

export interface Store {
  id: string;
  name: string;
  address: string;
  phone: string;
  categories: CategorySlug[];
  description: string;
  rating: number;
  imageUrl?: string;
}

export interface BannerAd {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  linkUrl: string;
  sponsor: string;
  position: 'hero' | 'sidebar' | 'inline' | 'footer';
}

export type CategorySlug = 'soju' | 'beer' | 'spirits' | 'wine' | 'whiskey' | 'cocktail';

export interface Category {
  slug: CategorySlug;
  name: string;
  icon: string;
  description: string;
  color: string;
}

export interface Recommendation {
  id: string;
  type: 'beginner' | 'heavy' | 'hangover';
  title: string;
  description: string;
  items: RecommendationItem[];
}

export interface RecommendationItem {
  name: string;
  description: string;
  icon: string;
  link?: string;
  category?: CategorySlug;
}

export interface PickCollection {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  image: string;
  items: PickItem[];
}

export interface PickItem {
  name: string;
  price: string;
  where: string;
  desc: string;
  rating: number;
  icon: string;
}

export interface Drink {
  id: string;
  name: string;
  category: CategorySlug;
  tagline: string;
  image: string;
  abv?: string;
  origin?: string;
  reviews: Review[];
  avgRating: number;
  reviewCount: number;
  ratingDist: number[]; // [1점, 2점, 3점, 4점, 5점] 개수
}

export interface Gathering {
  id: string;
  title: string;
  description: string;
  host: string;
  date: string;
  time: string;
  location: string;
  maxMembers: number;
  currentMembers: number;
  category: CategorySlug | 'all';
  tags: string[];
  status: 'open' | 'full' | 'closed';
}
