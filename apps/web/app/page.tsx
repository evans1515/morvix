// ============================================================
// MORVIX — Page d'accueil (Homepage)
// Fichier : apps/web/app/page.tsx
// ============================================================

'use client'

import { motion } from 'framer-motion'
import { useState, useMemo, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

import {
  Search,
  MapPin,
  Bell,
  Plus,
  Menu,
  X,
  Car,
  Key,
  Wrench,
  Truck,
  Star,
  ArrowRight,
  Heart,
  Fuel,
  Gauge,
  ChevronRight,
  Sparkles,
  TrendingDown
} from 'lucide-react'

import {
  COUNTRIES,
  BRANDS,
  LISTINGS,
  FEATURED_SHOPS,
  HERO_SLIDES,
  formatPrice,
  PLAN_CONFIG,
  TYPE_CONFIG
} from '@/lib/constants'

import type { Country, Listing } from '@/types'

// ============================================================
// HOOK LOCALE
// ============================================================

function useLocale() {
  const [country, setCountry] = useState<Country>(COUNTRIES[0])
  const [lang, setLang] = useState('fr')

  return {
    country,
    setCountry,
    lang,
    setLang
  }
}

// ============================================================
// PAGE PRINCIPALE
// ============================================================

export default function HomePage() {
  const { country, setCountry, lang, setLang } = useLocale()

  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [activeBrand, setActiveBrand] = useState<string | null>(null)

  const filteredListings = useMemo(() => {
    return LISTINGS.filter((l) => {
      const matchCat = !activeCategory || l.type === activeCategory
      const matchBrand = !activeBrand || l.brand === activeBrand

      return matchCat && matchBrand
    })
  }, [activeCategory, activeBrand])

  return (
    <div className="min-h-screen bg-white">
      {/* NAVBAR */}
      <Navbar
        country={country}
        lang={lang}
        onCountryChange={setCountry}
        onLangChange={setLang}
      />

      {/* ALERT */}
      <AlertBanner />

      {/* HERO */}
      <HeroSection country={country.name_fr} />

      {/* CATEGORIES */}
      <CategoryFilter
        active={activeCategory}
        onChange={setActiveCategory}
      />

      {/* BRANDS */}
      <motion.section className="bg-white border-b border-gray-100 py-3">
        <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8">
          <BrandScroll
            active={activeBrand}
            onChange={setActiveBrand}
          />
        </div>
      </motion.section>

      {/* LISTINGS */}
      <motion.section className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-10">
        <SectionHeader
          title="Annonces récentes"
          subtitle={`${filteredListings.length} annonces à ${country.name_fr}`}
          href="/explorer"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-4">
          {filteredListings.slice(0, 10).map((listing, i) => (
            <motion.div
              key={listing.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06, ease: 'easeOut' }}
            >
              <ListingCard listing={listing} />
            </motion.div>
          ))}
        </div>

        <div className="text-right mt-6">
          <Link
            href="/explorer"
            className="inline-flex items-center gap-1 text-sm text-[#C41E1E] font-medium hover:gap-2 transition-all"
          >
            Voir toutes les annonces
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.section>

      {/* SUGGESTIONS */}
      <motion.section className="bg-[#F3F3F6] py-10">
        <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8">
          <SectionHeader
            title="Suggestions pour vous"
            subtitle="Basé sur vos favoris"
            href="/explorer"
          />

          <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible">
            {LISTINGS.filter(
              (l) => l.is_boosted || l.seller_plan === 'ULTRA'
            )
              .slice(0, 4)
              .map((listing) => (
                <div
                  key={listing.id}
                  className="shrink-0 w-64 lg:w-auto"
                >
                  <ListingCard listing={listing} />
                </div>
              ))}
          </div>
        </div>
      </motion.section>

      {/* NOUVEAUTÉS */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="py-10"
      >
        <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8">
          <SectionHeader
            title="Nouveautés près de vous"
            subtitle="Abidjan · Mises en ligne cette semaine"
            href="/explorer"
          />

          <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible">
            {LISTINGS.slice(4, 8).map((listing) => (
              <div
                key={listing.id}
                className="shrink-0 w-64 lg:w-auto"
              >
                <ListingCard listing={listing} />
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* BOUTIQUES */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="bg-[#F3F3F6] py-10"
      >
        <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8">
          <SectionHeader
            title="Boutiques vedettes"
            subtitle="Les meilleures boutiques MORVIX"
            href="/boutiques"
          />

          <ShopMarqueeDisplay />
        </div>
      </motion.section>
    </div>
  )
}

// ============================================================
// SHOP MARQUEE COMPONENT
// ============================================================

function ShopMarqueeDisplay() {
  return (
    <>
      <style>{`
        @keyframes infinite-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-66.66%);
          }
        }
        .marquee-container {
          display: flex;
          gap: 1rem;
          animation: infinite-scroll 60s linear infinite;
          width: max-content;
        }
        .marquee-wrapper {
          overflow: hidden;
          width: 100%;
        }
      `}</style>
      <div className="marquee-wrapper">
        <div className="marquee-container">
          {[...FEATURED_SHOPS, ...FEATURED_SHOPS, ...FEATURED_SHOPS].map((shop, idx) => (
            <Link
              key={`${shop.id}-${idx}`}
              href={`/boutique/${shop.slug}`}
              className="shrink-0 w-52 lg:w-auto group"
            >
              <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div
                  className="h-20 flex items-center justify-center"
                  style={{
                    backgroundColor: shop.cover_color
                  }}
                >
                  <span className="font-display font-bold text-white text-sm tracking-wide px-3 text-center">
                    {shop.name}
                  </span>
                </div>

                <div className="p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${PLAN_CONFIG[shop.plan].bg} ${PLAN_CONFIG[shop.plan].text}`}
                    >
                      {shop.plan}
                    </span>

                    {shop.is_verified && (
                      <span className="text-[9px] text-green-700 bg-green-50 px-1.5 py-0.5 rounded-full">
                        ✓ Vérifié
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mt-1 text-[10px] text-gray-400">
                    <MapPin className="w-2.5 h-2.5" />
                    {shop.city}

                    {shop.rating_avg && (
                      <span className="flex items-center gap-0.5 ml-auto">
                        <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                        {shop.rating_avg}
                      </span>
                    )}
                  </div>

                  <div className="text-[10px] text-gray-400 mt-0.5">
                    {shop.total_listings} annonces
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}

// ============================================================
// NAVBAR
// ============================================================

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function Navbar({ country, lang, onCountryChange, onLangChange }: {
  country: Country
  lang: string
  onCountryChange: (c: Country) => void
  onLangChange: (l: string) => void
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchVal, setSearchVal] = useState('')

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#1a1a2e] shadow-[0_2px_20px_rgba(0,0,0,0.3)]">
        <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center gap-3 h-14">
            {/* LOGO */}
            <Link
              href="/"
              className="flex items-center gap-2 shrink-0"
            >
              <div className="w-8 h-8 bg-[#C41E1E] rounded-lg flex items-center justify-center shadow-[0_0_12px_rgba(196,30,30,0.5)]">
                <Car className="w-4 h-4 text-white" />
              </div>

              <span className="font-display font-bold text-lg text-white tracking-tight hidden xs:block">
                MOR<span className="text-[#F5C842]">VIX</span>
              </span>
            </Link>

            {/* SEARCH */}
            <div className="hidden md:flex flex-1 max-w-xl mx-4">
              <div className="flex w-full items-center bg-white/10 border border-white/15 focus-within:border-[#C41E1E] rounded-full px-4 h-9 gap-2 transition-all">
                <Search className="w-4 h-4 text-white/50 shrink-0" />

                <input
                  type="text"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  placeholder="Rechercher un véhicule..."
                  className="flex-1 bg-transparent text-white text-sm placeholder:text-white/40 outline-none"
                />

                {searchVal && (
                  <button onClick={() => setSearchVal('')}>
                    <X className="w-3 h-3 text-white/40 hover:text-white" />
                  </button>
                )}
              </div>
            </div>

            {/* ACTIONS */}
            <div className="ml-auto flex items-center gap-2">
              <button className="relative w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                <Bell className="w-4 h-4 text-white/70" />

                <span className="absolute top-1 right-1 w-2 h-2 bg-[#C41E1E] rounded-full" />
              </button>

              <Link
                href="/publier"
                className="hidden sm:flex items-center gap-1.5 bg-[#C41E1E] hover:bg-red-700 text-white text-sm font-medium px-4 h-8 rounded-full transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                Publier
              </Link>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="sm:hidden w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors"
              >
                {mobileOpen ? (
                  <X className="w-4 h-4 text-white" />
                ) : (
                  <Menu className="w-4 h-4 text-white" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

// ============================================================
// ALERT BANNER
// ============================================================

function AlertBanner() {
  const [visible, setVisible] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  if (!visible) return null

  return (
    <div className="bg-gradient-to-r from-[#1a1a2e] to-[#2d1a3d] text-white px-4 py-2.5 flex items-center gap-3">
      <div className="w-7 h-7 bg-[#C41E1E]/20 rounded-full flex items-center justify-center shrink-0">
        <Bell className="w-3.5 h-3.5 text-[#F5C842]" />
      </div>

      {!submitted ? (
        <>
          <div className="flex items-center gap-2 flex-1 flex-wrap">
            <TrendingDown className="w-3.5 h-3.5 text-green-400 shrink-0" />

            <span className="text-sm">
              Créez une <strong>alerte prix</strong>
            </span>
          </div>

          <button
            onClick={() => setSubmitted(true)}
            className="shrink-0 bg-[#C41E1E] hover:bg-red-700 text-white text-xs font-medium px-3 h-7 rounded-full transition-colors"
          >
            Créer
          </button>
        </>
      ) : (
        <div className="flex items-center gap-2 flex-1">
          <Sparkles className="w-4 h-4 text-[#F5C842]" />

          <span className="text-sm text-[#F5C842] font-medium">
            Alerte créée !
          </span>
        </div>
      )}

      <button
        onClick={() => setVisible(false)}
        className="shrink-0 w-6 h-6 flex items-center justify-center rounded-full hover:bg-white/10"
      >
        <X className="w-3.5 h-3.5 text-white/50" />
      </button>
    </div>
  )
}

// ============================================================
// HERO
// ============================================================

function HeroSection({
  country: _country
}: {
  country: string
}) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setActive((p) => (p + 1) % HERO_SLIDES.length)
    }, 4000)

    return () => clearInterval(t)
  }, [])

  const slide = HERO_SLIDES[active]

  return (
    <motion.section className="relative bg-[#1a1a2e] bg- text-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[-120px] left-[-120px] w-[400px] h-[400px] bg-[#C41E1E]/20 blur-3xl rounded-full" />

        <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-[#F5C842]/10 blur-3xl rounded-full" />
      </div>

      <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* LEFT */}
          <div>
            <style>{`
              @keyframes blink-alert {
                0%, 49%, 100% { opacity: 1; }
                50%, 99% { opacity: 0.4; }
              }
              .blink-text {
                animation: blink-alert 1s infinite;
              }
            `}</style>
            <motion.h1
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                ease: 'easeOut'
              }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5" >
              <span className="blink-text">
                Achetez,
                <span className="mx-3 text-[#F5C842]"><br />
                  louez, &
                </span>
                <span className="text-[#C41E1E]">
                  vendez
                </span>
              </span>

              des véhicules en toute confiance <br /> <br />
              <Image src="/LOGO_&_ICON/logo_morvix.png" alt="MORVIX Logo" width={80} height={32} style={{ height: '2em', width: 'auto', display: 'inline-block', marginRight: '0.5em' }} />{_country}.
            </motion.h1>

            <p className="text-white/60 text-lg mb-8 max-w-lg leading-relaxed">
              Des milliers de véhicules vérifiés partout en Afrique.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/explorer"
                className="inline-flex items-center gap-2 bg-[#C41E1E] hover:bg-red-700 text-white font-medium px-8 h-12 rounded-full transition-all"
              >
                Explorer
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/publier"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium px-8 h-12 rounded-full transition-all border border-white/15"
              >
                Publier
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="hidden lg:block">
            <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="text-xs text-[#F5C842] font-medium mb-3">
                {slide.tag}
              </div>

              <div className="bg-white/5 rounded-xl p-5 flex items-center gap-6 mb-4">
                <div className="flex-1">
                  <div className="font-display font-bold text-2xl text-white">
                    {slide.title}
                  </div>

                  <div className="text-[#F5C842] font-bold text-xl mt-1">
                    {slide.subtitle}
                  </div>
                </div>

                <div className="w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center shrink-0">
                  <Car className="w-8 h-8 text-white/20" />
                </div>
              </div>

              <Link
                href={`/annonce/${slide.id}`}
                className="flex items-center justify-center gap-2 w-full bg-[#C41E1E] hover:bg-red-700 text-white font-medium py-3 rounded-xl transition-colors"
              >
                {slide.cta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

// ============================================================
// CATEGORY FILTER
// ============================================================

function CategoryFilter({
  active,
  onChange
}: {
  active: string | null
  onChange: (id: string | null) => void
}) {
  const cats = [
    {
      id: 'sale',
      icon: Car,
      label: 'Vente auto',
      count: 1840
    },
    {
      id: 'rent',
      icon: Key,
      label: 'Location',
      count: 320
    },
    {
      id: 'tool',
      icon: Wrench,
      label: 'Outils',
      count: 180
    },
    {
      id: 'truck',
      icon: Truck,
      label: 'Utilitaires',
      count: 95
    }
  ]

  return (
    <motion.section className="bg-white border-b border-gray-100 sticky top-[96px] z-30 shadow-sm">
      <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-3">
          {cats.map(({ id, icon: Icon, label, count }) => (
            <button
              key={id}
              onClick={() =>
                onChange(active === id ? null : id)
              }
              className={`flex items-center gap-2 shrink-0 px-4 h-9 rounded-full border text-sm font-medium transition-all duration-200 ${
                active === id
                  ? 'bg-[#C41E1E] border-[#C41E1E] text-white'
                  : 'border-gray-200 text-gray-600 bg-white hover:border-[#C41E1E] hover:text-[#C41E1E]'
              }`}
            >
              <Icon className="w-4 h-4" />

              {label}

              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-400">
                {count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </motion.section>
  )
}

// ============================================================
// BRAND SCROLL
// ============================================================

function BrandScroll({
  active,
  onChange
}: {
  active: string | null
  onChange: (b: string | null) => void
}) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
      <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest shrink-0">
        Marques
      </span>

      {BRANDS.filter((b) => b.is_popular).map((brand) => (
        <button
          key={brand.id}
          onClick={() =>
            onChange(
              brand.name === active ? null : brand.name
            )
          }
          className={`shrink-0 flex items-center gap-2 border rounded-full px-3 h-7 text-xs font-medium transition-all ${
            active === brand.name
              ? 'bg-[#C41E1E] border-[#C41E1E] text-white'
              : 'bg-white border-gray-200 text-gray-700'
          }`}
        >
          {brand.name}
        </button>
      ))}
    </div>
  )
}

// ============================================================
// LISTING CARD
// ============================================================

function ListingCard({
  listing
}: {
  listing: Listing
}) {
  const [liked, setLiked] = useState(false)

  const typeConf = TYPE_CONFIG[listing.type]

  const planConf = listing.seller_plan
    ? PLAN_CONFIG[listing.seller_plan]
    : null

  return (
    <Link
      href={`/annonce/${listing.id}`}
      className="group block"
    >
      <motion.article
        whileHover={{
          y: -10,
          scale: 1.02
        }}
        transition={{
          type: 'spring',
          stiffness: 200
        }}
        className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-all duration-300"
      >
        {/* IMAGE */}
        <div
          className="relative bg-gradient-to-br from-gray-100 to-gray-200"
          style={{ aspectRatio: '16/10' }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <Car className="w-10 h-10 text-gray-200" />
          </div>

          <span
            className={`absolute top-2.5 left-2.5 text-[10px] font-semibold px-2 py-0.5 rounded-full ${typeConf.bg} ${typeConf.text}`}
          >
            {typeConf.label}
          </span>

          {planConf && (
            <span
              className={`absolute top-2.5 right-8 text-[9px] font-bold px-1.5 py-0.5 rounded-full ${planConf.bg} ${planConf.text}`}
            >
              {planConf.label}
            </span>
          )}

          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setLiked(!liked)
            }}
            className="absolute top-2 right-2 w-7 h-7 bg-white/80 rounded-full flex items-center justify-center shadow-sm"
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                liked
                  ? 'fill-[#C41E1E] text-[#C41E1E]'
                  : 'text-gray-400'
              }`}
            />
          </button>
        </div>

        {/* BODY */}
        <div className="p-3">
          <div className="flex items-center justify-between mb-0.5">
            <span className="text-[10px] font-bold text-[#C41E1E] uppercase tracking-wider">
              {listing.brand}
            </span>

            {listing.rating && (
              <div className="flex items-center gap-0.5">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />

                <span className="text-[10px] text-gray-500">
                  {listing.rating}
                </span>
              </div>
            )}
          </div>

          <h3 className="font-display font-semibold text-gray-900 text-sm line-clamp-1 mb-1 group-hover:text-[#C41E1E] transition-colors">
            {listing.model}
          </h3>

          <div className="flex items-baseline gap-1 mb-2">
            <span className="font-bold text-gray-900 text-base">
              {formatPrice(
                listing.type === 'rent' &&
                  listing.rent_per_day
                  ? listing.rent_per_day
                  : listing.price,
                listing.currency
              )}
            </span>
          </div>

          <div className="flex items-center gap-1 text-[10px] text-gray-400">
            <MapPin className="w-3 h-3 shrink-0" />

            <span>{listing.city}</span>
          </div>

          {(listing.mileage || listing.fuel) && (
            <div className="flex items-center gap-1 flex-wrap mt-2">
              {listing.mileage && (
                <span className="inline-flex items-center gap-0.5 text-[9px] bg-gray-50 text-gray-500 px-1.5 py-0.5 rounded-full">
                  <Gauge className="w-2.5 h-2.5" />

                  {listing.mileage} km
                </span>
              )}

              {listing.fuel && (
                <span className="inline-flex items-center gap-0.5 text-[9px] bg-gray-50 text-gray-500 px-1.5 py-0.5 rounded-full">
                  <Fuel className="w-2.5 h-2.5" />

                  {listing.fuel}
                </span>
              )}
            </div>
          )}
        </div>
      </motion.article>
    </Link>
  )
}

// ============================================================
// SECTION HEADER
// ============================================================

function SectionHeader({
  title,
  subtitle,
  href
}: {
  title: string
  subtitle?: string
  href: string
}) {
  return (
    <div className="flex items-end justify-between mb-5">
      <div>
        <h2 className="font-display font-bold text-gray-900 text-xl">
          {title}
        </h2>

        {subtitle && (
          <p className="text-sm text-gray-400 mt-0.5">
            {subtitle}
          </p>
        )}
      </div>

      <Link
        href={href}
        className="flex items-center gap-1 text-sm text-[#C41E1E] font-medium hover:gap-2 transition-all">
        Voir tout
        <ChevronRight className="w-4 h-4" />
      </Link>
    </div>
  )
}