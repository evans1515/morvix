'use client'

// ============================================================
// MORVIX — Page Connexion / Inscription / Onboarding
// Fichier : apps/web/app/connexion/page.tsx
//
// 3 étapes :
//   'onboarding' → 3 slides de présentation (1er lancement)
//   'login'      → Connexion (Google | Email | Téléphone)
//   'register'   → Inscription
// ============================================================

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Car, Key, Wrench, Bell, ArrowRight, ArrowLeft,
  Mail, Phone, Eye, EyeOff, X, Check, ChevronDown,
  Loader2
} from 'lucide-react'
import { COUNTRIES } from '@/lib/constants'

// ── TYPES ─────────────────────────────────────────────────────
type Screen = 'onboarding' | 'login' | 'register'
type LoginMethod = 'email' | 'phone'

// ── DONNÉES ONBOARDING ────────────────────────────────────────
const SLIDES = [
  {
    icon: Car,
    color: '#FCEBEB',
    iconColor: '#C41E1E',
    title: 'Achetez, louez,\néquipez-vous',
    desc: 'Véhicules à vendre, location courte et longue durée, outils mécaniques — tout en un seul endroit.',
  },
  {
    icon: () => (
      <svg viewBox="0 0 24 24" className="w-10 h-10" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 16.424c-.252.717-1.463 1.373-2.01 1.455-.547.083-1.229.119-1.982-.124-.457-.15-1.042-.35-1.793-.674-3.163-1.367-5.228-4.537-5.387-4.747-.157-.21-1.28-1.706-1.28-3.252 0-1.547.813-2.305 1.102-2.619.289-.314.631-.393.84-.393.21 0 .42.002.604.01.193.01.45-.073.703.538.263.637.893 2.19.97 2.348.077.157.128.34.026.553-.102.21-.153.34-.305.524-.152.183-.32.41-.456.551-.137.14-.28.294-.12.576.16.281.711 1.17 1.525 1.895 1.05.936 1.934 1.226 2.207 1.367.273.14.43.117.59-.07.16-.188.685-.802.868-1.076.183-.274.366-.228.617-.137.251.091 1.598.754 1.872.892.273.138.456.205.525.32.069.114.069.66-.183 1.376z"/>
      </svg>
    ),
    color: '#E1F5EE',
    iconColor: '#25D366',
    title: 'Contactez directement\nvia WhatsApp',
    desc: 'Un clic pour contacter le vendeur. Aucun intermédiaire, aucune commission cachée. Vous négociez directement.',
  },
  {
    icon: Bell,
    color: '#FAEEDA',
    iconColor: '#BA7517',
    title: 'Des alertes intelligentes\npour ne rien rater',
    desc: "Fixez votre budget, MORVIX vous prévient dès qu'un véhicule correspond. En français ou en anglais.",
  },
]

// ── COMPOSANT PRINCIPAL ───────────────────────────────────────
export default function ConnexionPage() {
  const [screen,  setScreen]  = useState<Screen>('onboarding')
  const [slideIdx, setSlideIdx] = useState(0)

  // Sauter l'onboarding si déjà vu
  useEffect(() => {
    if (localStorage.getItem('morvix_onboarded')) {
      setScreen('login')
    }
  }, [])

  const finishOnboarding = () => {
    localStorage.setItem('morvix_onboarded', '1')
    setScreen('register')
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <AnimatePresence mode="wait">
        {screen === 'onboarding' && (
          <OnboardingScreen
            key="onboarding"
            slideIdx={slideIdx}
            setSlideIdx={setSlideIdx}
            onFinish={finishOnboarding}
            onSkip={() => { localStorage.setItem('morvix_onboarded', '1'); setScreen('login') }}
          />
        )}
        {screen === 'login' && (
          <LoginScreen
            key="login"
            onSwitchToRegister={() => setScreen('register')}
          />
        )}
        {screen === 'register' && (
          <RegisterScreen
            key="register"
            onSwitchToLogin={() => setScreen('login')}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

// ── ONBOARDING ────────────────────────────────────────────────
function OnboardingScreen({
  slideIdx, setSlideIdx, onFinish, onSkip
}: {
  slideIdx: number
  setSlideIdx: (i: number) => void
  onFinish: () => void
  onSkip: () => void
}) {
  const slide = SLIDES[slideIdx]
  const isLast = slideIdx === SLIDES.length - 1

  const next = () => {
    if (isLast) onFinish()
    else setSlideIdx(slideIdx + 1)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -40 }}
      className="flex-1 flex flex-col min-h-screen"
    >
      {/* Skip */}
      <div className="flex justify-end p-5">
        <button
          onClick={onSkip}
          className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          Passer →
        </button>
      </div>

      {/* Slide content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={slideIdx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center"
          >
            {/* Icon */}
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center mb-8"
              style={{ backgroundColor: slide.color }}
            >
              {slideIdx === 1 ? (
                <div style={{ color: slide.iconColor }}>
                  {/* WhatsApp icon inline */}
                  <svg viewBox="0 0 24 24" className="w-12 h-12" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 16.424c-.252.717-1.463 1.373-2.01 1.455-.547.083-1.229.119-1.982-.124-.457-.15-1.042-.35-1.793-.674-3.163-1.367-5.228-4.537-5.387-4.747-.157-.21-1.28-1.706-1.28-3.252 0-1.547.813-2.305 1.102-2.619.289-.314.631-.393.84-.393.21 0 .42.002.604.01.193.01.45-.073.703.538.263.637.893 2.19.97 2.348.077.157.128.34.026.553-.102.21-.153.34-.305.524-.152.183-.32.41-.456.551-.137.14-.28.294-.12.576.16.281.711 1.17 1.525 1.895 1.05.936 1.934 1.226 2.207 1.367.273.14.43.117.59-.07.16-.188.685-.802.868-1.076.183-.274.366-.228.617-.137.251.091 1.598.754 1.872.892.273.138.456.205.525.32.069.114.069.66-.183 1.376z"/>
                  </svg>
                </div>
              ) : (
                <slide.icon
                  className="w-12 h-12"
                  style={{ color: slide.iconColor }}
                />
              )}
            </div>

            {/* Text */}
            <h2 className="font-display font-bold text-2xl text-gray-900 leading-tight mb-4 whitespace-pre-line">
              {slide.title}
            </h2>
            <p className="text-gray-500 text-base leading-relaxed max-w-xs">
              {slide.desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom */}
      <div className="px-8 pb-10 space-y-4">
        {/* Dots */}
        <div className="flex justify-center gap-2 mb-6">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlideIdx(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === slideIdx ? 'w-6 bg-[#C41E1E]' : 'w-1.5 bg-gray-200'
              }`}
            />
          ))}
        </div>

        {/* Bouton principal */}
        <button
          onClick={next}
          className="w-full py-4 bg-[#C41E1E] text-white font-semibold rounded-2xl flex items-center justify-center gap-2 hover:bg-[#a51818] transition-colors shadow-sm"
        >
          {isLast ? 'Créer mon compte' : 'Suivant'}
          <ArrowRight className="w-5 h-5" />
        </button>

        {/* Continuer sans compte */}
        <Link
          href="/"
          className="block w-full py-3.5 text-center text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          Continuer sans compte →
        </Link>
      </div>
    </motion.div>
  )
}

// ── LOGIN ─────────────────────────────────────────────────────
function LoginScreen({ onSwitchToRegister }: { onSwitchToRegister: () => void }) {
  const [method,   setMethod]   = useState<LoginMethod>('email')
  const [email,    setEmail]    = useState('')
  const [phone,    setPhone]    = useState('')
  const [password, setPassword] = useState('')
  const [showPwd,  setShowPwd]  = useState(false)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')

  const handleSubmit = async () => {
    setError('')
    if (!password || (method === 'email' ? !email : !phone)) {
      setError('Veuillez remplir tous les champs.')
      return
    }
    setLoading(true)
    // TODO : POST /api/v1/auth/login
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setError('Identifiants incorrects. Vérifiez et réessayez.')
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="flex-1 flex flex-col min-h-screen"
    >
      {/* Header rouge */}
      <div className="bg-[#C41E1E] px-6 pt-12 pb-8 text-center">
        <Link href="/" className="inline-block mb-6">
          <span className="font-display font-bold text-2xl text-white tracking-tight">
            MOR<span className="text-[#F5C842]">VIX</span>
          </span>
        </Link>
        <h1 className="font-display font-bold text-xl text-white mb-1">Connexion</h1>
        <p className="text-white/65 text-sm">Connectez-vous pour continuer</p>
      </div>

      <div className="flex-1 px-6 py-8 space-y-4 max-w-sm mx-auto w-full">
        {/* Google */}
        <button className="w-full flex items-center justify-center gap-3 py-3.5 bg-white border border-gray-200 rounded-2xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continuer avec Google
        </button>

        {/* Séparateur */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-gray-100" />
          <span className="text-xs text-gray-400">ou</span>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        {/* Toggle Email / Téléphone */}
        <div className="flex bg-gray-100 rounded-xl p-1">
          {(['email', 'phone'] as const).map(m => (
            <button
              key={m}
              onClick={() => setMethod(m)}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                method === m
                  ? 'bg-white text-[#C41E1E] shadow-sm'
                  : 'text-gray-500'
              }`}
            >
              {m === 'email' ? 'Email' : 'Téléphone'}
            </button>
          ))}
        </div>

        {/* Champ email ou téléphone */}
        {method === 'email' ? (
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="vous@email.com"
              className="w-full pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E] transition-colors"
            />
          </div>
        ) : (
          <PhoneInput value={phone} onChange={setPhone} />
        )}

        {/* Mot de passe */}
        <div className="relative">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">••</div>
          <input
            type={showPwd ? 'text' : 'password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Mot de passe"
            className="w-full pl-10 pr-10 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E] transition-colors"
          />
          <button
            onClick={() => setShowPwd(v => !v)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        {/* Erreur */}
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-[#C41E1E] bg-[#FCEBEB] px-3 py-2 rounded-lg"
          >
            {error}
          </motion.p>
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full py-4 bg-[#C41E1E] disabled:opacity-60 text-white font-semibold rounded-2xl flex items-center justify-center gap-2 hover:bg-[#a51818] transition-colors"
        >
          {loading
            ? <><Loader2 className="w-4 h-4 animate-spin" />Connexion...</>
            : <>Se connecter<ArrowRight className="w-4 h-4" /></>
          }
        </button>

        {/* Mot de passe oublié */}
        <div className="text-center">
          <button className="text-sm text-[#C41E1E] hover:underline">
            Mot de passe oublié ?
          </button>
        </div>

        {/* Switch vers inscription */}
        <p className="text-center text-sm text-gray-400 pt-2">
          Pas encore de compte ?{' '}
          <button
            onClick={onSwitchToRegister}
            className="text-[#C41E1E] font-medium hover:underline"
          >
            S&apos;inscrire
          </button>
        </p>
      </div>
    </motion.div>
  )
}

// ── REGISTER ──────────────────────────────────────────────────
function RegisterScreen({ onSwitchToLogin }: { onSwitchToLogin: () => void }) {
  const [name,     setName]     = useState('')
  const [email,    setEmail]    = useState('')
  const [phone,    setPhone]    = useState('')
  const [password, setPassword] = useState('')
  const [showPwd,  setShowPwd]  = useState(false)
  const [country,  setCountry]  = useState(COUNTRIES[0])
  const [lang,     setLang]     = useState<'fr' | 'en'>('fr')
  const [loading,  setLoading]  = useState(false)
  const [step,     setStep]     = useState<'form' | 'otp'>('form')
  const [otp,      setOtp]      = useState(['', '', '', '', '', ''])
  const [agreed,   setAgreed]   = useState(false)
  const [error,    setError]    = useState('')

  const handleSubmit = async () => {
    setError('')
    if (!name || !phone || !password) {
      setError('Veuillez remplir tous les champs obligatoires.')
      return
    }
    if (!agreed) {
      setError("Veuillez accepter les conditions d'utilisation.")
      return
    }
    setLoading(true)
    // TODO : POST /api/v1/auth/register
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setStep('otp')
  }

  const handleOtpChange = (val: string, idx: number) => {
    if (!/^\d?$/.test(val)) return
    const next = [...otp]
    next[idx] = val
    setOtp(next)
    // Auto-focus next
    if (val && idx < 5) {
      const el = document.getElementById(`otp-${idx + 1}`)
      el?.focus()
    }
  }

  const handleVerifyOtp = async () => {
    setLoading(true)
    // TODO : POST /api/v1/auth/verify-otp
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    // Redirect to home after success
    window.location.href = '/'
  }

  if (step === 'otp') {
    return (
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-1 flex flex-col min-h-screen"
      >
        <div className="bg-[#C41E1E] px-6 pt-12 pb-8 text-center">
          <span className="font-display font-bold text-2xl text-white tracking-tight">
            MOR<span className="text-[#F5C842]">VIX</span>
          </span>
          <h1 className="font-display font-bold text-xl text-white mt-4 mb-1">Vérification</h1>
          <p className="text-white/65 text-sm">Code envoyé au {country.phone_prefix} {phone}</p>
        </div>

        <div className="flex-1 px-6 py-10 max-w-sm mx-auto w-full space-y-6">
          <p className="text-sm text-gray-500 text-center">
            Entrez le code à 6 chiffres reçu par SMS
          </p>

          {/* OTP inputs */}
          <div className="flex justify-center gap-3">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={e => handleOtpChange(e.target.value, i)}
                className={`w-12 h-14 text-center text-xl font-bold border-2 rounded-xl outline-none transition-colors ${
                  digit ? 'border-[#C41E1E] bg-[#FCEBEB] text-[#C41E1E]' : 'border-gray-200 bg-gray-50'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleVerifyOtp}
            disabled={otp.some(d => !d) || loading}
            className="w-full py-4 bg-[#C41E1E] disabled:opacity-60 text-white font-semibold rounded-2xl flex items-center justify-center gap-2"
          >
            {loading
              ? <><Loader2 className="w-4 h-4 animate-spin" />Vérification...</>
              : <><Check className="w-4 h-4" />Confirmer</>
            }
          </button>

          <p className="text-center text-sm text-gray-400">
            Pas reçu ?{' '}
            <button className="text-[#C41E1E] font-medium">Renvoyer le code</button>
          </p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="flex-1 flex flex-col min-h-screen"
    >
      {/* Header */}
      <div className="bg-[#C41E1E] px-6 pt-12 pb-8 text-center">
        <Link href="/" className="inline-block mb-4">
          <span className="font-display font-bold text-2xl text-white tracking-tight">
            MOR<span className="text-[#F5C842]">VIX</span>
          </span>
        </Link>
        <h1 className="font-display font-bold text-xl text-white mb-1">Créer un compte</h1>
        <p className="text-white/65 text-sm">Gratuit, sans engagement</p>
      </div>

      <div className="flex-1 px-6 py-6 space-y-3.5 max-w-sm mx-auto w-full">

        {/* Google */}
        <button className="w-full flex items-center justify-center gap-3 py-3.5 bg-white border border-gray-200 rounded-2xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continuer avec Google
        </button>

        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-gray-100" />
          <span className="text-xs text-gray-400">ou</span>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        {/* Nom */}
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Nom complet *"
          className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E] transition-colors"
        />

        {/* Téléphone */}
        <PhoneInput value={phone} onChange={setPhone} />

        {/* Email optionnel */}
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Email (optionnel)"
            className="w-full pl-10 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E] transition-colors"
          />
        </div>

        {/* Mot de passe */}
        <div className="relative">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">••</div>
          <input
            type={showPwd ? 'text' : 'password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Mot de passe *"
            className="w-full pl-10 pr-10 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E] transition-colors"
          />
          <button
            onClick={() => setShowPwd(v => !v)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400"
          >
            {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>

        {/* Pays */}
        <div className="relative">
          <select
            value={country.code}
            onChange={e => setCountry(COUNTRIES.find(c => c.code === e.target.value) ?? COUNTRIES[0])}
            className="w-full appearance-none px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 outline-none focus:border-[#C41E1E] pr-8 transition-colors"
          >
            {COUNTRIES.map(c => (
              <option key={c.code} value={c.code}>{c.flag} {c.name_fr}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        {/* Langue */}
        <div className="flex bg-gray-100 rounded-xl p-1">
          {(['fr', 'en'] as const).map(l => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                lang === l ? 'bg-white text-[#C41E1E] shadow-sm' : 'text-gray-500'
              }`}
            >
              {l === 'fr' ? '🇫🇷 Français' : '🇬🇧 English'}
            </button>
          ))}
        </div>

        {/* CGU */}
        <label className="flex items-start gap-3 cursor-pointer">
          <button
            onClick={() => setAgreed(v => !v)}
            className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
              agreed ? 'bg-[#C41E1E] border-[#C41E1E]' : 'border-gray-300'
            }`}
          >
            {agreed && <Check className="w-3 h-3 text-white" />}
          </button>
          <span className="text-xs text-gray-500 leading-relaxed">
            J&apos;accepte les{' '}
            <Link href="/cgu" className="text-[#C41E1E] underline">conditions d&apos;utilisation</Link>
            {' '}et la{' '}
            <Link href="/confidentialite" className="text-[#C41E1E] underline">politique de confidentialité</Link>
            {' '}de MORVIX.
          </span>
        </label>

        {/* Erreur */}
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-[#C41E1E] bg-[#FCEBEB] px-3 py-2 rounded-lg"
          >
            {error}
          </motion.p>
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full py-4 bg-[#C41E1E] disabled:opacity-60 text-white font-semibold rounded-2xl flex items-center justify-center gap-2 hover:bg-[#a51818] transition-colors"
        >
          {loading
            ? <><Loader2 className="w-4 h-4 animate-spin" />Création du compte...</>
            : <>Créer mon compte<ArrowRight className="w-4 h-4" /></>
          }
        </button>

        {/* Switch login */}
        <p className="text-center text-sm text-gray-400 pb-4">
          Déjà un compte ?{' '}
          <button
            onClick={onSwitchToLogin}
            className="text-[#C41E1E] font-medium hover:underline"
          >
            Se connecter
          </button>
        </p>
      </div>
    </motion.div>
  )
}

// ── PHONE INPUT COMPOSANT ─────────────────────────────────────
function PhoneInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [countryCode, setCountryCode] = useState(COUNTRIES[0])
  const [open, setOpen] = useState(false)

  return (
    <div className="relative flex gap-2">
      {/* Sélecteur pays */}
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-1.5 px-3 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 hover:border-gray-300 transition-colors shrink-0"
      >
        <span>{countryCode.flag}</span>
        <span className="text-xs font-medium">{countryCode.phone_prefix}</span>
        <ChevronDown className="w-3 h-3 text-gray-400" />
      </button>

      {/* Dropdown pays */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 rounded-xl shadow-xl z-20 overflow-hidden"
          >
            <div className="max-h-48 overflow-y-auto">
              {COUNTRIES.map(c => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => { setCountryCode(c); setOpen(false) }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors text-left"
                >
                  <span>{c.flag}</span>
                  <span className="flex-1 text-gray-700">{c.name_fr}</span>
                  <span className="text-gray-400 text-xs">{c.phone_prefix}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Numéro */}
      <div className="flex-1 relative">
        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="tel"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="07 00 00 00 00"
          className="w-full pl-9 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-[#C41E1E] transition-colors"
        />
      </div>
    </div>
  )
}