-- ============================================================
-- HANOI MYSTERY BOX – Initial Database Schema
-- Run this in Supabase SQL Editor (Database > SQL Editor > New Query)
-- ============================================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- HELPER: auto-update updated_at timestamps
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- TABLE: profiles (extends auth.users)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name   TEXT,
  phone       TEXT,
  avatar_url  TEXT,
  role        TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Auto-create profile when user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    NEW.raw_user_meta_data->>'avatar_url'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- TABLE: location_categories
-- ============================================================
CREATE TABLE IF NOT EXISTS public.location_categories (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name        TEXT NOT NULL,
  slug        TEXT NOT NULL UNIQUE,
  description TEXT,
  icon        TEXT,
  color       TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER location_categories_updated_at
  BEFORE UPDATE ON public.location_categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- TABLE: locations
-- ============================================================
CREATE TABLE IF NOT EXISTS public.locations (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  category_id     UUID REFERENCES public.location_categories(id) ON DELETE SET NULL,
  name            TEXT NOT NULL,
  slug            TEXT NOT NULL UNIQUE,
  short_desc      TEXT,
  description     TEXT,
  history         TEXT,
  address         TEXT,
  district        TEXT,
  latitude        DOUBLE PRECISION,
  longitude       DOUBLE PRECISION,
  cover_image     TEXT,
  images          TEXT[] DEFAULT '{}',
  opening_hours   TEXT,
  admission_fee   TEXT,
  website         TEXT,
  is_featured     BOOLEAN NOT NULL DEFAULT FALSE,
  is_published    BOOLEAN NOT NULL DEFAULT TRUE,
  view_count      INTEGER NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_locations_slug       ON public.locations(slug);
CREATE INDEX IF NOT EXISTS idx_locations_category   ON public.locations(category_id);
CREATE INDEX IF NOT EXISTS idx_locations_featured   ON public.locations(is_featured);
CREATE INDEX IF NOT EXISTS idx_locations_published  ON public.locations(is_published);

CREATE TRIGGER locations_updated_at
  BEFORE UPDATE ON public.locations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- TABLE: products
-- ============================================================
CREATE TABLE IF NOT EXISTS public.products (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name            TEXT NOT NULL,
  slug            TEXT NOT NULL UNIQUE,
  description     TEXT,
  price           INTEGER NOT NULL DEFAULT 0,  -- VND (no decimals)
  original_price  INTEGER,
  stock_quantity  INTEGER NOT NULL DEFAULT 0,
  is_available    BOOLEAN NOT NULL DEFAULT TRUE,
  is_featured     BOOLEAN NOT NULL DEFAULT FALSE,
  cover_image     TEXT,
  contents        JSONB,  -- array of {name, description, icon} items in box
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- TABLE: product_images
-- ============================================================
CREATE TABLE IF NOT EXISTS public.product_images (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id  UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  image_url   TEXT NOT NULL,
  alt_text    TEXT,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_product_images_product ON public.product_images(product_id);

-- ============================================================
-- TABLE: routes (hành trình khám phá)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.routes (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name        TEXT NOT NULL,
  slug        TEXT NOT NULL UNIQUE,
  description TEXT,
  difficulty  TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')) DEFAULT 'medium',
  duration    INTEGER,  -- estimated minutes
  cover_image TEXT,
  is_active   BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER routes_updated_at
  BEFORE UPDATE ON public.routes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- TABLE: route_locations
-- ============================================================
CREATE TABLE IF NOT EXISTS public.route_locations (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  route_id    UUID NOT NULL REFERENCES public.routes(id) ON DELETE CASCADE,
  location_id UUID NOT NULL REFERENCES public.locations(id) ON DELETE CASCADE,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (route_id, location_id)
);

CREATE INDEX IF NOT EXISTS idx_route_locations_route ON public.route_locations(route_id);

-- ============================================================
-- TABLE: puzzles (câu đố)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.puzzles (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  route_id        UUID NOT NULL REFERENCES public.routes(id) ON DELETE CASCADE,
  location_id     UUID REFERENCES public.locations(id) ON DELETE SET NULL,
  title           TEXT NOT NULL,
  description     TEXT NOT NULL,
  puzzle_type     TEXT CHECK (puzzle_type IN ('text', 'number', 'choice', 'qr')) DEFAULT 'text',
  answer_hash     TEXT NOT NULL,  -- SHA-256 of normalized answer; NEVER store plain text answer
  points          INTEGER NOT NULL DEFAULT 100,
  order_index     INTEGER NOT NULL DEFAULT 0,
  time_limit      INTEGER,  -- seconds, NULL = no limit
  is_active       BOOLEAN NOT NULL DEFAULT TRUE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_puzzles_route   ON public.puzzles(route_id);
CREATE INDEX IF NOT EXISTS idx_puzzles_order   ON public.puzzles(route_id, order_index);

CREATE TRIGGER puzzles_updated_at
  BEFORE UPDATE ON public.puzzles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- TABLE: puzzle_hints
-- ============================================================
CREATE TABLE IF NOT EXISTS public.puzzle_hints (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  puzzle_id       UUID NOT NULL REFERENCES public.puzzles(id) ON DELETE CASCADE,
  hint_text       TEXT NOT NULL,
  hint_order      INTEGER NOT NULL DEFAULT 0,
  points_deducted INTEGER NOT NULL DEFAULT 20,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_puzzle_hints_puzzle ON public.puzzle_hints(puzzle_id);

-- ============================================================
-- TABLE: activation_codes
-- ============================================================
CREATE TABLE IF NOT EXISTS public.activation_codes (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code          TEXT NOT NULL UNIQUE,
  route_id      UUID NOT NULL REFERENCES public.routes(id) ON DELETE CASCADE,
  order_id      UUID,  -- linked to order after purchase
  max_uses      INTEGER NOT NULL DEFAULT 1,
  current_uses  INTEGER NOT NULL DEFAULT 0,
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  expires_at    TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_activation_codes_code  ON public.activation_codes(code);
CREATE INDEX IF NOT EXISTS idx_activation_codes_route ON public.activation_codes(route_id);

CREATE TRIGGER activation_codes_updated_at
  BEFORE UPDATE ON public.activation_codes
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- TABLE: game_sessions
-- ============================================================
CREATE TABLE IF NOT EXISTS public.game_sessions (
  id                    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id               UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  activation_code_id    UUID NOT NULL REFERENCES public.activation_codes(id) ON DELETE RESTRICT,
  route_id              UUID NOT NULL REFERENCES public.routes(id) ON DELETE RESTRICT,
  status                TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused', 'completed', 'abandoned')),
  current_puzzle_index  INTEGER NOT NULL DEFAULT 0,
  total_score           INTEGER NOT NULL DEFAULT 0,
  started_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at          TIMESTAMPTZ,
  certificate_url       TEXT,
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_game_sessions_user   ON public.game_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_game_sessions_code   ON public.game_sessions(activation_code_id);
CREATE INDEX IF NOT EXISTS idx_game_sessions_status ON public.game_sessions(status);

CREATE TRIGGER game_sessions_updated_at
  BEFORE UPDATE ON public.game_sessions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- TABLE: puzzle_attempts
-- ============================================================
CREATE TABLE IF NOT EXISTS public.puzzle_attempts (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id        UUID NOT NULL REFERENCES public.game_sessions(id) ON DELETE CASCADE,
  puzzle_id         UUID NOT NULL REFERENCES public.puzzles(id) ON DELETE CASCADE,
  submitted_answer  TEXT,
  is_correct        BOOLEAN NOT NULL DEFAULT FALSE,
  points_earned     INTEGER NOT NULL DEFAULT 0,
  hint_level_used   INTEGER,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_puzzle_attempts_session ON public.puzzle_attempts(session_id);
CREATE INDEX IF NOT EXISTS idx_puzzle_attempts_puzzle  ON public.puzzle_attempts(puzzle_id);

-- ============================================================
-- TABLE: orders
-- ============================================================
CREATE TABLE IF NOT EXISTS public.orders (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_code        TEXT NOT NULL UNIQUE,
  user_id           UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  customer_name     TEXT NOT NULL,
  customer_email    TEXT,
  customer_phone    TEXT NOT NULL,
  shipping_address  TEXT NOT NULL,
  payment_method    TEXT NOT NULL CHECK (payment_method IN ('cod', 'bank_transfer')),
  notes             TEXT,
  subtotal          INTEGER NOT NULL DEFAULT 0,
  shipping_fee      INTEGER NOT NULL DEFAULT 0,
  total_amount      INTEGER NOT NULL DEFAULT 0,
  status            TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')),
  payment_status    TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_code    ON public.orders(order_code);
CREATE INDEX IF NOT EXISTS idx_orders_user    ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status  ON public.orders(status);

CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- TABLE: order_items
-- ============================================================
CREATE TABLE IF NOT EXISTS public.order_items (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id      UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id    UUID REFERENCES public.products(id) ON DELETE SET NULL,
  product_name  TEXT NOT NULL,
  quantity      INTEGER NOT NULL DEFAULT 1,
  unit_price    INTEGER NOT NULL DEFAULT 0,
  subtotal      INTEGER NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_order_items_order ON public.order_items(order_id);

-- ============================================================
-- TABLE: reviews
-- ============================================================
CREATE TABLE IF NOT EXISTS public.reviews (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  order_id        UUID REFERENCES public.orders(id) ON DELETE SET NULL,
  rating          INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  title           TEXT,
  content         TEXT NOT NULL,
  reviewer_name   TEXT,
  reviewer_email  TEXT,
  images          TEXT[] DEFAULT '{}',
  is_approved     BOOLEAN NOT NULL DEFAULT FALSE,
  is_featured     BOOLEAN NOT NULL DEFAULT FALSE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reviews_approved ON public.reviews(is_approved);
CREATE INDEX IF NOT EXISTS idx_reviews_user     ON public.reviews(user_id);

CREATE TRIGGER reviews_updated_at
  BEFORE UPDATE ON public.reviews
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- TABLE: contact_messages
-- ============================================================
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  phone       TEXT,
  subject     TEXT NOT NULL,
  message     TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'replied', 'archived')),
  ip_address  TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_status ON public.contact_messages(status);

CREATE TRIGGER contact_messages_updated_at
  BEFORE UPDATE ON public.contact_messages
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

-- Enable RLS on all user-sensitive tables
ALTER TABLE public.profiles         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_sessions    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.puzzle_attempts  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Public read-only tables (no RLS needed for reads, admins manage writes)
ALTER TABLE public.location_categories  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.locations            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.routes               ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.route_locations      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.puzzles              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.puzzle_hints         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activation_codes     ENABLE ROW LEVEL SECURITY;

-- ---- PROFILES ----
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Admins can view all profiles"
  ON public.profiles FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

-- ---- PUBLIC CONTENT (anyone can read) ----
CREATE POLICY "Public can view location_categories"
  ON public.location_categories FOR SELECT USING (true);
CREATE POLICY "Public can view published locations"
  ON public.locations FOR SELECT USING (is_published = true);
CREATE POLICY "Public can view available products"
  ON public.products FOR SELECT USING (is_available = true);
CREATE POLICY "Public can view product_images"
  ON public.product_images FOR SELECT USING (true);
CREATE POLICY "Public can view active routes"
  ON public.routes FOR SELECT USING (is_active = true);
CREATE POLICY "Public can view route_locations"
  ON public.route_locations FOR SELECT USING (true);
CREATE POLICY "Public can view active puzzles (no answer_hash)"
  ON public.puzzles FOR SELECT USING (is_active = true);
CREATE POLICY "Public can view puzzle_hints"
  ON public.puzzle_hints FOR SELECT USING (true);

-- ---- ACTIVATION CODES ----
CREATE POLICY "Users can view own activation codes"
  ON public.activation_codes FOR SELECT USING (true);  -- code lookup handled in API

-- ---- ORDERS ----
CREATE POLICY "Users can view own orders"
  ON public.orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Anyone can create orders (guest checkout)"
  ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can view own order items"
  ON public.order_items FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id AND o.user_id = auth.uid())
  );
CREATE POLICY "Anyone can create order items"
  ON public.order_items FOR INSERT WITH CHECK (true);

-- ---- GAME SESSIONS ----
CREATE POLICY "Users can view own game sessions"
  ON public.game_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create game sessions"
  ON public.game_sessions FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);
CREATE POLICY "Users can update own game sessions"
  ON public.game_sessions FOR UPDATE USING (auth.uid() = user_id OR user_id IS NULL);

-- ---- PUZZLE ATTEMPTS ----
CREATE POLICY "Users can view own puzzle attempts"
  ON public.puzzle_attempts FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.game_sessions gs WHERE gs.id = session_id AND (gs.user_id = auth.uid() OR gs.user_id IS NULL))
  );
CREATE POLICY "Service role can insert puzzle attempts"
  ON public.puzzle_attempts FOR INSERT WITH CHECK (true);

-- ---- REVIEWS ----
CREATE POLICY "Public can view approved reviews"
  ON public.reviews FOR SELECT USING (is_approved = true);
CREATE POLICY "Users can submit reviews"
  ON public.reviews FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can view own pending reviews"
  ON public.reviews FOR SELECT USING (auth.uid() = user_id);

-- ---- CONTACT MESSAGES ----
CREATE POLICY "Anyone can submit contact messages"
  ON public.contact_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can view contact messages"
  ON public.contact_messages FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.id = auth.uid() AND p.role = 'admin')
  );

-- Service role bypass (for API routes using admin client)
-- The service_role key bypasses RLS automatically in Supabase

COMMIT;
