export type Category = 'transport' | 'dining' | 'housing' | 'tourism' | 'jobs' | 'admin' | 'community';

export interface Location {
  id: string;
  name: string;
  category: Category;
  description: string;
  address: string;
  rating: number;
  reviews: number;
  imageUrl: string;
  tags: string[];
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role: 'user' | 'admin' | 'partner';
  hometown?: string;
  currentCity?: string;
}

export interface Guide {
  id: string;
  title: string;
  category: Category;
  content: string; // Markdown
  authorId: string;
  createdAt: string;
}
