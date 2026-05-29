// ============================================================
// MORVIX — Layout racine
// Fichier : apps/web/app/layout.tsx
//
// Ce fichier est le "cadre" de toute l'application.
// Next.js l'applique automatiquement à TOUTES les pages.
// Il contient :
// - Les balises <html> et <body>
// - Les métadonnées SEO (titre, description, OpenGraph)
// - L'import du CSS global
//
// IMPORTANT : Ne jamais supprimer ce fichier.
// ============================================================

import type { Metadata } from 'next'
import './globals.css'

// ── MÉTADONNÉES SEO ───────────────────────────────────────────
// Ces informations apparaissent dans :
// - L'onglet du navigateur (title)
// - Les résultats Google (title + description)
// - Les partages sur WhatsApp/Facebook (OpenGraph)
export const metadata: Metadata = {
  title: {
    // Template : "Explorer | MORVIX" ou simplement "MORVIX" sur la home
    template: '%s | MORVIX',
    default:  'MORVIX — Marketplace Automobile Africaine',
  },
  description:
    "Achetez, louez et vendez des véhicules en toute confiance. " +
    "Des milliers d'annonces vérifiées partout en Afrique.",
  keywords: [
    'voiture', 'véhicule', 'vente auto', 'location voiture',
    'Afrique', "Côte d'Ivoire", 'Abidjan', 'MORVIX', 'marketplace auto'
  ],
  // URL de base pour les liens absolus (sitemap, canonical, OG)
  metadataBase: new URL('https://morvix.com'),
  // Données pour les partages sur réseaux sociaux
  openGraph: {
    title:       'MORVIX — Marketplace Automobile Africaine',
    description: 'La marketplace auto de référence en Afrique',
    type:        'website',
    locale:      'fr_CI',
    siteName:    'MORVIX',
  },
  // Icône de l'onglet navigateur
icons: {
  icon: '/LOGO_&_ICON/logo_morvix.png?v=4',
},

  // Empêche les robots d'indexer si on est en développement
  robots: {
    index:  true,
    follow: true,
  },
}

// ── COMPOSANT LAYOUT ─────────────────────────────────────────
// {children} = le contenu de chaque page (page.tsx, etc.)
// suppressHydrationWarning évite les avertissements React
// liés aux extensions de navigateur qui modifient le DOM
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="min-h-screen bg-white antialiased">
        {/*
          antialiased = rendu des polices plus doux sur Mac/Retina
          min-h-screen = la page occupe au moins toute la hauteur
        */}
        {children}
      </body>
    </html>
  )
}
