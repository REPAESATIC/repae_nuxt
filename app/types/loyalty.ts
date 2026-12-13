// Programme de fidélité des entreprises partenaires — AUCUN backend à ce jour.
//
// Modèle calqué sur les conventions de identity-service / content-services :
// camelCase anglais, `id` UUID, dates ISO 8601, `createdAt`/`updatedAt`, enums en MAJUSCULES.
// Champs facultatifs : `?: T | null` — tester par valeur (`if (x)` / `x != null`), jamais `!== undefined`.
//
// Le palier n'est PAS stocké : il se déduit du solde de points (`getLoyaltyTier`,
// app/data/espace-entreprises/fidelite.ts). Libellés et couleurs : app/utils/loyalty-labels.ts.

/** Paliers du programme, du plus bas au plus haut. */
export type LoyaltyTier = 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM'

/** Seuils d'un palier (valeurs métier, hors affichage). */
export interface LoyaltyTierDefinition {
  tier: LoyaltyTier
  minPoints: number
  /** `null` = pas de plafond (palier le plus haut). */
  maxPoints: number | null
  /** Avantages inclus dans le palier (texte affiché). */
  perks: string[]
}

/** Compte de fidélité d'une entreprise partenaire. */
export interface LoyaltyAccount {
  id: string
  companyId: string
  pointsBalance: number
  totalPointsEarned: number
  totalPointsSpent: number
  createdAt: string
  updatedAt: string
}

export type LoyaltyTransactionType = 'EARN' | 'REDEEM'

/** Origine d'un mouvement de points. */
export type LoyaltyTransactionSource =
  | 'JOB_OFFER_PUBLISHED'
  | 'INTERNSHIP_OFFER_PUBLISHED'
  | 'HIRE_CONFIRMED'
  | 'PROFILE_VIEWED'
  | 'APPLICATION_ANSWERED'
  | 'EVENT_ATTENDED'
  | 'REWARD_REDEEMED'

/** Mouvement de points (gain ou dépense). `points` est toujours positif. */
export interface LoyaltyTransaction {
  id: string
  loyaltyAccountId: string
  type: LoyaltyTransactionType
  source: LoyaltyTransactionSource
  points: number
  description: string
  /** Offre, candidature, événement ou avantage à l'origine du mouvement. */
  referenceId?: string | null
  createdAt: string
}

/** Règle de gain de points. */
export interface LoyaltyEarningRule {
  source: LoyaltyTransactionSource
  points: number
}

export type LoyaltyRewardCategory = 'VISIBILITY' | 'RECRUITMENT' | 'EVENT' | 'SUPPORT' | 'EXCLUSIVE'

/** Avantage du catalogue, échangeable contre des points. */
export interface LoyaltyReward {
  id: string
  title: string
  /** Accroche courte (carte du catalogue), comme `News.summary`. */
  summary: string
  /** Présentation longue (modale d'échange). */
  description: string
  pointsCost: number
  minTier: LoyaltyTier
  category: LoyaltyRewardCategory
  icon: string
  isAvailable: boolean
  /** `null` = stock illimité. */
  stock?: number | null
  /** Durée de validité après échange ; `null` = usage unique, sans expiration. */
  durationDays?: number | null
  createdAt: string
  updatedAt: string
}

export type RedemptionStatus = 'ACTIVE' | 'EXPIRED' | 'USED'

/** Échange d'un avantage par une entreprise. */
export interface LoyaltyRedemption {
  id: string
  loyaltyAccountId: string
  rewardId: string
  pointsSpent: number
  redeemedAt: string
  /** Calculée à partir de `LoyaltyReward.durationDays` ; `null` si sans durée. */
  expiresAt?: string | null
  status: RedemptionStatus
  createdAt: string
  updatedAt: string
}
