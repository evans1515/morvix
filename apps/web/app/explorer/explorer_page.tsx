// ============================================================
// MORVIX — Page Explorer / Recherche
// Fichier : apps/web/app/explorer/page.tsx
//
// Page de recherche et filtrage des annonces.
// Fonctionnalités :
//  - Barre de recherche sticky
//  - Filtres horizontaux défilants (type, marque, prix, ville, carburant)
//  - Tri (récent, prix ↑↓, pertinence)
//  - Grille responsive (1→2→3→4 colonnes)
//  - Tabs : Tous / Vente / Location / Outils
//  - Badges plan vendeur + like
// ============================================================

'use client'

import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, SlidersHorizontal, X, Car, Key, Wrench,
  Heart, MapPin, ChevronDown, ArrowUpDown, Fuel, Gauge,
  ArrowLeft, Filter, Grid3X3, List, Sparkles
} from 'lucide-react'
import {
  LISTINGS, BRANDS, COUNTRIES, formatPrice,
  PLAN_CONFIG, TYPE_CONFIG
} from '@/lib/constants'
import type { Listing, ListingType } from '@/types'

// ── TYPES LOCAUX ─────────────────────────────────────────────
type SortOption = 'recent' | 'price_asc' | 'price_desc' | 'relevance'
type ViewMode   = 'grid' | 'list'

const FUEL_OPTIONS   = ['Essence', 'Diesel', 'Hybride', 'Électrique', 'GPL']
const TRANS_OPTIONS  = ['Automatique', 'Manuelle']
const CITY_OPTIONS   = ['Abidjan', 'Dakar', 'Accra', 'Cotonou', 'Lomé', 'Bamako', 'Ouagadougou']
const PRICE_RANGES   = [
  { label: '< 1M F',      min: 0,         max: 1_000_000  },
  { label: '1M – 5M F',   min: 1_000_000, max: 5_000_000  },
  { label: '5M – 15M F',  min: 5_000_000, max: 15_000_000 },
  { label: '15M – 30M F', min: 15_000_000,max: 30_000_000 },
  { label: '> 30M F',     min: 30_000_000,max: Infinity    },
]

// ── COMPOSANT INNER (uses useSearchParams) ────────────────────
function ExplorerInner() {
  const searchParams = useSearchParams()

  // Initialiser depuis les query params (liens depuis homepage)
  const [query,       setQuery]       = useState(searchParams.get('q')    ?? '')
  const [activeTab,   setActiveTab]   = useState<ListingType | 'all'>(
    (searchParams.get('type') as ListingType) ?? 'all'
  )
  const [sort,        setSort]        = useState<SortOption>('recent')
  const [viewMode,    setViewMode]    = useState<ViewMode>('grid')
  const [showFilters, setShowFilters] = useState(false)
  const [likedIds,    setLikedIds]    = useState<Set<string>>(new Set())

  // Filtres
  const [filterBrand, setFilterBrand] = useState<string | null>(
    searchParams.get('brand')
  )
  const [filterCity,  setFilterCity]  = useState<string | null>(null)
  const [filterFuel,  setFilterFuel]  = useState<string | null>(null)
  const [filterTrans, setFilterTrans] = useState<string | null>(null)
  const [filterPrice, setFilterPrice] = useState<{ min: number; max: number; label: string } | null>(null)

  // ── FILTRAGE + TRI ────────────────────────────────────────
  const filtered = useMemo(() => {
    let result = [...LISTINGS]

    // Tab type
    if (activeTab !== 'all') result = result.filter(l => l.type === activeTab)

    // Recherche texte
    if (query.trim()) {
      const q = query.toLowerCase()
      result = result.filter(l =>
        l.brand.toLowerCase().includes(q) ||
        l.model.toLowerCase().includes(q) ||
        l.city.toLowerCase().includes(q)
      )
    }

    // Filtres
    if (filterBrand) result = result.filter(l => l.brand.toLowerCase() === filterBrand.toLowerCase())
    if (filterCity)  result = result.filter(l => l.city.toLowerCase().includes(filterCity.toLowerCase()))
    if (filterFuel)  result = result.filter(l => l.fuel === filterFuel)
    if (filterTrans) result = result.filter(l => l.transmission === filterTrans)
    if (filterPrice) result = result.filter(l => l.price >= filterPrice.min && l.price <= filterPrice.max)

    // Tri
    switch (sort) {
      case 'price_asc':  result.sort((a, b) => a.price - b.price); break
      case 'price_desc': result.sort((a, b) => b.price - a.price); break
      case 'recent':
        result.sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())
        break
      case 'relevance':
        result.sort((a, b) => {
          const scoreA = (a.is_pinned ? 100 : 0) + (a.is_boosted ? 50 : 0) + (a.seller_plan === 'ULTRA' ? 30 : a.seller_plan === 'PRO' ? 20 : 10)
          const scoreB = (b.is_pinned ? 100 : 0) + (b.is_boosted ? 50 : 0) + (b.seller_plan === 'ULTRA' ? 30 : b.seller_plan === 'PRO' ? 20 : 10)
          return scoreB - scoreA
        })
        break
    }
    return result
  }, [activeTab, query, sort, filterBrand, filterCity, filterFuel, filterTrans, filterPrice])

  // Comptage des filtres actifs
  const activeFilterCount = [filterBrand, filterCity, filterFuel, filterTrans, filterPrice].filter(Boolean).length

  const toggleLike = (id: string) => {
    setLikedIds(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const clearAllFilters = () => {
    setFilterBrand(null); setFilterCity(null)
    setFilterFuel(null);  setFilterTrans(null)
    setFilterPrice(null); setQuery('')
  }

  // ── RENDER ─────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#F3F3F6]">

      {/* ── HEADER STICKY ── */}
      <div className="sticky top-0 z-40 bg-[#1a1a2e] shadow-[0_2px_20px_rgba(0,0,0,0.3)]">

        {/* Barre du haut : retour + titre */}
        <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center gap-3 h-14">
            <Link href="/" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <span className="font-display font-bold text-lg text-white tracking-tight">
              MOR<span className="text-[#F5C842]">VIX</span>
            </span>
            <span className="text-white/40 text-sm hidden sm:block">/ Explorer</span>
            <div className="ml-auto flex items-center gap-2">
              <button
                onClick={() => setViewMode(v => v === 'grid' ? 'list' : 'grid')}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white"
                title={viewMode === 'grid' ? 'Vue liste' : 'Vue grille'}
              >
                {viewMode === 'grid' ? <List className="w-4 h-4" /> : <Grid3X3 className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Barre de recherche */}
        <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 pb-3">
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center gap-3 bg-white rounded-xl px-4 h-11 shadow-sm">
              <Search className="w-4 h-4 text-[#C41E1E] shrink-0" />
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Toyota, SUV, Abidjan..."
                className="flex-1 text-sm text-gray-800 placeholder-gray-400 bg-transparent outline-none"
              />
              {query && (
                <button onClick={() => setQuery('')} className="text-gray-400 hover:text-gray-600">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(v => !v)}
              className={`flex items-center gap-2 px-4 h-11 rounded-xl font-medium text-sm transition-all ${
                showFilters || activeFilterCount > 0
                  ? 'bg-[#C41E1E] text-white shadow-lg'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filtres</span>
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 bg-white text-[#C41E1E] rounded-full text-xs font-bold flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Tabs : Tous / Vente / Location / Outils */}
        <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 pb-0">
          <div className="flex gap-1 overflow-x-auto scrollbar-hide">
            {(['all', 'sale', 'rent', 'tool'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-lg whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? 'bg-[#F3F3F6] text-[#C41E1E]'
                    : 'text-white/60 hover:text-white/90'
                }`}
              >
                {tab === 'all'  && <><Sparkles  className="w-3.5 h-3.5" />Tout</>}
                {tab === 'sale' && <><Car        className="w-3.5 h-3.5" />Vente</>}
                {tab === 'rent' && <><Key        className="w-3.5 h-3.5" />Location</>}
                {tab === 'tool' && <><Wrench     className="w-3.5 h-3.5" />Outils</>}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── PANNEAU FILTRES (drawer) ── */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden bg-white border-b border-gray-200 shadow-sm"
          >
            <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-4 space-y-4">

              {/* Ligne 1 : Marque + Ville */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <FilterSelect
                  label="Marque"
                  value={filterBrand}
                  options={BRANDS.filter(b => b.is_popular).map(b => ({ value: b.name, label: b.name }))}
                  onChange={setFilterBrand}
                />
                <FilterSelect
                  label="Ville"
                  value={filterCity}
                  options={CITY_OPTIONS.map(c => ({ value: c, label: c }))}
                  onChange={setFilterCity}
                />
                <FilterSelect
                  label="Carburant"
                  value={filterFuel}
                  options={FUEL_OPTIONS.map(f => ({ value: f, label: f }))}
                  onChange={setFilterFuel}
                />
                <FilterSelect
                  label="Transmission"
                  value={filterTrans}
                  options={TRANS_OPTIONS.map(t => ({ value: t, label: t }))}
                  onChange={setFilterTrans}
                />
              </div>

              {/* Ligne 2 : Prix */}
              <div>
                <p className="text-xs font-medium text-gray-500 mb-2">Fourchette de prix</p>
                <div className="flex flex-wrap gap-2">
                  {PRICE_RANGES.map(range => (
                    <button
                      key={range.label}
                      onClick={() => setFilterPrice(
                        filterPrice?.label === range.label ? null : { min: range.min, max: range.max, label: range.label }
                      )}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                        filterPrice?.min === range.min && filterPrice?.max === range.max
                          ? 'bg-[#C41E1E] text-white border-[#C41E1E]'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-[#C41E1E] hover:text-[#C41E1E]'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              {activeFilterCount > 0 && (
                <div className="flex items-center gap-3 pt-1">
                  <button
                    onClick={clearAllFilters}
                    className="text-sm text-[#C41E1E] font-medium flex items-center gap-1.5 hover:underline"
                  >
                    <X className="w-3.5 h-3.5" />
                    Effacer tous les filtres
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── BARRE RÉSULTATS + TRI ── */}
      <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-3 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          <span className="font-semibold text-gray-800">{filtered.length}</span> annonce{filtered.length > 1 ? 's' : ''} trouvée{filtered.length > 1 ? 's' : ''}
        </p>
        <div className="flex items-center gap-2">
          <ArrowUpDown className="w-4 h-4 text-gray-400" />
          <select
            value={sort}
            onChange={e => setSort(e.target.value as SortOption)}
            className="text-sm text-gray-700 bg-white border border-gray-200 rounded-lg px-3 py-1.5 outline-none cursor-pointer hover:border-gray-300 transition-colors"
          >
            <option value="recent">Les plus récents</option>
            <option value="price_asc">Prix croissant</option>
            <option value="price_desc">Prix décroissant</option>
            <option value="relevance">Pertinence</option>
          </select>
        </div>
      </div>

      {/* ── CHIPS FILTRES ACTIFS ── */}
      {activeFilterCount > 0 && (
        <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 pb-2 flex flex-wrap gap-2">
          {filterBrand && <FilterChip label={filterBrand} onRemove={() => setFilterBrand(null)} />}
          {filterCity  && <FilterChip label={filterCity}  onRemove={() => setFilterCity(null)}  />}
          {filterFuel  && <FilterChip label={filterFuel}  onRemove={() => setFilterFuel(null)}  />}
          {filterTrans && <FilterChip label={filterTrans} onRemove={() => setFilterTrans(null)} />}
          {filterPrice && <FilterChip label={`${PRICE_RANGES.find(r => r.min === filterPrice.min)?.label}`} onRemove={() => setFilterPrice(null)} />}
        </div>
      )}

      {/* ── GRILLE ANNONCES ── */}
      <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 pb-24">
        {filtered.length === 0 ? (
          <EmptyState onClear={clearAllFilters} />
        ) : (
          <motion.div
            layout
            className={viewMode === 'grid'
              ? 'grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3'
              : 'flex flex-col gap-3'
            }
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((listing, i) => (
                <motion.div
                  key={listing.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25, delay: i * 0.03 }}
                >
                  {viewMode === 'grid'
                    ? <ListingCardGrid    listing={listing} liked={likedIds.has(listing.id)} onLike={() => toggleLike(listing.id)} />
                    : <ListingCardList    listing={listing} liked={likedIds.has(listing.id)} onLike={() => toggleLike(listing.id)} />
                  }
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  )
}

// ── CARTE GRILLE ──────────────────────────────────────────────
function ListingCardGrid({ listing, liked, onLike }: { listing: Listing; liked: boolean; onLike: () => void }) {
  const typeConf = TYPE_CONFIG[listing.type]
  const planConf = listing.seller_plan ? PLAN_CONFIG[listing.seller_plan] : null

  return (
    <Link href={`/annonce/${listing.id}`} className="group block">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
        {/* Image placeholder */}
        <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 aspect-[4/3] flex items-center justify-center overflow-hidden">
          <Car className="w-12 h-12 text-gray-300" />

          {/* Badges */}
          <div className="absolute top-2 left-2 flex gap-1 flex-wrap">
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeConf.bg} ${typeConf.text}`}>
              {typeConf.label}
            </span>
            {listing.is_boosted && (
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F5C842]/20 text-amber-700">
                Boosté
              </span>
            )}
          </div>

          {/* Like */}
          <button
            onClick={e => { e.preventDefault(); onLike() }}
            className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center rounded-full bg-white/90 hover:bg-white shadow-sm transition-all"
          >
            <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-[#C41E1E] text-[#C41E1E]' : 'text-gray-400'}`} />
          </button>

          {/* Plan badge */}
          {planConf && (
            <div className={`absolute bottom-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${planConf.bg} ${planConf.text}`}>
              {planConf.label}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-3">
          <p className="text-[10px] font-semibold text-[#C41E1E] uppercase tracking-wide mb-0.5">{listing.brand}</p>
          <p className="text-sm font-semibold text-gray-900 truncate leading-tight">{listing.model}</p>
          <p className="text-base font-bold text-gray-900 mt-1">
            {listing.type === 'rent' && listing.rent_per_day
              ? `${formatPrice(listing.rent_per_day, listing.currency)}/j`
              : formatPrice(listing.price, listing.currency)
            }
          </p>
          {listing.is_negotiable && (
            <span className="text-[10px] text-green-700 bg-green-50 px-1.5 py-0.5 rounded font-medium">À débattre</span>
          )}
          <div className="flex items-center gap-1 mt-2 text-[11px] text-gray-400">
            <MapPin className="w-3 h-3 shrink-0" />
            <span className="truncate">{listing.city}</span>
          </div>
          {listing.fuel && (
            <div className="flex items-center gap-2 mt-1.5 text-[10px] text-gray-400">
              <span className="flex items-center gap-0.5"><Fuel className="w-3 h-3" />{listing.fuel}</span>
              {listing.mileage && (
                <span className="flex items-center gap-0.5"><Gauge className="w-3 h-3" />{(listing.mileage / 1000).toFixed(0)}k km</span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}

// ── CARTE LISTE ───────────────────────────────────────────────
function ListingCardList({ listing, liked, onLike }: { listing: Listing; liked: boolean; onLike: () => void }) {
  const typeConf = TYPE_CONFIG[listing.type]
  const planConf = listing.seller_plan ? PLAN_CONFIG[listing.seller_plan] : null

  return (
    <Link href={`/annonce/${listing.id}`} className="group block">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-200 flex">
        {/* Image */}
        <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 w-32 sm:w-48 flex-shrink-0 flex items-center justify-center">
          <Car className="w-10 h-10 text-gray-300" />
          <span className={`absolute top-2 left-2 text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeConf.bg} ${typeConf.text}`}>
            {typeConf.label}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 p-4 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold text-[#C41E1E] uppercase tracking-wide">{listing.brand}</p>
                <p className="text-base font-semibold text-gray-900 truncate">{listing.model}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {planConf && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${planConf.bg} ${planConf.text}`}>
                    {planConf.label}
                  </span>
                )}
                <button
                  onClick={e => { e.preventDefault(); onLike() }}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <Heart className={`w-4 h-4 ${liked ? 'fill-[#C41E1E] text-[#C41E1E]' : 'text-gray-400'}`} />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-xs text-gray-400">
              {listing.fuel     && <span className="flex items-center gap-1"><Fuel  className="w-3 h-3" />{listing.fuel}</span>}
              {listing.mileage  && <span className="flex items-center gap-1"><Gauge className="w-3 h-3" />{(listing.mileage / 1000).toFixed(0)}k km</span>}
              {listing.transmission && <span>{listing.transmission}</span>}
            </div>
          </div>

          <div className="flex items-end justify-between mt-3">
            <div>
              <p className="text-lg font-bold text-gray-900">
                {listing.type === 'rent' && listing.rent_per_day
                  ? `${formatPrice(listing.rent_per_day, listing.currency)}/jour`
                  : formatPrice(listing.price, listing.currency)
                }
              </p>
              {listing.is_negotiable && (
                <span className="text-[10px] text-green-700 bg-green-50 px-1.5 py-0.5 rounded font-medium">Prix à débattre</span>
              )}
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <MapPin className="w-3 h-3" />
              <span>{listing.city}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

// ── COMPOSANTS HELPER ─────────────────────────────────────────
function FilterSelect({
  label, value, options, onChange
}: {
  label: string
  value: string | null
  options: { value: string; label: string }[]
  onChange: (v: string | null) => void
}) {
  return (
    <div className="relative">
      <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
      <div className="relative">
        <select
          value={value ?? ''}
          onChange={e => onChange(e.target.value || null)}
          className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-[#C41E1E] cursor-pointer pr-8 transition-colors"
        >
          <option value="">Tous</option>
          {options.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      </div>
    </div>
  )
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FCEBEB] text-[#C41E1E] text-xs font-medium rounded-full">
      {label}
      <button onClick={onRemove} className="hover:opacity-70 transition-opacity">
        <X className="w-3 h-3" />
      </button>
    </span>
  )
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <Filter className="w-8 h-8 text-gray-300" />
      </div>
      <h3 className="font-display font-semibold text-gray-700 text-lg mb-2">Aucune annonce trouvée</h3>
      <p className="text-gray-400 text-sm max-w-xs mb-6">
        Essayez de modifier vos filtres ou votre recherche pour voir plus de résultats.
      </p>
      <button
        onClick={onClear}
        className="px-5 py-2.5 bg-[#C41E1E] text-white text-sm font-medium rounded-xl hover:bg-[#a51818] transition-colors"
      >
        Effacer les filtres
      </button>
    </div>
  )
}

// ── PAGE WRAPPER (Suspense pour useSearchParams) ──────────────
export default function ExplorerPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#F3F3F6] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-[#C41E1E] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500">Chargement...</p>
        </div>
      </div>
    }>
      <ExplorerInner />
    </Suspense>
  )
}
