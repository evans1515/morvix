'use client'

// ============================================================
// MORVIX — Page Profil Utilisateur
// Fichier : apps/web/app/profil/page.tsx
//
// Sections :
//   - Avatar + infos du compte
//   - Menu : Infos personnelles, Langue, Pays & devise
//   - Préférences : Notifications, Historique
//   - Autres : CGU, Aide, Signaler
//   - Déconnexion
// ============================================================

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft, User, Globe, MapPin, Bell, History,
  FileText, HelpCircle, Flag, LogOut, ChevronRight,
  Shield, Check, Camera, Edit2, Phone, Mail,
  Star, Package, Heart, AlertCircle, X, Save,
  Loader2, Store
} from 'lucide-react'
import { COUNTRIES } from '@/lib/constants'
import type { Country } from '@/types'

// ── DONNÉES MOCK UTILISATEUR ──────────────────────────────────
const MOCK_USER = {
  name:         'Kofi Koffi',
  email:        'kofi.koffi@gmail.com',
  phone:        '+233 54 00 00 00',
  country:      COUNTRIES[2], // Ghana
  lang:         'fr' as 'fr' | 'en',
  is_verified:  true,
  member_since: 'janvier 2026',
  initials:     'KK',
  stats: {
    favorites:    4,
    listings:     0,
    reservations: 2,
    reviews:      1,
  },
}

// ── PAGE PRINCIPALE ───────────────────────────────────────────
export default function ProfilPage() {
  const [user, setUser]           = useState(MOCK_USER)
  const [activeModal, setModal]   = useState<string | null>(null)

  const closeModal = () => setModal(null)

  return (
    <>
      <div className="min-h-screen bg-[#F3F3F6]">

        {/* ── HEADER ── */}
        <div className="bg-[#1a1a2e]">
          <div className="max-w-lg mx-auto px-4 flex items-center justify-between h-14">
            <Link href="/" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <span className="font-display font-bold text-white tracking-tight">
              MOR<span className="text-[#F5C842]">VIX</span>
            </span>
            <Link href="/profil/parametres" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white">
              <Edit2 className="w-4 h-4" />
            </Link>
          </div>

          {/* Avatar section */}
          <div className="max-w-lg mx-auto px-4 pb-8 pt-4 flex flex-col items-center text-center">
            <div className="relative mb-4">
              <div className="w-20 h-20 rounded-full bg-[#C41E1E] flex items-center justify-center text-white font-display font-bold text-2xl shadow-lg">
                {user.initials}
              </div>
              <button className="absolute bottom-0 right-0 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-md border border-gray-100">
                <Camera className="w-3.5 h-3.5 text-gray-600" />
              </button>
            </div>

            <h1 className="font-display font-bold text-xl text-white mb-1">{user.name}</h1>
            <p className="text-white/50 text-sm">{user.email}</p>

            {/* Badges */}
            <div className="flex items-center gap-2 mt-3 flex-wrap justify-center">
              {user.is_verified && (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-green-300 bg-green-900/30 px-2.5 py-1 rounded-full border border-green-700/30">
                  <Shield className="w-3 h-3" />Vérifié
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-[11px] text-white/40 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                Membre depuis {user.member_since}
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-lg mx-auto px-4 py-4 space-y-4 pb-10">

          {/* ── STATS RAPIDES ── */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { icon: Heart,   label: 'Favoris',      value: user.stats.favorites    },
              { icon: Package, label: 'Annonces',      value: user.stats.listings     },
              { icon: Store,   label: 'Réservations',  value: user.stats.reservations },
              { icon: Star,    label: 'Avis',          value: user.stats.reviews      },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-white rounded-2xl p-3 text-center shadow-sm border border-gray-100">
                <Icon className="w-4 h-4 text-[#C41E1E] mx-auto mb-1.5" />
                <p className="font-bold text-gray-900 text-lg leading-none">{value}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          {/* ── MON COMPTE ── */}
          <MenuSection title="Mon compte">
            <MenuItem
              icon={User}
              iconBg="bg-[#FCEBEB]"
              iconColor="text-[#C41E1E]"
              title="Informations personnelles"
              subtitle={`${user.name} · ${user.phone}`}
              onClick={() => setModal('edit_profile')}
            />
            <MenuItem
              icon={Globe}
              iconBg="bg-[#EAF3DE]"
              iconColor="text-green-700"
              title="Langue de l'app"
              subtitle={user.lang === 'fr' ? 'Français' : 'English'}
              onClick={() => setModal('lang')}
            />
            <MenuItem
              icon={MapPin}
              iconBg="bg-[#E6F1FB]"
              iconColor="text-blue-700"
              title="Pays et devise"
              subtitle={`${user.country.flag} ${user.country.name_fr} · ${user.country.currency_symbol} ${user.country.currency}`}
              onClick={() => setModal('country')}
            />
          </MenuSection>

          {/* ── PRÉFÉRENCES ── */}
          <MenuSection title="Préférences">
            <MenuItem
              icon={Bell}
              iconBg="bg-[#FAEEDA]"
              iconColor="text-amber-700"
              title="Notifications"
              subtitle="Push, alertes prix, nouvelles annonces"
              onClick={() => setModal('notifications')}
            />
            <MenuItem
              icon={History}
              iconBg="bg-[#EAF3DE]"
              iconColor="text-green-700"
              title="Historique des annonces vues"
              subtitle="12 annonces consultées"
              href="/historique"
            />
          </MenuSection>

          {/* ── AUTRES ── */}
          <MenuSection title="Autres">
            <MenuItem
              icon={FileText}
              iconBg="bg-[#EEEDFE]"
              iconColor="text-purple-700"
              title="Conditions d'utilisation"
              href="/cgu"
            />
            <MenuItem
              icon={HelpCircle}
              iconBg="bg-[#F1EFE8]"
              iconColor="text-gray-600"
              title="Aide et support"
              subtitle="WhatsApp MORVIX"
              onClick={() => window.open('https://wa.me/2250700000000', '_blank')}
            />
            <MenuItem
              icon={Flag}
              iconBg="bg-[#FCEBEB]"
              iconColor="text-[#C41E1E]"
              title="Signaler un problème"
              badge="!"
              onClick={() => setModal('report')}
            />
          </MenuSection>

          {/* ── DÉCONNEXION ── */}
          <button
            onClick={() => setModal('logout')}
            className="w-full flex items-center justify-center gap-2 py-4 bg-[#FCEBEB] text-[#C41E1E] font-semibold rounded-2xl border border-red-100 hover:bg-red-100 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Se déconnecter
          </button>

          {/* Version */}
          <p className="text-center text-xs text-gray-300 pb-2">MORVIX v1.0 · Abidjan 🇨🇮</p>
        </div>
      </div>

      {/* ── MODALS ── */}
      <AnimatePresence>
        {activeModal === 'edit_profile' && (
          <EditProfileModal user={user} onSave={u => { setUser(u); closeModal() }} onClose={closeModal} />
        )}
        {activeModal === 'lang' && (
          <LangModal current={user.lang} onSave={l => { setUser(u => ({ ...u, lang: l })); closeModal() }} onClose={closeModal} />
        )}
        {activeModal === 'country' && (
          <CountryModal current={user.country} onSave={c => { setUser(u => ({ ...u, country: c })); closeModal() }} onClose={closeModal} />
        )}
        {activeModal === 'notifications' && (
          <NotificationsModal onClose={closeModal} />
        )}
        {activeModal === 'report' && (
          <ReportModal onClose={closeModal} />
        )}
        {activeModal === 'logout' && (
          <LogoutModal onConfirm={() => { closeModal(); window.location.href = '/connexion' }} onClose={closeModal} />
        )}
      </AnimatePresence>
    </>
  )
}

// ── COMPOSANTS UI ─────────────────────────────────────────────

function MenuSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">{title}</p>
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm divide-y divide-gray-50">
        {children}
      </div>
    </div>
  )
}

function MenuItem({
  icon: Icon, iconBg, iconColor, title, subtitle, badge, onClick, href
}: {
  icon: React.ComponentType<{ className?: string }>
  iconBg: string
  iconColor: string
  title: string
  subtitle?: string
  badge?: string
  onClick?: () => void
  href?: string
}) {
  const inner = (
    <div className="flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 transition-colors cursor-pointer">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
        <Icon className={`w-4 h-4 ${iconColor}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900">{title}</p>
        {subtitle && <p className="text-xs text-gray-400 mt-0.5 truncate">{subtitle}</p>}
      </div>
      {badge && (
        <span className="w-5 h-5 bg-[#FCEBEB] text-[#C41E1E] text-xs font-bold rounded-full flex items-center justify-center">
          {badge}
        </span>
      )}
      <ChevronRight className="w-4 h-4 text-gray-300 shrink-0" />
    </div>
  )

  if (href) return <Link href={href}>{inner}</Link>
  return <button onClick={onClick} className="w-full text-left">{inner}</button>
}

// ── MODAL BASE ────────────────────────────────────────────────
function ModalBase({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative bg-white w-full max-w-sm rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mt-3 mb-0 sm:hidden" />
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-display font-semibold text-gray-900">{title}</h3>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
            <X className="w-4 h-4 text-gray-600" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </motion.div>
    </div>
  )
}

// ── MODAL EDIT PROFIL ─────────────────────────────────────────
function EditProfileModal({
  user, onSave, onClose
}: {
  user: typeof MOCK_USER
  onSave: (u: typeof MOCK_USER) => void
  onClose: () => void
}) {
  const [name,  setName]  = useState(user.name)
  const [phone, setPhone] = useState(user.phone)
  const [email, setEmail] = useState(user.email)
  const [loading, setLoading] = useState(false)

  const handleSave = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    onSave({ ...user, name, phone, email })
  }

  return (
    <ModalBase title="Informations personnelles" onClose={onClose}>
      <div className="space-y-3">
        <div className="relative">
          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" value={name} onChange={e => setName(e.target.value)}
            placeholder="Nom complet"
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E]" />
        </div>
        <div className="relative">
          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="tel" value={phone} onChange={e => setPhone(e.target.value)}
            placeholder="Téléphone"
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E]" />
        </div>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="email" value={email} onChange={e => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E]" />
        </div>
        <button onClick={handleSave} disabled={loading}
          className="w-full py-3.5 bg-[#C41E1E] disabled:opacity-60 text-white font-semibold rounded-xl flex items-center justify-center gap-2">
          {loading
            ? <><Loader2 className="w-4 h-4 animate-spin" />Enregistrement...</>
            : <><Save className="w-4 h-4" />Enregistrer</>
          }
        </button>
      </div>
    </ModalBase>
  )
}

// ── MODAL LANGUE ──────────────────────────────────────────────
function LangModal({ current, onSave, onClose }: { current: 'fr' | 'en'; onSave: (l: 'fr' | 'en') => void; onClose: () => void }) {
  const [selected, setSelected] = useState(current)
  const langs = [{ code: 'fr' as const, label: '🇫🇷 Français' }, { code: 'en' as const, label: '🇬🇧 English' }]

  return (
    <ModalBase title="Langue de l'app" onClose={onClose}>
      <div className="space-y-2 mb-4">
        {langs.map(l => (
          <button key={l.code} onClick={() => setSelected(l.code)}
            className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl border transition-all ${
              selected === l.code ? 'border-[#C41E1E] bg-[#FCEBEB]' : 'border-gray-200 bg-gray-50'
            }`}
          >
            <span className={`font-medium text-sm ${selected === l.code ? 'text-[#C41E1E]' : 'text-gray-700'}`}>{l.label}</span>
            {selected === l.code && <Check className="w-4 h-4 text-[#C41E1E]" />}
          </button>
        ))}
      </div>
      <button onClick={() => onSave(selected)}
        className="w-full py-3.5 bg-[#C41E1E] text-white font-semibold rounded-xl">
        Confirmer
      </button>
    </ModalBase>
  )
}

// ── MODAL PAYS ────────────────────────────────────────────────
function CountryModal({ current, onSave, onClose }: { current: Country; onSave: (c: Country) => void; onClose: () => void }) {
  const [selected, setSelected] = useState(current)

  return (
    <ModalBase title="Pays et devise" onClose={onClose}>
      <div className="space-y-1 mb-4 max-h-64 overflow-y-auto">
        {COUNTRIES.map(c => (
          <button key={c.code} onClick={() => setSelected(c)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
              selected.code === c.code ? 'border-[#C41E1E] bg-[#FCEBEB]' : 'border-transparent hover:bg-gray-50'
            }`}
          >
            <span className="text-xl">{c.flag}</span>
            <span className={`flex-1 text-sm font-medium text-left ${selected.code === c.code ? 'text-[#C41E1E]' : 'text-gray-700'}`}>{c.name_fr}</span>
            <span className="text-xs text-gray-400">{c.currency_symbol} {c.currency}</span>
            {selected.code === c.code && <Check className="w-4 h-4 text-[#C41E1E] shrink-0" />}
          </button>
        ))}
      </div>
      <button onClick={() => onSave(selected)}
        className="w-full py-3.5 bg-[#C41E1E] text-white font-semibold rounded-xl">
        Confirmer
      </button>
    </ModalBase>
  )
}

// ── MODAL NOTIFICATIONS ───────────────────────────────────────
function NotificationsModal({ onClose }: { onClose: () => void }) {
  const [prefs, setPrefs] = useState({
    price_alerts:    true,
    new_listings:    true,
    reservations:    true,
    admin_messages:  false,
    subscription:    true,
  })

  const toggle = (key: keyof typeof prefs) => setPrefs(p => ({ ...p, [key]: !p[key] }))

  const items = [
    { key: 'price_alerts'   as const, label: 'Alertes de prix',            desc: 'Quand un prix baisse sous votre seuil' },
    { key: 'new_listings'   as const, label: 'Nouvelles annonces',          desc: 'Annonces correspondant à vos alertes'  },
    { key: 'reservations'   as const, label: 'Réservations',                desc: 'Confirmations et mises à jour'         },
    { key: 'admin_messages' as const, label: 'Messages MORVIX',             desc: 'Actualités et nouveautés de la plateforme' },
    { key: 'subscription'   as const, label: "Expiration d'abonnement",     desc: 'Rappels avant expiration boutique'     },
  ]

  return (
    <ModalBase title="Notifications" onClose={onClose}>
      <div className="space-y-3 mb-4">
        {items.map(item => (
          <div key={item.key} className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900">{item.label}</p>
              <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
            </div>
            <button
              onClick={() => toggle(item.key)}
              className={`w-11 h-6 rounded-full transition-colors shrink-0 relative ${prefs[item.key] ? 'bg-[#C41E1E]' : 'bg-gray-200'}`}
            >
              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${prefs[item.key] ? 'right-0.5' : 'left-0.5'}`} />
            </button>
          </div>
        ))}
      </div>
      <button onClick={onClose}
        className="w-full py-3.5 bg-[#C41E1E] text-white font-semibold rounded-xl">
        Enregistrer
      </button>
    </ModalBase>
  )
}

// ── MODAL SIGNALEMENT ─────────────────────────────────────────
function ReportModal({ onClose }: { onClose: () => void }) {
  const [msg, setMsg] = useState('')
  const [sent, setSent] = useState(false)

  if (sent) return (
    <ModalBase title="Signalement envoyé" onClose={onClose}>
      <div className="text-center py-4">
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <Check className="w-7 h-7 text-green-600" />
        </div>
        <p className="text-sm text-gray-500 mb-4">Votre signalement a été envoyé. Nous vous répondrons sous 48h.</p>
        <button onClick={onClose} className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium">Fermer</button>
      </div>
    </ModalBase>
  )

  return (
    <ModalBase title="Signaler un problème" onClose={onClose}>
      <div className="space-y-3">
        <div className="flex items-start gap-3 bg-amber-50 rounded-xl p-3 border border-amber-100">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700">Décrivez votre problème avec précision. Notre équipe vous répondra rapidement via WhatsApp ou email.</p>
        </div>
        <textarea
          value={msg} onChange={e => setMsg(e.target.value)}
          placeholder="Décrivez votre problème..."
          rows={4}
          className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E] resize-none"
        />
        <button onClick={() => msg && setSent(true)} disabled={!msg}
          className="w-full py-3.5 bg-[#C41E1E] disabled:opacity-40 text-white font-semibold rounded-xl">
          Envoyer le signalement
        </button>
      </div>
    </ModalBase>
  )
}

// ── MODAL DÉCONNEXION ─────────────────────────────────────────
function LogoutModal({ onConfirm, onClose }: { onConfirm: () => void; onClose: () => void }) {
  return (
    <ModalBase title="Se déconnecter" onClose={onClose}>
      <div className="text-center py-2">
        <div className="w-14 h-14 bg-[#FCEBEB] rounded-full flex items-center justify-center mx-auto mb-4">
          <LogOut className="w-6 h-6 text-[#C41E1E]" />
        </div>
        <p className="text-gray-600 text-sm mb-6">Êtes-vous sûr de vouloir vous déconnecter de MORVIX ?</p>
        <div className="flex gap-3">
          <button onClick={onClose}
            className="flex-1 py-3 bg-gray-100 text-gray-700 font-medium rounded-xl text-sm hover:bg-gray-200 transition-colors">
            Annuler
          </button>
          <button onClick={onConfirm}
            className="flex-1 py-3 bg-[#C41E1E] text-white font-semibold rounded-xl text-sm hover:bg-[#a51818] transition-colors">
            Déconnecter
          </button>
        </div>
      </div>
    </ModalBase>
  )
}