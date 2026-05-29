// ============================================================
// MORVIX — Définitions TypeScript
// Fichier : apps/web/types/index.ts
//
// Ce fichier contient toutes les interfaces (structures de données)
// utilisées dans l'application. Importez depuis n'importe quel
// composant avec : import type { Listing } from '@/types'
// ============================================================

// Vente véhicule | Location | Outil mécanique
export type ListingType   = 'sale' | 'rent' | 'tool'

// États possibles d'une annonce
export type ListingStatus = 'active' | 'pending' | 'paused' | 'sold' | 'reserved'

// Plans d'abonnement boutique (du moins cher au plus cher)
export type ShopPlan      = 'PREMIUM' | 'PRO' | 'ULTRA'

// Types de carburant disponibles
export type FuelType      = 'Essence' | 'Diesel' | 'Hybride' | 'Électrique' | 'GPL'

// ─── PAYS ────────────────────────────────────────────────────
export interface Country {
  code:            string  // Code ISO : 'CI', 'SN', 'GH'
  name_fr:         string  // Nom français : "Côte d'Ivoire"
  flag:            string  // Emoji drapeau : '🇨🇮'
  currency:        string  // Code devise : 'XOF', 'GHS', 'NGN'
  currency_symbol: string  // Symbole affiché : 'F', '₵', '₦'
  phone_prefix:    string  // Indicatif : '+225'
}

// ─── MARQUE ──────────────────────────────────────────────────
export interface Brand {
  id:         number
  name:       string   // 'Toyota'
  slug:       string   // 'toyota' — utilisé dans les URLs
  is_popular: boolean  // true = affiché dans la barre de marques
}

// ─── ANNONCE ─────────────────────────────────────────────────
export interface Listing {
  id:           string
  type:         ListingType
  status:       ListingStatus
  brand:        string       // 'Toyota'
  model:        string       // 'Corolla 2019'
  year:         number       // 2019
  color?:       string       // 'Blanc perle' (optionnel)
  price:        number       // 9500000 (en devise locale, PAS de conversion)
  currency:     string       // 'XOF' — déterminé par le pays du vendeur
  is_negotiable:boolean      // true = badge "prix à débattre"
  rent_per_day?: number      // Prix/jour si type='rent'
  city:         string       // 'Cocody, Abidjan'
  country_code: string       // 'CI'
  mileage?:     number       // 87000 (km)
  fuel?:        FuelType
  transmission?:string       // 'Automatique' | 'Manuelle'
  rating?:      number       // 4.5 sur 5
  reviews?:     number       // 42 avis
  images:       string[]     // URLs des photos (Cloudinary)
  seller_plan?: ShopPlan | null  // Plan boutique ou null si vendeur simple
  shop_slug?:   string           // 'auto-elite-ci' — pour le bouton "Voir boutique"
  is_boosted:   boolean      // true = annonce payée pour remonter en tête
  is_pinned:    boolean      // true = toujours en tête (plan ULTRA uniquement)
  published_at: string       // '2026-05-20'
}

// ─── BOUTIQUE ────────────────────────────────────────────────
export interface Shop {
  id:            string
  slug:          string      // 'auto-elite-ci' (identifiant URL unique)
  name:          string      // 'Auto Elite CI'
  cover_color:   string      // Couleur bannière : '#1a1a2e'
  city:          string      // 'Cocody'
  plan:          ShopPlan    // PREMIUM | PRO | ULTRA
  is_verified:   boolean     // Vérifié par l'équipe MORVIX
  total_listings:number      // Nombre d'annonces actives
  rating_avg?:   number      // Note moyenne des avis clients
}

// ─── ALERTE CLIENT ───────────────────────────────────────────
export interface Alert {
  id:              string
  type:            'price' | 'new_listing'
  brand_name?:     string  // Filtre marque
  model?:          string  // Filtre modèle
  price_max?:      number  // Notifier si prix < ce seuil
  city?:           string  // Filtre ville
  is_active:       boolean
  triggered_count: number  // Nombre de déclenchements
}

// ─── SLIDE HÉRO ──────────────────────────────────────────────
export interface HeroSlide {
  tag:      string  // 'Nouveauté à Abidjan'
  title:    string  // 'Toyota Corolla 2020'
  subtitle: string  // '11,5M F'
  cta:      string  // Texte du bouton
  id:       string  // ID de l'annonce liée
}
