// ============================================================
// MORVIX — Fiche Annonce Détaillée
// Fichier : apps/web/app/annonce/[id]/page.tsx
//
// Page de détail d'une annonce (vente / location / outil).
// Contient :
//  - Carousel photos (avec compteur)
//  - Statut disponibilité + badges
//  - Prix + infos véhicule
//  - Bloc vendeur (nom, plan, note, boutique)
//  - Boutons contact (WhatsApp / Appeler / Réserver)
//  - Description
//  - Annonces similaires (scroll horizontal)
//  - Outils compatibles (si véhicule)
//  - Bouton signaler
// ============================================================

'use client'

import { useState, use } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, Heart, Share2, ChevronLeft, ChevronRight,
  MapPin, Fuel, Gauge, Settings2, Palette, Calendar,
  Star, Shield, Store, MessageCircle, Phone, CalendarDays,
  Flag, Wrench, Car, Key, CheckCircle2, AlertCircle, Clock, X
} from 'lucide-react'
import {
  LISTINGS, FEATURED_SHOPS, formatPrice,
  PLAN_CONFIG, TYPE_CONFIG
} from '@/lib/constants'
import type { Listing } from '@/types'

// ── UTILS ─────────────────────────────────────────────────────
function getStatusConfig(status: string) {
  switch (status) {
    case 'active':   return { label: 'Disponible', icon: CheckCircle2, bg: 'bg-green-100',  text: 'text-green-700' }
    case 'reserved': return { label: 'Réservé',    icon: Clock,        bg: 'bg-amber-100',  text: 'text-amber-700' }
    case 'sold':     return { label: 'Vendu',       icon: AlertCircle,  bg: 'bg-red-100',    text: 'text-red-700'   }
    default:         return { label: 'En attente',  icon: Clock,        bg: 'bg-gray-100',   text: 'text-gray-600'  }
  }
}

// ── MODAL RÉSERVATION ─────────────────────────────────────────
function ReservationModal({
  listing, onClose
}: {
  listing: Listing
  onClose: () => void
}) {
  const [tab, setTab] = useState<'visit' | 'rent' | 'tool'>(
    listing.type === 'rent' ? 'rent' : listing.type === 'tool' ? 'tool' : 'visit'
  )
  const [name,    setName]    = useState('')
  const [phone,   setPhone]   = useState('')
  const [message, setMessage] = useState('')
  const [dateStart, setDateStart] = useState('')
  const [dateEnd,   setDateEnd]   = useState('')
  const [driver, setDriver] = useState(false)
  const [sent, setSent] = useState(false)

  const days = dateStart && dateEnd
    ? Math.max(1, Math.ceil((new Date(dateEnd).getTime() - new Date(dateStart).getTime()) / 86400000))
    : 0

  const handleSend = () => {
    // En production : POST /api/v1/reservations
    setSent(true)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        className="relative bg-white w-full max-w-lg rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl"
      >
        {/* Handle */}
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mt-3 mb-0 sm:hidden" />

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div>
            <h3 className="font-display font-semibold text-gray-900">Faire une réservation</h3>
            <p className="text-xs text-gray-400 mt-0.5">{listing.brand} {listing.model}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>

        {sent ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Réservation envoyée !</h4>
            <p className="text-sm text-gray-500 mb-6">Le vendeur va vous contacter rapidement via WhatsApp ou téléphone.</p>
            <button onClick={onClose} className="w-full py-3 bg-[#C41E1E] text-white font-medium rounded-xl">Fermer</button>
          </div>
        ) : (
          <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
            {/* Nom */}
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Votre nom complet</label>
              <input
                type="text" value={name} onChange={e => setName(e.target.value)}
                placeholder="Ex : Kofi Mensah"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E] transition-colors"
              />
            </div>

            {/* Téléphone */}
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Numéro de contact</label>
              <input
                type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                placeholder="+225 07 00 00 00"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E] transition-colors"
              />
            </div>

            {/* Dates si location */}
            {listing.type === 'rent' && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1 block">Date de début</label>
                    <input type="date" value={dateStart} onChange={e => setDateStart(e.target.value)}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E]" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 mb-1 block">Date de fin</label>
                    <input type="date" value={dateEnd} onChange={e => setDateEnd(e.target.value)}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E]" />
                  </div>
                </div>

                {days > 0 && listing.rent_per_day && (
                  <div className="bg-blue-50 rounded-xl p-3 flex items-center gap-3">
                    <CalendarDays className="w-5 h-5 text-blue-600 shrink-0" />
                    <div className="text-sm">
                      <span className="font-semibold text-blue-800">{days} jour{days > 1 ? 's' : ''}</span>
                      <span className="text-blue-600 ml-2">— Total estimé : </span>
                      <span className="font-bold text-blue-800">{formatPrice(days * listing.rent_per_day, listing.currency)}</span>
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-xs font-medium text-gray-600 mb-2 block">Option chauffeur</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[false, true].map(withDriver => (
                      <button
                        key={String(withDriver)}
                        onClick={() => setDriver(withDriver)}
                        className={`py-2.5 rounded-xl text-sm font-medium border transition-all ${
                          driver === withDriver
                            ? 'bg-[#FCEBEB] border-[#C41E1E] text-[#C41E1E]'
                            : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300'
                        }`}
                      >
                        {withDriver ? '🚗 Avec chauffeur' : '🔑 Sans chauffeur'}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Message */}
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Message (optionnel)</label>
              <textarea
                value={message} onChange={e => setMessage(e.target.value)}
                placeholder="Précisez vos questions ou disponibilités..."
                rows={3}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E] resize-none transition-colors"
              />
            </div>

            {/* Submit */}
            <button
              onClick={handleSend}
              disabled={!name || !phone}
              className="w-full py-3.5 bg-[#C41E1E] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:bg-[#a51818] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Envoyer la réservation
            </button>
            <p className="text-center text-xs text-gray-400 flex items-center justify-center gap-1.5">
              <span className="text-green-500">●</span>
              Envoi automatique via WhatsApp au vendeur
            </p>
          </div>
        )}
      </motion.div>
    </div>
  )
}

// ── MODAL SIGNALEMENT ─────────────────────────────────────────
function ReportModal({ onClose }: { onClose: () => void }) {
  const [reason, setReason] = useState('')
  const [details, setDetails] = useState('')
  const [sent, setSent] = useState(false)

  const reasons = [
    { value: 'fake',             label: 'Annonce fictive ou frauduleuse' },
    { value: 'stolen_photos',    label: 'Photos volées ou non conformes' },
    { value: 'misleading_price', label: 'Prix trompeur' },
    { value: 'ghost_seller',     label: 'Vendeur fantôme — ne répond pas' },
    { value: 'other',            label: 'Autre raison' },
  ]

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        className="relative bg-white w-full max-w-md rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mt-3 sm:hidden" />
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Signaler cette annonce</h3>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-400" /></button>
        </div>
        {sent ? (
          <div className="p-8 text-center">
            <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <p className="font-medium text-gray-700">Signalement envoyé</p>
            <p className="text-sm text-gray-400 mt-1 mb-5">Nous examinerons votre signalement sous 48h.</p>
            <button onClick={onClose} className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium">Fermer</button>
          </div>
        ) : (
          <div className="p-5 space-y-3">
            {reasons.map(r => (
              <label key={r.value} className="flex items-center gap-3 cursor-pointer group">
                <input type="radio" name="reason" value={r.value} checked={reason === r.value}
                  onChange={() => setReason(r.value)}
                  className="accent-[#C41E1E] w-4 h-4 shrink-0" />
                <span className="text-sm text-gray-700 group-hover:text-gray-900">{r.label}</span>
              </label>
            ))}
            <textarea
              value={details} onChange={e => setDetails(e.target.value)}
              placeholder="Détails supplémentaires (optionnel)..."
              rows={2}
              className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E] resize-none mt-2"
            />
            <div className="flex gap-2 pt-1">
              <button onClick={onClose} className="flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium">Annuler</button>
              <button onClick={() => setSent(true)} disabled={!reason}
                className="flex-1 py-2.5 bg-[#C41E1E] disabled:opacity-40 text-white rounded-xl text-sm font-semibold">
                Envoyer
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}

// ── PAGE PRINCIPALE ───────────────────────────────────────────
export default function AnnoncePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)

  // Trouver l'annonce (en prod → fetch API)
  const listing = LISTINGS.find(l => l.id === id) ?? LISTINGS[0]
  const shop = listing.shop_slug ? FEATURED_SHOPS.find(s => s.slug === listing.shop_slug) : null

  const [photoIdx,        setPhotoIdx]        = useState(0)
  const [liked,           setLiked]           = useState(false)
  const [showReservation, setShowReservation] = useState(false)
  const [showReport,      setShowReport]      = useState(false)

  const typeConf   = TYPE_CONFIG[listing.type]
  const planConf   = listing.seller_plan ? PLAN_CONFIG[listing.seller_plan] : null
  const statusConf = getStatusConfig(listing.status)
  const StatusIcon = statusConf.icon

  // Annonces similaires
  const similar = LISTINGS
    .filter(l => l.id !== listing.id && l.brand === listing.brand && l.type === listing.type)
    .slice(0, 6)

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Bonjour, je suis intéressé par votre annonce MORVIX : ${listing.brand} ${listing.model} — ${formatPrice(listing.price, listing.currency)}`
    )
    window.open(`https://wa.me/2250700000000?text=${text}`, '_blank')
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: `${listing.brand} ${listing.model}`, url: window.location.href })
    } else {
      await navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <>
      <div className="min-h-screen bg-[#F3F3F6]">

        {/* ── HEADER ── */}
        <div className="sticky top-0 z-30 bg-[#1a1a2e]">
          <div className="max-w-4xl mx-auto px-4 flex items-center gap-3 h-14">
            <Link href="/explorer" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <span className="text-white font-medium text-sm flex-1 truncate">
              {listing.brand} {listing.model}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setLiked(v => !v)}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Heart className={`w-4 h-4 ${liked ? 'fill-white text-white' : 'text-white'}`} />
              </button>
              <button onClick={handleShare} className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-4 pb-32 space-y-4">

          {/* ── CAROUSEL PHOTOS ── */}
          <div className="relative bg-white rounded-2xl overflow-hidden aspect-[16/9] max-h-80 flex items-center justify-center shadow-sm">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
              {listing.type === 'tool' ? <Wrench className="w-10 h-10 text-gray-300" /> : <Car className="w-10 h-10 text-gray-300" />}
            </div>
            <p className="absolute bottom-6 text-xs text-gray-300">Photos à venir</p>

            {/* Badges overlay */}
            <div className="absolute top-3 left-3 flex gap-2">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${typeConf.bg} ${typeConf.text}`}>
                {typeConf.label}
              </span>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 ${statusConf.bg} ${statusConf.text}`}>
                <StatusIcon className="w-3 h-3" />{statusConf.label}
              </span>
            </div>

            {/* Compteur photos */}
            <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-2.5 py-1 rounded-full">
              {photoIdx + 1} / 8
            </div>

            {/* Navigation carousel */}
            <button
              onClick={() => setPhotoIdx(v => Math.max(0, v - 1))}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setPhotoIdx(v => Math.min(7, v + 1))}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {Array.from({ length: 4 }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPhotoIdx(i)}
                  className={`h-1.5 rounded-full transition-all ${photoIdx === i ? 'w-4 bg-white' : 'w-1.5 bg-white/50'}`}
                />
              ))}
            </div>
          </div>

          {/* ── INFOS PRINCIPALES ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-5 shadow-sm"
          >
            <p className="text-xs font-bold text-[#C41E1E] uppercase tracking-wider mb-1">{listing.brand}</p>
            <h1 className="font-display font-bold text-2xl text-gray-900 leading-tight">{listing.model}</h1>

            <div className="flex items-baseline gap-3 mt-3 mb-2">
              <span className="text-3xl font-bold text-gray-900">
                {listing.type === 'rent' && listing.rent_per_day
                  ? formatPrice(listing.rent_per_day, listing.currency)
                  : formatPrice(listing.price, listing.currency)
                }
              </span>
              {listing.type === 'rent' && <span className="text-gray-400 text-sm">/ jour</span>}
            </div>
            {listing.is_negotiable && (
              <span className="inline-block text-xs font-medium text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-200 mb-3">
                Prix à débattre
              </span>
            )}

            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <MapPin className="w-4 h-4 text-gray-400" />
              <span>{listing.city}</span>
              <span className="text-gray-300">·</span>
              <Calendar className="w-4 h-4 text-gray-400" />
              <span>{new Date(listing.published_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
          </motion.div>

          {/* ── SPECS ── */}
          {(listing.fuel || listing.mileage || listing.transmission || listing.color) && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="bg-white rounded-2xl p-5 shadow-sm"
            >
              <h2 className="font-semibold text-gray-900 mb-3 text-sm">Caractéristiques</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {listing.mileage && (
                  <SpecItem icon={Gauge} label="Kilométrage" value={`${listing.mileage.toLocaleString()} km`} />
                )}
                {listing.fuel && (
                  <SpecItem icon={Fuel} label="Carburant" value={listing.fuel} />
                )}
                {listing.transmission && (
                  <SpecItem icon={Settings2} label="Transmission" value={listing.transmission} />
                )}
                {listing.color && (
                  <SpecItem icon={Palette} label="Couleur" value={listing.color} />
                )}
                {listing.year && (
                  <SpecItem icon={Calendar} label="Année" value={String(listing.year)} />
                )}
              </div>
            </motion.div>
          )}

          {/* ── BLOC VENDEUR ── */}
          {shop && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-5 shadow-sm"
            >
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-[#FCEBEB] flex items-center justify-center font-bold text-[#C41E1E] text-lg flex-shrink-0">
                  {shop.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">{shop.name}</p>
                  <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                    {shop.is_verified && (
                      <span className="text-[10px] font-medium text-green-700 bg-green-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Shield className="w-3 h-3" />Vérifié
                      </span>
                    )}
                    {planConf && (
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${planConf.bg} ${planConf.text}`}>
                        {planConf.label}
                      </span>
                    )}
                  </div>
                  {shop.rating_avg && (
                    <div className="flex items-center gap-1 mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(shop.rating_avg!) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                      ))}
                      <span className="text-xs text-gray-500 ml-1">{shop.rating_avg} · {shop.total_listings} annonces</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Bouton boutique */}
              <Link
                href={`/boutique/${shop.slug}`}
                className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 border border-[#C41E1E]/30 bg-[#FCEBEB]/50 text-[#C41E1E] text-sm font-medium rounded-xl hover:bg-[#FCEBEB] transition-colors"
              >
                <Store className="w-4 h-4" />
                Voir la boutique
              </Link>
            </motion.div>
          )}

          {/* ── BOUTONS CONTACT ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="space-y-2"
          >
            <button
              onClick={handleWhatsApp}
              className="w-full flex items-center justify-center gap-2.5 py-4 bg-[#25D366] text-white font-semibold rounded-2xl hover:bg-[#1fb855] transition-colors shadow-sm"
            >
              <MessageCircle className="w-5 h-5" />
              Contacter via WhatsApp
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button className="flex items-center justify-center gap-2 py-3.5 bg-white border border-gray-200 text-gray-700 font-medium rounded-2xl hover:bg-gray-50 transition-colors text-sm shadow-sm">
                <Phone className="w-4 h-4" />
                Appeler
              </button>

              {/* Réserver : boutiques uniquement */}
              {listing.shop_slug ? (
                <button
                  onClick={() => setShowReservation(true)}
                  className="flex items-center justify-center gap-2 py-3.5 bg-[#C41E1E] text-white font-medium rounded-2xl hover:bg-[#a51818] transition-colors text-sm shadow-sm"
                >
                  <CalendarDays className="w-4 h-4" />
                  Réserver
                </button>
              ) : (
                <div className="flex items-center justify-center py-3.5 bg-gray-50 border border-gray-100 rounded-2xl text-xs text-gray-400 text-center px-2">
                  Réservation via boutique uniquement
                </div>
              )}
            </div>
          </motion.div>

          {/* ── DESCRIPTION ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-5 shadow-sm"
          >
            <h2 className="font-semibold text-gray-900 mb-3 text-sm">Description</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Véhicule en excellent état, full options, climatisation, GPS, caméra de recul.
              Première main, carnet d&apos;entretien complet. Disponible pour essai sur rendez-vous.
              Contact sérieux uniquement.
            </p>
          </motion.div>

          {/* ── ANNONCES SIMILAIRES ── */}
          {similar.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <h2 className="font-semibold text-gray-900 mb-3 text-sm px-0">Véhicules similaires</h2>
              <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4">
                {similar.map(s => (
                  <Link key={s.id} href={`/annonce/${s.id}`} className="flex-shrink-0 w-40 bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-all group">
                    <div className="h-24 bg-gray-100 flex items-center justify-center">
                      <Car className="w-8 h-8 text-gray-300" />
                    </div>
                    <div className="p-2.5">
                      <p className="text-[10px] font-bold text-[#C41E1E]">{s.brand}</p>
                      <p className="text-xs font-semibold text-gray-800 truncate">{s.model}</p>
                      <p className="text-sm font-bold text-gray-900 mt-1">{formatPrice(s.price, s.currency)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── SIGNALEMENT ── */}
          <div className="text-center py-2">
            <button
              onClick={() => setShowReport(true)}
              className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1.5 mx-auto transition-colors"
            >
              <Flag className="w-3.5 h-3.5" />
              Signaler cette annonce
            </button>
          </div>
        </div>
      </div>

      {/* ── MODALS ── */}
      <AnimatePresence>
        {showReservation && (
          <ReservationModal listing={listing} onClose={() => setShowReservation(false)} />
        )}
        {showReport && (
          <ReportModal onClose={() => setShowReport(false)} />
        )}
      </AnimatePresence>
    </>
  )
}

// ── SPEC ITEM ─────────────────────────────────────────────────
function SpecItem({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-2.5">
      <Icon className="w-4 h-4 text-[#C41E1E] shrink-0" />
      <div className="min-w-0">
        <p className="text-xs text-gray-400 leading-none mb-0.5">{label}</p>
        <p className="text-sm font-semibold text-gray-900 truncate">{value}</p>
      </div>
    </div>
  )
}
