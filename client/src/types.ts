export interface PG {
  id: number;
  title: string;
  description: string;
  rent: number;
  advance: number;
  security: number;
  location: string;
  type: 'Boys' | 'Girls' | 'Unisex';
  amenities: string[];
  images: string[];
  created_at: string;
}

export interface Booking {
  id: number;
  pg_id: number;
  user_name: string;
  user_email: string;
  status: string;
  booking_date: string;
}

export interface Payment {
  id: number;
  pg_id: number;
  user_email: string;
  amount: number;
  month: string;
  status: string;
  created_at: string;
}
