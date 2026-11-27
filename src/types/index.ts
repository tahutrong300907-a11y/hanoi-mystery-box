// Database Types for Hanoi Mystery Box
// These types mirror the Supabase database schema

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  role: 'user' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface LocationCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  icon: string | null;
  display_order: number;
  created_at: string;
}

export interface Location {
  id: string;
  name: string;
  slug: string;
  category_id: string;
  category?: LocationCategory;
  address: string;
  district: string | null;
  description: string;
  history: string | null;
  cover_image: string | null;
  gallery: string[];
  latitude: number;
  longitude: number;
  visit_info: string | null;
  is_verified: boolean;
  is_featured: boolean;
  popularity: number;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description: string | null;
  price: number | null;
  compare_price: number | null;
  cover_image: string | null;
  is_active: boolean;
  stock_quantity: number | null;
  items_description: string | null;
  faq: ProductFAQ[];
  created_at: string;
  updated_at: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  alt_text: string | null;
  display_order: number;
  created_at: string;
}

export interface Route {
  id: string;
  name: string;
  slug: string;
  description: string;
  cover_image: string | null;
  difficulty: 'easy' | 'medium' | 'hard';
  estimated_time: string | null;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface RouteLocation {
  id: string;
  route_id: string;
  location_id: string;
  location?: Location;
  order_index: number;
  clue: string | null;
}

export interface Puzzle {
  id: string;
  location_id: string;
  location?: Location;
  question: string;
  puzzle_type: 'text' | 'multiple_choice' | 'image' | 'location';
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export interface PuzzleHint {
  id: string;
  puzzle_id: string;
  hint_text: string;
  hint_level: number;
  points_deduction: number;
  created_at: string;
}

export interface ActivationCode {
  id: string;
  code: string;
  product_id: string | null;
  route_id: string | null;
  route?: Route;
  is_used: boolean;
  used_by: string | null;
  used_at: string | null;
  max_uses: number;
  current_uses: number;
  created_at: string;
  expires_at: string | null;
}

export interface GameSession {
  id: string;
  user_id: string;
  activation_code_id: string;
  route_id: string;
  route?: Route;
  status: 'active' | 'paused' | 'completed' | 'expired';
  current_puzzle_index: number;
  total_puzzles: number;
  score: number;
  started_at: string;
  completed_at: string | null;
  updated_at: string;
}

export interface PuzzleAttempt {
  id: string;
  session_id: string;
  puzzle_id: string;
  puzzle?: Puzzle;
  answer: string;
  is_correct: boolean;
  hints_used: number;
  points_earned: number;
  attempted_at: string;
}

export interface Order {
  id: string;
  order_code: string;
  user_id: string | null;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  shipping_address: string;
  shipping_district: string | null;
  shipping_city: string;
  payment_method: 'cod' | 'bank_transfer';
  shipping_fee: number;
  subtotal: number;
  total: number;
  status: 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled';
  note: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product?: Product;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface Review {
  id: string;
  user_id: string | null;
  user?: Profile;
  reviewer_name: string;
  rating: number;
  content: string;
  images: string[];
  is_sample: boolean;
  is_approved: boolean;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

// Cart types (client-side only)
export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
}

// API Response types
export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  success: boolean;
}

// Pagination
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Game types
export interface GameState {
  session: GameSession;
  currentPuzzle: Puzzle | null;
  hints: PuzzleHint[];
  attempts: PuzzleAttempt[];
  progress: number;
}
