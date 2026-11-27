'use client';

import {
  INITIAL_ACTIVATION_CODES,
  INITIAL_LANDMARKS,
  INITIAL_PRODUCTS,
  INITIAL_REVIEWS,
  type DemoActivationCodeRecord,
  type LandmarkRecord,
  type ProductEdition,
  type ReviewItem,
} from '@/data/hanoi-data';
import { LOCATION_CATEGORIES } from '@/constants';

export interface StoredOrderItem {
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

export interface StoredOrder {
  id: string;
  order_code: string;
  user_email: string | null;
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  shipping_address: string;
  shipping_district?: string;
  shipping_city: string;
  payment_method: 'cod' | 'bank_transfer';
  note?: string;
  subtotal: number;
  shipping_fee: number;
  total_amount: number;
  status: 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'cancelled';
  payment_status: 'pending' | 'paid';
  items: StoredOrderItem[];
  created_at: string;
}

export interface StoredGameSession {
  id: string;
  code: string;
  routeSlug: string;
  routeName: string;
  userEmail: string | null;
  playerName: string;
  status: 'active' | 'completed';
  currentPuzzleIndex: number;
  totalPuzzles: number;
  score: number;
  maxScore: number;
  completedPuzzleIds: string[];
  hintsUsedByPuzzle: Record<string, number[]>;
  attemptsByPuzzle: Record<string, number>;
  startedAt: string;
  completedAt: string | null;
}

export interface StoredContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  created_at: string;
}

export interface AdminCategoryRecord {
  id: string;
  name: string;
  slug: string;
  icon: string;
  order: number;
}

const KEYS = {
  orders: 'hmb-local-orders',
  sessions: 'hmb-local-game-sessions',
  reviews: 'hmb-local-reviews',
  helpful: 'hmb-local-helpful-reviews',
  messages: 'hmb-local-contact-messages',
  products: 'hmb-local-products',
  locations: 'hmb-local-locations',
  categories: 'hmb-local-categories',
  codes: 'hmb-local-activation-codes',
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
}

/* ---- Orders ---- */
export function getLocalOrders(): StoredOrder[] {
  return readJson<StoredOrder[]>(KEYS.orders, []);
}

export function saveLocalOrder(order: StoredOrder): StoredOrder[] {
  const current = getLocalOrders();
  const next = [order, ...current.filter((o) => o.order_code !== order.order_code)];
  writeJson(KEYS.orders, next);
  return next;
}

export function updateLocalOrderStatus(
  orderCode: string,
  status: StoredOrder['status'],
  paymentStatus?: StoredOrder['payment_status']
): StoredOrder[] {
  const next = getLocalOrders().map((o) =>
    o.order_code === orderCode
      ? { ...o, status, payment_status: paymentStatus ?? o.payment_status }
      : o
  );
  writeJson(KEYS.orders, next);
  return next;
}

/* ---- Game Sessions ---- */
export function getLocalGameSessions(): StoredGameSession[] {
  return readJson<StoredGameSession[]>(KEYS.sessions, []);
}

export function saveLocalGameSession(session: StoredGameSession): StoredGameSession[] {
  const current = getLocalGameSessions();
  const idx = current.findIndex((s) => s.id === session.id);
  const next =
    idx >= 0
      ? current.map((s) => (s.id === session.id ? session : s))
      : [session, ...current];
  writeJson(KEYS.sessions, next);
  return next;
}

/* ---- Reviews ---- */
export function getLocalReviews(): ReviewItem[] {
  return readJson<ReviewItem[]>(KEYS.reviews, INITIAL_REVIEWS);
}

export function saveLocalReviews(reviews: ReviewItem[]): void {
  writeJson(KEYS.reviews, reviews);
}

export function addLocalReview(review: ReviewItem): ReviewItem[] {
  const next = [review, ...getLocalReviews()];
  saveLocalReviews(next);
  return next;
}

export function getHelpfulVotes(): string[] {
  return readJson<string[]>(KEYS.helpful, []);
}

export function toggleHelpfulVote(reviewId: string): { reviews: ReviewItem[]; votedIds: string[] } {
  const voted = new Set(getHelpfulVotes());
  const alreadyVoted = voted.has(reviewId);
  if (alreadyVoted) voted.delete(reviewId);
  else voted.add(reviewId);
  const votedIds = Array.from(voted);
  writeJson(KEYS.helpful, votedIds);

  const reviews = getLocalReviews().map((r) =>
    r.id === reviewId
      ? { ...r, helpfulCount: Math.max(0, r.helpfulCount + (alreadyVoted ? -1 : 1)) }
      : r
  );
  saveLocalReviews(reviews);
  return { reviews, votedIds };
}

/* ---- Contact Messages ---- */
export function getLocalMessages(): StoredContactMessage[] {
  return readJson<StoredContactMessage[]>(KEYS.messages, []);
}

export function addLocalMessage(msg: StoredContactMessage): StoredContactMessage[] {
  const next = [msg, ...getLocalMessages()];
  writeJson(KEYS.messages, next);
  return next;
}

export function updateLocalMessageStatus(
  id: string,
  status: StoredContactMessage['status']
): StoredContactMessage[] {
  const next = getLocalMessages().map((m) => (m.id === id ? { ...m, status } : m));
  writeJson(KEYS.messages, next);
  return next;
}

/* ---- Catalog / Admin Collections ---- */
export function getLocalProducts(): ProductEdition[] {
  return readJson<ProductEdition[]>(KEYS.products, INITIAL_PRODUCTS);
}

export function saveLocalProducts(products: ProductEdition[]): void {
  writeJson(KEYS.products, products);
}

export function getLocalLocations(): LandmarkRecord[] {
  const stored = readJson<LandmarkRecord[] | null>(KEYS.locations, null);
  if (!stored || stored.length === 0) return INITIAL_LANDMARKS;
  const existingSlugs = new Set(stored.map((l) => l.slug));
  const missingDefaults = INITIAL_LANDMARKS.filter((l) => !existingSlugs.has(l.slug));
  return missingDefaults.length > 0 ? [...stored, ...missingDefaults] : stored;
}

export function saveLocalLocations(locations: LandmarkRecord[]): void {
  writeJson(KEYS.locations, locations);
}

export function getLocalCategories(): AdminCategoryRecord[] {
  const defaults: AdminCategoryRecord[] = LOCATION_CATEGORIES.map((c, idx) => ({
    id: `cat-${idx + 1}`,
    name: c.name,
    slug: c.slug,
    icon: c.icon,
    order: idx + 1,
  }));
  return readJson<AdminCategoryRecord[]>(KEYS.categories, defaults);
}

export function saveLocalCategories(categories: AdminCategoryRecord[]): void {
  writeJson(KEYS.categories, categories);
}

export function getLocalCodes(): DemoActivationCodeRecord[] {
  return readJson<DemoActivationCodeRecord[]>(KEYS.codes, INITIAL_ACTIVATION_CODES);
}

export function saveLocalCodes(codes: DemoActivationCodeRecord[]): void {
  writeJson(KEYS.codes, codes);
}
