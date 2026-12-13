// Libellés et styles d'affichage du programme de fidélité (app/types/loyalty.ts).
// Table d'affichage UNIQUE des paliers : les seuils (valeurs métier) sont dans
// app/data/espace-entreprises/fidelite.ts (`loyaltyTiers`).
// Fichier auto-importé par Nuxt, mais à importer explicitement (`~/utils/loyalty-labels`).

import type {
  LoyaltyRewardCategory,
  LoyaltyTier,
  LoyaltyTransactionSource,
  LoyaltyTransactionType,
  RedemptionStatus,
} from '~/types/loyalty'

export interface LoyaltyTierDisplay {
  label: string
  icon: string
  /** Fond de la pastille / tuile du palier (clair et sombre). */
  bgColor: string
  /** Texte du palier (clair et sombre). */
  textColor: string
  /** Couleur appuyée de l'icône seule. */
  iconColor: string
}

export const loyaltyTierConfig: Record<LoyaltyTier, LoyaltyTierDisplay> = {
  BRONZE: {
    label: 'Bronze',
    icon: 'fa-solid fa-medal',
    bgColor: 'bg-amber-100 dark:bg-amber-500/20',
    textColor: 'text-amber-700 dark:text-amber-400',
    iconColor: 'text-amber-600 dark:text-amber-400',
  },
  SILVER: {
    label: 'Silver',
    icon: 'fa-solid fa-medal',
    bgColor: 'bg-gray-200 dark:bg-gray-500/20',
    textColor: 'text-gray-700 dark:text-gray-300',
    iconColor: 'text-gray-400 dark:text-gray-300',
  },
  GOLD: {
    label: 'Gold',
    icon: 'fa-solid fa-crown',
    bgColor: 'bg-yellow-100 dark:bg-yellow-500/20',
    textColor: 'text-yellow-700 dark:text-yellow-400',
    iconColor: 'text-yellow-500 dark:text-yellow-400',
  },
  PLATINUM: {
    label: 'Platinum',
    icon: 'fa-solid fa-gem',
    bgColor: 'bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-500/20 dark:to-blue-500/20',
    textColor: 'text-purple-700 dark:text-purple-400',
    iconColor: 'text-purple-500 dark:text-purple-400',
  },
}

export const loyaltyTransactionTypeConfig: Record<LoyaltyTransactionType, { label: string; sign: string; color: string }> = {
  EARN: { label: 'Gains', sign: '+', color: 'text-emerald-600 dark:text-emerald-400' },
  REDEEM: { label: 'Dépenses', sign: '-', color: 'text-purple-600 dark:text-purple-400' },
}

export interface LoyaltySourceDisplay {
  label: string
  icon: string
  /** Classes de la pastille d'icône (fond + texte, clair et sombre). */
  color: string
}

export const loyaltyTransactionSourceConfig: Record<LoyaltyTransactionSource, LoyaltySourceDisplay> = {
  JOB_OFFER_PUBLISHED: {
    label: 'Publication d\'une offre d\'emploi',
    icon: 'fa-solid fa-briefcase',
    color: 'bg-blue-100 dark:bg-blue-500/20 text-blue-500',
  },
  INTERNSHIP_OFFER_PUBLISHED: {
    label: 'Publication d\'un stage',
    icon: 'fa-solid fa-graduation-cap',
    color: 'bg-blue-100 dark:bg-blue-500/20 text-blue-500',
  },
  HIRE_CONFIRMED: {
    label: 'Recrutement confirmé',
    icon: 'fa-solid fa-user-check',
    color: 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-500',
  },
  PROFILE_VIEWED: {
    label: 'Profil IT consulté',
    icon: 'fa-solid fa-eye',
    color: 'bg-gray-100 dark:bg-gray-500/20 text-gray-500',
  },
  APPLICATION_ANSWERED: {
    label: 'Réponse à une candidature',
    icon: 'fa-solid fa-reply',
    color: 'bg-purple-100 dark:bg-purple-500/20 text-purple-500',
  },
  EVENT_ATTENDED: {
    label: 'Participation à un événement',
    icon: 'fa-solid fa-calendar-check',
    color: 'bg-amber-100 dark:bg-amber-500/20 text-amber-500',
  },
  REWARD_REDEEMED: {
    label: 'Avantage utilisé',
    icon: 'fa-solid fa-gift',
    color: 'bg-pink-100 dark:bg-pink-500/20 text-pink-500',
  },
}

export const loyaltyRewardCategoryConfig: Record<LoyaltyRewardCategory, { label: string; color: string; bgColor: string }> = {
  VISIBILITY: {
    label: 'Visibilité',
    color: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-100 dark:bg-amber-500/20',
  },
  RECRUITMENT: {
    label: 'Recrutement',
    color: 'text-emerald-600 dark:text-emerald-400',
    bgColor: 'bg-emerald-100 dark:bg-emerald-500/20',
  },
  EVENT: {
    label: 'Événements',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-100 dark:bg-blue-500/20',
  },
  SUPPORT: {
    label: 'Support',
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-100 dark:bg-purple-500/20',
  },
  EXCLUSIVE: {
    label: 'Exclusif',
    color: 'text-pink-600 dark:text-pink-400',
    bgColor: 'bg-pink-100 dark:bg-pink-500/20',
  },
}

export const redemptionStatusConfig: Record<RedemptionStatus, { label: string; color: string }> = {
  ACTIVE: {
    label: 'Actif',
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400',
  },
  EXPIRED: {
    label: 'Expiré',
    color: 'bg-gray-100 text-gray-600 dark:bg-gray-500/20 dark:text-gray-400',
  },
  USED: {
    label: 'Utilisé',
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
  },
}

/** Durée de validité lisible : 7 → « 7 jours », 30 → « 1 mois », 365 → « 1 an ». */
export const formatRewardDuration = (days: number): string => {
  if (days % 365 === 0) {
    const years = days / 365
    return `${years} an${years > 1 ? 's' : ''}`
  }
  if (days % 30 === 0) return `${days / 30} mois`
  return `${days} jour${days > 1 ? 's' : ''}`
}
