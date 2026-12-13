// Données mock de l'entreprise partenaire connectée (espace entreprises).
// Aucun backend entreprise à ce jour : forme alignée sur `PartnerCompany` (app/types/company.ts).
// Points et palier de fidélité : `LoyaltyAccount` (app/data/espace-entreprises/fidelite.ts).

import type { PartnerCompany } from '~/types/company'

export const currentCompany: PartnerCompany = {
  id: 'c1000000-0000-4000-8000-000000000001',
  userId: 'b1000000-0000-4000-8000-000000000101',
  name: 'TechCorp CI',
  logoUrl: 'https://picsum.photos/seed/techcorp/150/150',
  summary: null,
  description: 'TechCorp CI est une entreprise leader dans le développement de solutions numériques en Côte d\'Ivoire. Nous accompagnons les entreprises dans leur transformation digitale.',
  sector: 'INFORMATION_TECHNOLOGY',
  size: 'SME',
  websiteUrl: 'https://techcorp.ci',
  linkedinUrl: null,
  contactEmail: 'contact@techcorp.ci',
  phoneNumber: '+225 27 20 00 00 00',
  address: '123 Boulevard de la République',
  city: 'Abidjan',
  country: 'Côte d\'Ivoire',
  countryId: null,
  isVerified: true,
  createdAt: '2020-01-15T09:00:00.000Z',
  updatedAt: '2024-01-20T09:00:00.000Z',
}

// Navigation items pour l'Espace Entreprises
export interface NavItem {
  id: string
  label: string
  href: string
  icon: string
  description?: string
}

export const espaceEntreprisesNavItems: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Tableau de bord',
    href: '/espace-entreprises/dashboard',
    icon: 'fa-solid fa-gauge-high',
    description: 'Vue d\'ensemble'
  },
  {
    id: 'offres',
    label: 'Mes offres d\'emploi',
    href: '/espace-entreprises/offres',
    icon: 'fa-solid fa-briefcase',
    description: 'Gérer vos offres'
  },
  {
    id: 'publier-offre',
    label: 'Publier une offre',
    href: '/espace-entreprises/offres/publier',
    icon: 'fa-solid fa-plus-circle',
    description: 'Nouvelle offre d\'emploi'
  },
  {
    id: 'stages',
    label: 'Gestion des stages',
    href: '/espace-entreprises/stages',
    icon: 'fa-solid fa-graduation-cap',
    description: 'Offres de stages'
  },
  {
    id: 'consulter-it',
    label: 'Consulter les IT',
    href: '/espace-entreprises/consulter-it',
    icon: 'fa-solid fa-users',
    description: 'Annuaire des experts'
  },
  {
    id: 'fidelite',
    label: 'Programme fidélité',
    href: '/espace-entreprises/fidelite',
    icon: 'fa-solid fa-star',
    description: 'Vos points et avantages'
  }
]

// Statistiques mock pour le tableau de bord
export interface CompanyDashboardStats {
  activeOffersCount: number
  applicationsReceivedCount: number
  profileViewsCount: number
  /** Taux de réponse aux candidatures, en pourcentage. */
  responseRate: number
}

export const companyDashboardStats: CompanyDashboardStats = {
  activeOffersCount: 5,
  applicationsReceivedCount: 47,
  profileViewsCount: 128,
  responseRate: 85,
}
