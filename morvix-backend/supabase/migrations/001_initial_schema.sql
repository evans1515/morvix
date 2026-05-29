-- ============================================================
-- MORVIX — Schéma PostgreSQL complet (Supabase)
-- Version: 1.0.0
-- ============================================================

-- ─── EXTENSIONS ─────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm"; -- recherche full-text fuzzy

-- ─── ENUMS ───────────────────────────────────────────────────
CREATE TYPE user_role       AS ENUM ('client', 'seller', 'admin', 'super_admin');
CREATE TYPE listing_type    AS ENUM ('sale', 'rent', 'tool');
CREATE TYPE listing_status  AS ENUM ('draft', 'pending', 'active', 'reserved', 'sold', 'paused', 'expired', 'rejected');
CREATE TYPE shop_plan       AS ENUM ('PREMIUM', 'PRO', 'ULTRA');
CREATE TYPE shop_status     AS ENUM ('active', 'degraded', 'suspended', 'cancelled');
CREATE TYPE boost_status    AS ENUM ('active', 'expired', 'cancelled');
CREATE TYPE reservation_status AS ENUM ('pending', 'confirmed', 'cancelled', 'completed');
CREATE TYPE alert_type      AS ENUM ('price', 'new_listing');
CREATE TYPE fuel_type       AS ENUM ('essence', 'diesel', 'hybride', 'electrique', 'gpl');
CREATE TYPE transmission    AS ENUM ('automatique', 'manuelle');
CREATE TYPE lead_channel    AS ENUM ('whatsapp', 'call', 'reservation');
CREATE TYPE payment_status  AS ENUM ('pending', 'paid', 'failed', 'refunded');
CREATE TYPE payment_method  AS ENUM ('stripe', 'pawapay', 'card');

-- ─── TABLE: COUNTRIES ────────────────────────────────────────
CREATE TABLE countries (
  code        CHAR(2) PRIMARY KEY,          -- ISO 3166-1 alpha-2 (CI, SN, GH...)
  name_fr     VARCHAR(80)  NOT NULL,
  name_en     VARCHAR(80)  NOT NULL,
  flag        VARCHAR(10)  NOT NULL,        -- emoji drapeau
  currency    VARCHAR(10)  NOT NULL,        -- XOF, GHS, NGN...
  currency_symbol VARCHAR(5) NOT NULL,      -- F, ₵, ₦...
  phone_prefix VARCHAR(6)  NOT NULL,        -- +225, +233...
  is_active   BOOLEAN      DEFAULT TRUE,
  created_at  TIMESTAMPTZ  DEFAULT NOW()
);

INSERT INTO countries VALUES
  ('CI', 'Côte d''Ivoire', 'Ivory Coast', '🇨🇮', 'XOF', 'F',   '+225', TRUE, NOW()),
  ('SN', 'Sénégal',        'Senegal',     '🇸🇳', 'XOF', 'F',   '+221', TRUE, NOW()),
  ('ML', 'Mali',           'Mali',        '🇲🇱', 'XOF', 'F',   '+223', TRUE, NOW()),
  ('BF', 'Burkina Faso',   'Burkina Faso','🇧🇫', 'XOF', 'F',   '+226', TRUE, NOW()),
  ('TG', 'Togo',           'Togo',        '🇹🇬', 'XOF', 'F',   '+228', TRUE, NOW()),
  ('BJ', 'Bénin',          'Benin',       '🇧🇯', 'XOF', 'F',   '+229', TRUE, NOW()),
  ('NE', 'Niger',          'Niger',       '🇳🇪', 'XOF', 'F',   '+227', TRUE, NOW()),
  ('CM', 'Cameroun',       'Cameroon',    '🇨🇲', 'XAF', 'F',   '+237', TRUE, NOW()),
  ('GH', 'Ghana',          'Ghana',       '🇬🇭', 'GHS', '₵',   '+233', TRUE, NOW()),
  ('NG', 'Nigeria',        'Nigeria',     '🇳🇬', 'NGN', '₦',   '+234', TRUE, NOW()),
  ('GN', 'Guinée',         'Guinea',      '🇬🇳', 'GNF', 'FG',  '+224', TRUE, NOW()),
  ('MA', 'Maroc',          'Morocco',     '🇲🇦', 'MAD', 'DH',  '+212', TRUE, NOW()),
  ('EG', 'Égypte',         'Egypt',       '🇪🇬', 'EGP', '£',   '+20',  TRUE, NOW()),
  ('RW', 'Rwanda',         'Rwanda',      '🇷🇼', 'RWF', 'RF',  '+250', TRUE, NOW()),
  ('KE', 'Kenya',          'Kenya',       '🇰🇪', 'KES', 'KSh', '+254', TRUE, NOW()),
  ('TZ', 'Tanzanie',       'Tanzania',    '🇹🇿', 'TZS', 'TSh', '+255', TRUE, NOW()),
  ('ZA', 'Afrique du Sud', 'South Africa','🇿🇦', 'ZAR', 'R',   '+27',  TRUE, NOW());

-- ─── TABLE: PROFILES (extends auth.users) ───────────────────
CREATE TABLE profiles (
  id              UUID        PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role            user_role   DEFAULT 'client',
  full_name       VARCHAR(120),
  phone           VARCHAR(20),
  phone_verified  BOOLEAN     DEFAULT FALSE,
  avatar_url      TEXT,
  country_code    CHAR(2)     REFERENCES countries(code) DEFAULT 'CI',
  city            VARCHAR(80),
  preferred_lang  VARCHAR(5)  DEFAULT 'fr',
  is_verified     BOOLEAN     DEFAULT FALSE,     -- identité vérifiée
  is_banned       BOOLEAN     DEFAULT FALSE,
  ban_reason      TEXT,
  last_active_at  TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE: BRANDS ───────────────────────────────────────────
CREATE TABLE brands (
  id          SERIAL      PRIMARY KEY,
  name        VARCHAR(60) NOT NULL UNIQUE,
  slug        VARCHAR(60) NOT NULL UNIQUE,
  logo_url    TEXT,
  is_popular  BOOLEAN     DEFAULT FALSE,
  sort_order  SMALLINT    DEFAULT 99
);

INSERT INTO brands (name, slug, is_popular, sort_order) VALUES
  ('Toyota',   'toyota',   TRUE, 1),
  ('Mercedes', 'mercedes', TRUE, 2),
  ('BMW',      'bmw',      TRUE, 3),
  ('Peugeot',  'peugeot',  TRUE, 4),
  ('Honda',    'honda',    TRUE, 5),
  ('Nissan',   'nissan',   TRUE, 6),
  ('Kia',      'kia',      TRUE, 7),
  ('Hyundai',  'hyundai',  TRUE, 8),
  ('Renault',  'renault',  TRUE, 9),
  ('Ford',     'ford',     TRUE, 10),
  ('Mitsubishi','mitsubishi',FALSE,11),
  ('Isuzu',   'isuzu',    FALSE, 12),
  ('Volkswagen','volkswagen',FALSE,13),
  ('Audi',    'audi',     FALSE, 14),
  ('Land Rover','land-rover',FALSE,15);

-- ─── TABLE: SHOPS ────────────────────────────────────────────
CREATE TABLE shops (
  id              UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  owner_id        UUID        NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  slug            VARCHAR(80) NOT NULL UNIQUE,    -- morvix.com/boutique/{slug}
  name            VARCHAR(120) NOT NULL,
  description     TEXT,
  welcome_msg     TEXT,
  cover_url       TEXT,
  logo_url        TEXT,
  country_code    CHAR(2)     REFERENCES countries(code),
  city            VARCHAR(80),
  address         TEXT,
  phone_whatsapp  VARCHAR(20),
  plan            shop_plan   NOT NULL,
  status          shop_status DEFAULT 'active',
  is_verified     BOOLEAN     DEFAULT FALSE,
  is_sponsored    BOOLEAN     DEFAULT FALSE,
  opens_at        TIME,
  closes_at       TIME,
  open_days       SMALLINT[]  DEFAULT ARRAY[1,2,3,4,5,6], -- 0=dim, 1=lun...
  total_leads     INTEGER     DEFAULT 0,
  total_listings  INTEGER     DEFAULT 0,
  rating_avg      DECIMAL(3,2),
  rating_count    INTEGER     DEFAULT 0,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE: SUBSCRIPTIONS ────────────────────────────────────
CREATE TABLE subscriptions (
  id              UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  shop_id         UUID        NOT NULL REFERENCES shops(id) ON DELETE CASCADE,
  plan            shop_plan   NOT NULL,
  status          payment_status DEFAULT 'pending',
  amount_usd      DECIMAL(10,2) NOT NULL,
  payment_method  payment_method,
  payment_ref     TEXT,                           -- ref CinetPay/PawaPay
  starts_at       TIMESTAMPTZ NOT NULL,
  expires_at      TIMESTAMPTZ NOT NULL,
  grace_until     TIMESTAMPTZ,                    -- +15j après expiration
  renewed_at      TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE: LISTINGS ─────────────────────────────────────────
CREATE TABLE listings (
  id              UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  seller_id       UUID        NOT NULL REFERENCES profiles(id),
  shop_id         UUID        REFERENCES shops(id),
  type            listing_type NOT NULL,
  status          listing_status DEFAULT 'pending',
  title           VARCHAR(180) NOT NULL,
  slug            VARCHAR(200),

  -- Véhicule
  brand_id        INTEGER     REFERENCES brands(id),
  brand_name      VARCHAR(60),                    -- override si marque hors liste
  model           VARCHAR(80),
  year            SMALLINT    CHECK(year >= 1950 AND year <= 2030),
  mileage         INTEGER     CHECK(mileage >= 0),
  fuel            fuel_type,
  transmission    transmission,
  color           VARCHAR(40),
  doors           SMALLINT,
  seats           SMALLINT,
  engine_cc       INTEGER,

  -- Prix
  price           BIGINT      NOT NULL CHECK(price >= 0),
  currency        VARCHAR(10) NOT NULL DEFAULT 'XOF',
  is_negotiable   BOOLEAN     DEFAULT FALSE,
  rent_per_day    BIGINT,                         -- si type=rent
  rent_deposit    BIGINT,                         -- caution
  with_driver     BOOLEAN,                        -- location avec/sans chauffeur

  -- Localisation
  country_code    CHAR(2)     REFERENCES countries(code) NOT NULL,
  city            VARCHAR(80) NOT NULL,
  district        VARCHAR(80),
  latitude        DECIMAL(10,7),
  longitude       DECIMAL(10,7),

  -- Contenu
  description     TEXT,
  condition       VARCHAR(20) DEFAULT 'used',     -- new | used | damaged

  -- Contact autorisé
  allow_whatsapp  BOOLEAN     DEFAULT TRUE,
  allow_call      BOOLEAN     DEFAULT TRUE,
  allow_reserve   BOOLEAN     DEFAULT FALSE,      -- boutiques uniquement

  -- Stats
  views_count     INTEGER     DEFAULT 0,
  leads_count     INTEGER     DEFAULT 0,
  likes_count     INTEGER     DEFAULT 0,

  -- Boosting
  is_boosted      BOOLEAN     DEFAULT FALSE,
  is_pinned       BOOLEAN     DEFAULT FALSE,      -- ULTRA uniquement
  boost_expires_at TIMESTAMPTZ,

  -- SEO
  meta_title      VARCHAR(160),
  meta_desc       VARCHAR(320),

  -- Timestamps
  published_at    TIMESTAMPTZ,
  expires_at      TIMESTAMPTZ,
  refreshed_at    TIMESTAMPTZ DEFAULT NOW(),      -- pour tri par fraîcheur
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Index de recherche
CREATE INDEX idx_listings_status    ON listings(status);
CREATE INDEX idx_listings_type      ON listings(type);
CREATE INDEX idx_listings_country   ON listings(country_code);
CREATE INDEX idx_listings_city      ON listings(city);
CREATE INDEX idx_listings_brand     ON listings(brand_id);
CREATE INDEX idx_listings_price     ON listings(price);
CREATE INDEX idx_listings_boosted   ON listings(is_boosted, boost_expires_at);
CREATE INDEX idx_listings_refreshed ON listings(refreshed_at DESC);
CREATE INDEX idx_listings_seller    ON listings(seller_id);
CREATE INDEX idx_listings_search    ON listings USING gin(to_tsvector('french', title || ' ' || COALESCE(description,'')));

-- ─── TABLE: LISTING_IMAGES ───────────────────────────────────
CREATE TABLE listing_images (
  id          UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id  UUID        NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  url         TEXT        NOT NULL,
  cdn_url     TEXT,
  thumb_url   TEXT,
  position    SMALLINT    DEFAULT 0,
  is_cover    BOOLEAN     DEFAULT FALSE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_listing_images_listing ON listing_images(listing_id);

-- ─── TABLE: FAVORITES ────────────────────────────────────────
CREATE TABLE favorites (
  user_id     UUID        REFERENCES profiles(id) ON DELETE CASCADE,
  listing_id  UUID        REFERENCES listings(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (user_id, listing_id)
);

-- ─── TABLE: ALERTS ───────────────────────────────────────────
CREATE TABLE alerts (
  id              UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID        NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type            alert_type  NOT NULL,
  -- Critères
  listing_type    listing_type,
  brand_id        INTEGER     REFERENCES brands(id),
  model_keyword   VARCHAR(80),
  country_code    CHAR(2)     REFERENCES countries(code),
  city            VARCHAR(80),
  price_max       BIGINT,
  fuel            fuel_type,
  year_min        SMALLINT,
  -- État
  is_active       BOOLEAN     DEFAULT TRUE,
  triggered_count INTEGER     DEFAULT 0,
  last_triggered  TIMESTAMPTZ,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_alerts_user    ON alerts(user_id);
CREATE INDEX idx_alerts_active  ON alerts(is_active);

-- ─── TABLE: RESERVATIONS ─────────────────────────────────────
CREATE TABLE reservations (
  id              UUID                PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id      UUID                NOT NULL REFERENCES listings(id),
  client_id       UUID                REFERENCES profiles(id),
  shop_id         UUID                REFERENCES shops(id),
  status          reservation_status  DEFAULT 'pending',
  -- Données client (peut être non-inscrit)
  client_name     VARCHAR(120)        NOT NULL,
  client_phone    VARCHAR(20)         NOT NULL,
  client_message  TEXT,
  -- Vente
  visit_date      DATE,
  -- Location
  rent_start      DATE,
  rent_end        DATE,
  rent_days       INTEGER GENERATED ALWAYS AS (rent_end - rent_start) STORED,
  with_driver     BOOLEAN,
  total_price     BIGINT,
  -- Outil
  quantity        SMALLINT DEFAULT 1,
  -- Méta
  channel         lead_channel DEFAULT 'reservation',
  whatsapp_sent   BOOLEAN DEFAULT FALSE,
  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_reservations_listing ON reservations(listing_id);
CREATE INDEX idx_reservations_shop    ON reservations(shop_id);

-- ─── TABLE: REVIEWS ──────────────────────────────────────────
CREATE TABLE reviews (
  id          UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  reviewer_id UUID        NOT NULL REFERENCES profiles(id),
  seller_id   UUID        NOT NULL REFERENCES profiles(id),
  shop_id     UUID        REFERENCES shops(id),
  rating      SMALLINT    NOT NULL CHECK(rating BETWEEN 1 AND 5),
  comment     TEXT,
  is_visible  BOOLEAN     DEFAULT TRUE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_reviews_seller ON reviews(seller_id);
CREATE INDEX idx_reviews_shop   ON reviews(shop_id);
CREATE UNIQUE INDEX idx_reviews_unique ON reviews(reviewer_id, seller_id);

-- ─── TABLE: BOOSTS ───────────────────────────────────────────
CREATE TABLE boosts (
  id              UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  listing_id      UUID        NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  seller_id       UUID        NOT NULL REFERENCES profiles(id),
  duration_days   SMALLINT    NOT NULL,           -- 3, 7, 30
  amount_usd      DECIMAL(10,2) NOT NULL,
  payment_status  payment_status DEFAULT 'pending',
  payment_method  payment_method,
  payment_ref     TEXT,
  status          boost_status DEFAULT 'active',
  starts_at       TIMESTAMPTZ DEFAULT NOW(),
  expires_at      TIMESTAMPTZ NOT NULL,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_boosts_listing ON boosts(listing_id);
CREATE INDEX idx_boosts_active  ON boosts(status, expires_at);

-- ─── TABLE: REPORTS (signalements) ───────────────────────────
CREATE TABLE reports (
  id          UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  reporter_id UUID        REFERENCES profiles(id),
  listing_id  UUID        REFERENCES listings(id),
  profile_id  UUID        REFERENCES profiles(id),
  reason      VARCHAR(60) NOT NULL,               -- fake, stolen_photo, wrong_price...
  details     TEXT,
  is_resolved BOOLEAN     DEFAULT FALSE,
  resolved_by UUID        REFERENCES profiles(id),
  resolved_at TIMESTAMPTZ,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE: NOTIFICATIONS ────────────────────────────────────
CREATE TABLE notifications (
  id          UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID        NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  type        VARCHAR(40) NOT NULL,               -- price_alert, new_listing, booking_confirmed...
  title       VARCHAR(160),
  body        TEXT,
  data        JSONB,
  is_read     BOOLEAN     DEFAULT FALSE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_notifs_user    ON notifications(user_id, is_read);
CREATE INDEX idx_notifs_created ON notifications(created_at DESC);

-- ─── TABLE: ADMIN_MESSAGES ───────────────────────────────────
CREATE TABLE admin_messages (
  id          UUID        PRIMARY KEY DEFAULT uuid_generate_v4(),
  sender_id   UUID        NOT NULL REFERENCES profiles(id),
  target      VARCHAR(20) NOT NULL,               -- 'all_sellers','all_clients','individual'
  target_id   UUID        REFERENCES profiles(id),
  channel     VARCHAR(20) DEFAULT 'push',         -- push, whatsapp, email
  subject     VARCHAR(160),
  body        TEXT        NOT NULL,
  sent_count  INTEGER     DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE: AUDIT_LOGS ───────────────────────────────────────
CREATE TABLE audit_logs (
  id          BIGSERIAL   PRIMARY KEY,
  actor_id    UUID        REFERENCES profiles(id),
  action      VARCHAR(80) NOT NULL,               -- listing.approve, user.ban...
  target_type VARCHAR(40),
  target_id   TEXT,
  old_data    JSONB,
  new_data    JSONB,
  ip_address  INET,
  user_agent  TEXT,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_audit_actor   ON audit_logs(actor_id);
CREATE INDEX idx_audit_created ON audit_logs(created_at DESC);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

ALTER TABLE profiles           ENABLE ROW LEVEL SECURITY;
ALTER TABLE listings           ENABLE ROW LEVEL SECURITY;
ALTER TABLE listing_images     ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites          ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts             ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations       ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews            ENABLE ROW LEVEL SECURITY;
ALTER TABLE boosts             ENABLE ROW LEVEL SECURITY;
ALTER TABLE shops              ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions      ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications      ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports            ENABLE ROW LEVEL SECURITY;

-- PROFILES
CREATE POLICY "profiles_public_read"  ON profiles FOR SELECT USING (true);
CREATE POLICY "profiles_self_write"   ON profiles FOR ALL   USING (auth.uid() = id);
CREATE POLICY "profiles_admin_all"    ON profiles FOR ALL   USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin','super_admin'))
);

-- LISTINGS
CREATE POLICY "listings_public_read"  ON listings FOR SELECT USING (status = 'active');
CREATE POLICY "listings_owner_write"  ON listings FOR ALL   USING (auth.uid() = seller_id);
CREATE POLICY "listings_admin_all"    ON listings FOR ALL   USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin','super_admin'))
);

-- LISTING IMAGES
CREATE POLICY "images_public_read"    ON listing_images FOR SELECT USING (true);
CREATE POLICY "images_owner_write"    ON listing_images FOR ALL USING (
  EXISTS (SELECT 1 FROM listings WHERE id = listing_id AND seller_id = auth.uid())
);

-- FAVORITES
CREATE POLICY "favorites_own"         ON favorites FOR ALL USING (auth.uid() = user_id);

-- ALERTS
CREATE POLICY "alerts_own"            ON alerts    FOR ALL USING (auth.uid() = user_id);

-- RESERVATIONS
CREATE POLICY "reservations_seller"   ON reservations FOR SELECT USING (
  EXISTS (SELECT 1 FROM listings WHERE id = listing_id AND seller_id = auth.uid())
);
CREATE POLICY "reservations_client"   ON reservations FOR SELECT USING (auth.uid() = client_id);
CREATE POLICY "reservations_insert"   ON reservations FOR INSERT WITH CHECK (true);

-- REVIEWS
CREATE POLICY "reviews_public_read"   ON reviews FOR SELECT USING (is_visible = true);
CREATE POLICY "reviews_own_write"     ON reviews FOR INSERT WITH CHECK (auth.uid() = reviewer_id);

-- SHOPS
CREATE POLICY "shops_public_read"     ON shops FOR SELECT USING (status != 'suspended');
CREATE POLICY "shops_owner_write"     ON shops FOR ALL USING (auth.uid() = owner_id);

-- NOTIFICATIONS
CREATE POLICY "notifs_own"            ON notifications FOR ALL USING (auth.uid() = user_id);

-- REPORTS
CREATE POLICY "reports_insert"        ON reports FOR INSERT WITH CHECK (true);
CREATE POLICY "reports_admin_read"    ON reports FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('admin','super_admin'))
);

-- ============================================================
-- FONCTIONS ET TRIGGERS
-- ============================================================

-- Auto-créer un profile après inscription
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, full_name, preferred_lang)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name', 'fr');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER listings_updated_at BEFORE UPDATE ON listings
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER shops_updated_at BEFORE UPDATE ON shops
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Incrémenter le compteur de vues
CREATE OR REPLACE FUNCTION increment_listing_views(listing_uuid UUID)
RETURNS VOID AS $$
  UPDATE listings SET views_count = views_count + 1 WHERE id = listing_uuid;
$$ LANGUAGE sql SECURITY DEFINER;

-- Mettre à jour la note moyenne d'un shop
CREATE OR REPLACE FUNCTION update_shop_rating()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE shops SET
    rating_avg   = (SELECT AVG(rating) FROM reviews WHERE shop_id = NEW.shop_id),
    rating_count = (SELECT COUNT(*)    FROM reviews WHERE shop_id = NEW.shop_id AND is_visible = true)
  WHERE id = NEW.shop_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER after_review_insert
  AFTER INSERT OR UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_shop_rating();

-- Générer le slug d'une annonce
CREATE OR REPLACE FUNCTION generate_listing_slug()
RETURNS TRIGGER AS $$
BEGIN
  NEW.slug := LOWER(
    REGEXP_REPLACE(
      CONCAT(COALESCE(NEW.brand_name, ''), '-', COALESCE(NEW.model, ''), '-', COALESCE(NEW.year::TEXT, ''), '-', SUBSTRING(NEW.id::TEXT, 1, 8)),
      '[^a-z0-9]+', '-', 'g'
    )
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER listing_slug_gen
  BEFORE INSERT ON listings
  FOR EACH ROW EXECUTE FUNCTION generate_listing_slug();
