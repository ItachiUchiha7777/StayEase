export interface PG {
  id: number;
  title: string;
  description: string;
  location: string;
  rent: number;
  advance: number;
  security: number;
  type: 'Boys' | 'Girls' | 'Unisex';
  amenities: string[];
  images: string[];
}

export interface Payment {
  id: number;
  pg_id: number;
  amount: number;
  month: string;
  status: string;
  created_at: string;
}

export interface UserType {
  id: number;
  name: string;
  email: string;
}

export type ViewType = 'browse' | 'list' | 'details' | 'profile' | 'login' | 'register';
