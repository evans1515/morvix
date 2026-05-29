// ============================================================
// MORVIX — Données de test & constantes
// Fichier : apps/web/lib/constants.ts
//
// Ce fichier contient :
// 1. Les données fictives (hardcodées) pour le développement
// 2. Les configurations de style (couleurs par plan, par type)
// 3. Les fonctions utilitaires (formatage des prix)
//
// En production, les listes de listings viendront de l'API FastAPI.
// Les configs de style resteront ici.
// ============================================================
import type { Country, Brand, Listing, Shop, HeroSlide } from '@/types'

// ─── PAYS SUPPORTÉS (17 pays africains) ──────────────────────
// Chaque pays a sa propre devise. PAS de conversion entre devises.
// L'utilisateur change de pays → la devise change automatiquement.
export const COUNTRIES: Country[] = [
  { code:'CI', name_fr:"Côte d'Ivoire", flag:'🇨🇮', currency:'XOF', currency_symbol:'F',   phone_prefix:'+225' },
  { code:'SN', name_fr:'Sénégal',       flag:'🇸🇳', currency:'XOF', currency_symbol:'F',   phone_prefix:'+221' },
  { code:'GH', name_fr:'Ghana',         flag:'🇬🇭', currency:'GHS', currency_symbol:'₵',   phone_prefix:'+233' },
  { code:'NG', name_fr:'Nigeria',       flag:'🇳🇬', currency:'NGN', currency_symbol:'₦',   phone_prefix:'+234' },
  { code:'CM', name_fr:'Cameroun',      flag:'🇨🇲', currency:'XAF', currency_symbol:'F',   phone_prefix:'+237' },
  { code:'ML', name_fr:'Mali',          flag:'🇲🇱', currency:'XOF', currency_symbol:'F',   phone_prefix:'+223' },
  { code:'BF', name_fr:'Burkina Faso',  flag:'🇧🇫', currency:'XOF', currency_symbol:'F',   phone_prefix:'+226' },
  { code:'TG', name_fr:'Togo',          flag:'🇹🇬', currency:'XOF', currency_symbol:'F',   phone_prefix:'+228' },
  { code:'MA', name_fr:'Maroc',         flag:'🇲🇦', currency:'MAD', currency_symbol:'DH',  phone_prefix:'+212' },
  { code:'KE', name_fr:'Kenya',         flag:'🇰🇪', currency:'KES', currency_symbol:'KSh', phone_prefix:'+254' },
  { code:'ZA', name_fr:'Afrique du Sud',flag:'🇿🇦', currency:'ZAR', currency_symbol:'R',   phone_prefix:'+27'  },
]

// ─── LANGUES DISPONIBLES ─────────────────────────────────────
export const LANGUAGES = [
  { code:'fr', label:'FR', name:'Français'  },
  { code:'en', label:'EN', name:'English'   },
  { code:'sw', label:'SW', name:'Kiswahili' },
  { code:'pt', label:'PT', name:'Português' },
  { code:'ar', label:'AR', name:'العربية'   },
]

// ─── MARQUES DE VÉHICULES ────────────────────────────────────
export const BRANDS: Brand[] = [
  { id:1,  name:'Toyota',      slug:'toyota',      is_popular:true  },
  { id:2,  name:'Mercedes',    slug:'mercedes',    is_popular:true  },
  { id:3,  name:'BMW',         slug:'bmw',         is_popular:true  },
  { id:4,  name:'Peugeot',     slug:'peugeot',     is_popular:true  },
  { id:5,  name:'Honda',       slug:'honda',       is_popular:true  },
  { id:6,  name:'Nissan',      slug:'nissan',      is_popular:true  },
  { id:7,  name:'Kia',         slug:'kia',         is_popular:true  },
  { id:8,  name:'Hyundai',     slug:'hyundai',     is_popular:true  },
  { id:9,  name:'Renault',     slug:'renault',     is_popular:true  },
  { id:10, name:'Ford',        slug:'ford',        is_popular:true  },
  { id:11, name:'Mitsubishi',  slug:'mitsubishi',  is_popular:false },
  { id:12, name:'Isuzu',       slug:'isuzu',       is_popular:false },
]

// ─── ANNONCES DE DÉMONSTRATION ───────────────────────────────
// Ces données remplacent les vraies données de l'API pendant le développement.
// Structure identique à ce que retournera FastAPI → pas de refactoring nécessaire.
export const LISTINGS: Listing[] = [
  {
    id:'1', type:'sale', status:'active',
    brand:'Toyota', model:'Corolla 2019', year:2019,
    price:9500000, currency:'XOF', city:'Cocody, Abidjan', country_code:'CI',
    mileage:87000, fuel:'Essence', transmission:'Automatique', color:'Blanc perle',
    rating:4.5, reviews:42, images:[],
    seller_plan:'ULTRA', shop_slug:'auto-elite-ci',
    is_boosted:true, is_pinned:true, is_negotiable:false,
    published_at:'2026-05-20',
  },
  {
    id:'2', type:'sale', status:'active',
    brand:'Mercedes', model:'Classe C 2018', year:2018,
    price:18000000, currency:'XOF', city:'Plateau, Abidjan', country_code:'CI',
    mileage:62000, fuel:'Diesel', transmission:'Automatique', color:'Noir',
    rating:4.8, reviews:18, images:[],
    seller_plan:'ULTRA', shop_slug:'auto-elite-ci',
    is_boosted:true, is_pinned:false, is_negotiable:false,
    published_at:'2026-05-21',
  },
  