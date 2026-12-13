// Libellés d'affichage des enums « entreprise » (app/types/company.ts).
// Les données portent les valeurs d'enum ; le texte affiché passe TOUJOURS par ces tables.
// Fichier auto-importé par Nuxt, mais à importer explicitement (`~/utils/company-labels`).

import type { CompanySector, CompanySize } from '~/types/company'
import type { BadgeConfig } from '~/utils/labels'

/** Secteurs d'activité — liste unique pour l'admin, l'inscription et la vitrine alumni. */
export const companySectorConfig: Record<CompanySector, BadgeConfig> = {
  INFORMATION_TECHNOLOGY: {
    label: 'Technologies de l\'information',
    color: 'bg-repae-blue-100 text-repae-blue-700 dark:bg-repae-blue-500/20 dark:text-repae-blue-300',
    icon: 'fa-solid fa-server',
  },
  IT_SERVICES: {
    label: 'Services IT',
    color: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400',
    icon: 'fa-solid fa-laptop-code',
  },
  TELECOMMUNICATIONS: {
    label: 'Télécommunications',
    color: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-400',
    icon: 'fa-solid fa-mobile-screen',
  },
  FINANCE_BANKING: {
    label: 'Finance & Banque',
    color: 'bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-400',
    icon: 'fa-solid fa-money-bill-wave',
  },
  FINTECH: {
    label: 'Fintech',
    color: 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400',
    icon: 'fa-solid fa-coins',
  },
  EDTECH: {
    label: 'EdTech',
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
    icon: 'fa-solid fa-graduation-cap',
  },
  AGRITECH: {
    label: 'AgriTech',
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400',
    icon: 'fa-solid fa-leaf',
  },
  HEALTHTECH: {
    label: 'HealthTech',
    color: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400',
    icon: 'fa-solid fa-heart-pulse',
  },
  E_COMMERCE: {
    label: 'E-commerce',
    color: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400',
    icon: 'fa-solid fa-shopping-cart',
  },
  ENERGY: {
    label: 'Énergie',
    color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400',
    icon: 'fa-solid fa-bolt',
  },
  RETAIL_DISTRIBUTION: {
    label: 'Commerce & Distribution',
    color: 'bg-lime-100 text-lime-700 dark:bg-lime-500/20 dark:text-lime-400',
    icon: 'fa-solid fa-store',
  },
  CONSULTING_AUDIT: {
    label: 'Conseil & Audit',
    color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-400',
    icon: 'fa-solid fa-chart-line',
  },
  HEALTH: {
    label: 'Santé',
    color: 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400',
    icon: 'fa-solid fa-heart',
  },
  EDUCATION: {
    label: 'Éducation',
    color: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-400',
    icon: 'fa-solid fa-graduation-cap',
  },
  INDUSTRY: {
    label: 'Industrie',
    color: 'bg-slate-100 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300',
    icon: 'fa-solid fa-industry',
  },
  TRANSPORT_LOGISTICS: {
    label: 'Transport & Logistique',
    color: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400',
    icon: 'fa-solid fa-truck',
  },
  OTHER: {
    label: 'Autre',
    color: 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400',
    icon: 'fa-solid fa-building',
  },
}

/** Ordre d'affichage des secteurs dans les listes déroulantes. */
export const COMPANY_SECTORS = Object.keys(companySectorConfig) as CompanySector[]

export interface CompanySizeConfig {
  label: string
  /** Tranche d'effectif affichée à côté du libellé (formulaire d'inscription). */
  description: string
  /** Classes Tailwind du badge (fond + texte, clair et sombre). */
  color: string
}

export const companySizeConfig: Record<CompanySize, CompanySizeConfig> = {
  STARTUP: {
    label: 'Startup',
    description: '1 à 10 employés',
    color: 'bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-400',
  },
  SME: {
    label: 'PME',
    description: '11 à 250 employés',
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400',
  },
  LARGE_ENTERPRISE: {
    label: 'Grande entreprise',
    description: 'Plus de 250 employés',
    color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-400',
  },
}

export const COMPANY_SIZES = Object.keys(companySizeConfig) as CompanySize[]

/** Statut de vérification d'une entreprise (clé = `String(isVerified)`). */
export const companyVerificationConfig: Record<'true' | 'false', { label: string; color: string }> = {
  true: {
    label: 'Vérifiée',
    color: 'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400',
  },
  false: {
    label: 'Non vérifiée',
    color: 'bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-400',
  },
}
