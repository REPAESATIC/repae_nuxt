// Données mock du programme de fidélité des entreprises — aucun backend à ce jour.
// Types : app/types/loyalty.ts. Libellés et couleurs : app/utils/loyalty-labels.ts.
//
// Le palier n'est jamais stocké : il se déduit du solde (`getLoyaltyTier`).

import type {
  LoyaltyAccount,
  LoyaltyEarningRule,
  LoyaltyTier,
  LoyaltyTierDefinition,
  LoyaltyTransaction,
} from '~/types/loyalty'
import { currentCompany } from '~/data/espace-entreprises/current-entreprise'

// ─── Paliers (table de valeurs UNIQUE) ─────────────────────────────────────────

/** Paliers ordonnés du plus bas au plus haut. */
export const loyaltyTiers: LoyaltyTierDefinition[] = [
  {
    tier: 'BRONZE',
    minPoints: 0,
    maxPoints: 99,
    perks: [
      'Accès à la plateforme de recrutement',
      'Publication d\'offres d\'emploi et de stages',
      'Consultation des profils IT',
    ],
  },
  {
    tier: 'SILVER',
    minPoints: 100,
    maxPoints: 249,
    perks: [
      'Tous les avantages Bronze',
      'Mise en avant des offres dans les résultats',
      'Badge « Recruteur Silver » sur le profil',
      'Support prioritaire',
    ],
  },
  {
    tier: 'GOLD',
    minPoints: 250,
    maxPoints: 499,
    perks: [
      'Tous les avantages Silver',
      'Accès prioritaire aux CV des talents',
      'Statistiques avancées sur les candidatures',
      'Invitation aux événements networking',
      'Newsletter exclusive recruteurs',
    ],
  },
  {
    tier: 'PLATINUM',
    minPoints: 500,
    maxPoints: null,
    perks: [
      'Tous les avantages Gold',
      'Événements dédiés exclusifs',
      'Accompagnement RH personnalisé',
      'Visibilité maximale de l\'entreprise',
      'Accès aux talents avant publication',
      'Partenariat stratégique REPAE',
    ],
  },
]

/** Ordre des paliers, du plus bas au plus haut. */
export const LOYALTY_TIERS: LoyaltyTier[] = loyaltyTiers.map(t => t.tier)

const tierIndex = (tier: LoyaltyTier): number => LOYALTY_TIERS.indexOf(tier)

export const getLoyaltyTierDefinition = (tier: LoyaltyTier): LoyaltyTierDefinition =>
  loyaltyTiers[tierIndex(tier)] ?? loyaltyTiers[0]!

/** Palier correspondant à un solde de points. */
export const getLoyaltyTier = (points: number): LoyaltyTier => {
  let current: LoyaltyTier = 'BRONZE'
  for (const t of loyaltyTiers) {
    if (points >= t.minPoints) current = t.tier
  }
  return current
}

/** `true` si `tier` est au moins égal à `minTier`. */
export const isTierAtLeast = (tier: LoyaltyTier, minTier: LoyaltyTier): boolean =>
  tierIndex(tier) >= tierIndex(minTier)

/** Palier suivant, ou `null` au palier le plus haut. */
export const getNextLoyaltyTier = (tier: LoyaltyTier): LoyaltyTierDefinition | null =>
  loyaltyTiers[tierIndex(tier) + 1] ?? null

/** Progression (0-100) vers le palier suivant ; 100 au palier le plus haut. */
export const getLoyaltyTierProgress = (points: number): number => {
  const current = getLoyaltyTierDefinition(getLoyaltyTier(points))
  const next = getNextLoyaltyTier(current.tier)
  if (!next) return 100
  const progress = ((points - current.minPoints) / (next.minPoints - current.minPoints)) * 100
  return Math.min(100, Math.max(0, Math.round(progress)))
}

/** Points manquants pour atteindre le palier suivant (0 au palier le plus haut). */
export const getPointsToNextTier = (points: number): number => {
  const next = getNextLoyaltyTier(getLoyaltyTier(points))
  return next ? Math.max(0, next.minPoints - points) : 0
}

// ─── Règles de gain ────────────────────────────────────────────────────────────

/** Libellés et icônes : `loyaltyTransactionSourceConfig`. */
export const loyaltyEarningRules: LoyaltyEarningRule[] = [
  { source: 'JOB_OFFER_PUBLISHED', points: 10 },
  { source: 'INTERNSHIP_OFFER_PUBLISHED', points: 10 },
  { source: 'HIRE_CONFIRMED', points: 50 },
  { source: 'PROFILE_VIEWED', points: 1 },
  { source: 'APPLICATION_ANSWERED', points: 5 },
  { source: 'EVENT_ATTENDED', points: 20 },
]

// ─── Compte et historique ──────────────────────────────────────────────────────

/** Compte de fidélité de l'entreprise connectée — solde unique : 450 gagnés − 165 dépensés. */
export const currentLoyaltyAccount: LoyaltyAccount = {
  id: 'f1000000-0000-4000-8000-000000000001',
  companyId: currentCompany.id,
  pointsBalance: 285,
  totalPointsEarned: 450,
  totalPointsSpent: 165,
  createdAt: '2020-01-15T09:00:00.000Z',
  updatedAt: '2024-01-20T10:00:00.000Z',
}

const loyaltyAccountsMock: LoyaltyAccount[] = [currentLoyaltyAccount]

/** Compte de fidélité d'une entreprise, ou `null` si elle n'en a pas encore. */
export const findLoyaltyAccountByCompanyId = (companyId: string): LoyaltyAccount | null =>
  loyaltyAccountsMock.find(a => a.companyId === companyId) ?? null

const accountId = currentLoyaltyAccount.id

export const loyaltyTransactionsMock: LoyaltyTransaction[] = [
  {
    id: 'f2000000-0000-4000-8000-000000000001',
    loyaltyAccountId: accountId,
    type: 'EARN',
    source: 'HIRE_CONFIRMED',
    points: 50,
    description: 'Recrutement confirmé - Jean Kouassi',
    createdAt: '2024-01-20T10:00:00.000Z',
  },
  {
    id: 'f2000000-0000-4000-8000-000000000002',
    loyaltyAccountId: accountId,
    type: 'EARN',
    source: 'JOB_OFFER_PUBLISHED',
    points: 10,
    description: 'Publication offre - Développeur Full Stack',
    createdAt: '2024-01-18T10:00:00.000Z',
  },
  {
    id: 'f2000000-0000-4000-8000-000000000003',
    loyaltyAccountId: accountId,
    type: 'REDEEM',
    source: 'REWARD_REDEEMED',
    points: 50,
    description: 'Mise en avant offre pendant 7 jours',
    referenceId: 'f3000000-0000-4000-8000-000000000001',
    createdAt: '2024-01-15T10:00:00.000Z',
  },
  {
    id: 'f2000000-0000-4000-8000-000000000004',
    loyaltyAccountId: accountId,
    type: 'EARN',
    source: 'APPLICATION_ANSWERED',
    points: 5,
    description: 'Réponse candidature - Marie Koné',
    createdAt: '2024-01-12T10:00:00.000Z',
  },
  {
    id: 'f2000000-0000-4000-8000-000000000005',
    loyaltyAccountId: accountId,
    type: 'EARN',
    source: 'EVENT_ATTENDED',
    points: 20,
    description: 'Participation - Forum Emploi IT 2024',
    createdAt: '2024-01-10T10:00:00.000Z',
  },
  {
    id: 'f2000000-0000-4000-8000-000000000006',
    loyaltyAccountId: accountId,
    type: 'EARN',
    source: 'PROFILE_VIEWED',
    points: 1,
    description: 'Consultation profil - Aminata Diallo',
    createdAt: '2024-01-08T11:00:00.000Z',
  },
  {
    id: 'f2000000-0000-4000-8000-000000000007',
    loyaltyAccountId: accountId,
    type: 'EARN',
    source: 'PROFILE_VIEWED',
    points: 1,
    description: 'Consultation profil - Paul Mensah',
    createdAt: '2024-01-08T10:00:00.000Z',
  },
  {
    id: 'f2000000-0000-4000-8000-000000000008',
    loyaltyAccountId: accountId,
    type: 'REDEEM',
    source: 'REWARD_REDEEMED',
    points: 100,
    description: 'Accès premium CV pendant 1 mois',
    createdAt: '2024-01-05T10:00:00.000Z',
  },
  {
    id: 'f2000000-0000-4000-8000-000000000009',
    loyaltyAccountId: accountId,
    type: 'EARN',
    source: 'INTERNSHIP_OFFER_PUBLISHED',
    points: 10,
    description: 'Publication stage - Stage Data Science',
    createdAt: '2024-01-03T10:00:00.000Z',
  },
  {
    id: 'f2000000-0000-4000-8000-000000000010',
    loyaltyAccountId: accountId,
    type: 'EARN',
    source: 'APPLICATION_ANSWERED',
    points: 5,
    description: 'Réponse candidature - Ibrahim Traoré',
    createdAt: '2024-01-02T10:00:00.000Z',
  },
  {
    id: 'f2000000-0000-4000-8000-000000000011',
    loyaltyAccountId: accountId,
    type: 'EARN',
    source: 'HIRE_CONFIRMED',
    points: 50,
    description: 'Recrutement confirmé - Fatou Sylla',
    createdAt: '2023-12-28T10:00:00.000Z',
  },
  {
    id: 'f2000000-0000-4000-8000-000000000012',
    loyaltyAccountId: accountId,
    type: 'REDEEM',
    source: 'REWARD_REDEEMED',
    points: 15,
    description: 'Badge entreprise premium',
    createdAt: '2023-12-20T10:00:00.000Z',
  },
]
