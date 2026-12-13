// Données mock du catalogue d'avantages du programme de fidélité — aucun backend à ce jour.
// Types : app/types/loyalty.ts. Libellés et couleurs : app/utils/loyalty-labels.ts.

import type { LoyaltyRedemption, LoyaltyReward, LoyaltyTier } from '~/types/loyalty'
import { loyaltyTierConfig } from '~/utils/loyalty-labels'
import { currentLoyaltyAccount, isTierAtLeast } from '~/data/espace-entreprises/fidelite'

const rewardId = (index: number): string => `f3000000-0000-4000-8000-${String(index).padStart(12, '0')}`
const REWARDS_CREATED_AT = '2023-09-01T08:00:00.000Z'

export const loyaltyRewardsMock: LoyaltyReward[] = [
  {
    id: rewardId(1),
    title: 'Mise en avant offre',
    summary: 'Votre offre apparaît en tête de liste',
    description: 'Boostez la visibilité de votre offre d\'emploi ou de stage en la plaçant en tête des résultats de recherche pendant 7 jours. Les candidats verront votre offre en premier.',
    pointsCost: 50,
    minTier: 'BRONZE',
    category: 'VISIBILITY',
    icon: 'fa-solid fa-star',
    isAvailable: true,
    stock: null,
    durationDays: 7,
    createdAt: REWARDS_CREATED_AT,
    updatedAt: REWARDS_CREATED_AT,
  },
  {
    id: rewardId(2),
    title: 'Badge entreprise premium',
    summary: 'Badge distinctif sur votre profil',
    description: 'Affichez un badge "Entreprise Premium" sur toutes vos offres et votre profil entreprise pour inspirer confiance aux candidats.',
    pointsCost: 100,
    minTier: 'SILVER',
    category: 'VISIBILITY',
    icon: 'fa-solid fa-crown',
    isAvailable: true,
    stock: null,
    durationDays: 30,
    createdAt: REWARDS_CREATED_AT,
    updatedAt: REWARDS_CREATED_AT,
  },
  {
    id: rewardId(3),
    title: 'Bannière personnalisée',
    summary: 'Bannière sur la page d\'accueil',
    description: 'Affichez une bannière publicitaire de votre entreprise sur la page d\'accueil du site REPAE pendant une semaine.',
    pointsCost: 300,
    minTier: 'GOLD',
    category: 'VISIBILITY',
    icon: 'fa-solid fa-image',
    isAvailable: true,
    stock: 2,
    durationDays: 7,
    createdAt: REWARDS_CREATED_AT,
    updatedAt: REWARDS_CREATED_AT,
  },
  {
    id: rewardId(4),
    title: 'Accès CV complet',
    summary: 'Téléchargez le CV PDF d\'un candidat',
    description: 'Accédez au CV complet d\'un candidat au format PDF, incluant toutes ses expériences, formations et coordonnées de contact.',
    pointsCost: 20,
    minTier: 'BRONZE',
    category: 'RECRUITMENT',
    icon: 'fa-solid fa-file-pdf',
    isAvailable: true,
    stock: null,
    durationDays: null,
    createdAt: REWARDS_CREATED_AT,
    updatedAt: REWARDS_CREATED_AT,
  },
  {
    id: rewardId(5),
    title: 'Pack 10 CV',
    summary: 'Téléchargez 10 CV au format PDF',
    description: 'Économisez avec ce pack de 10 téléchargements de CV. Idéal pour les campagnes de recrutement intensives.',
    pointsCost: 150,
    minTier: 'SILVER',
    category: 'RECRUITMENT',
    icon: 'fa-solid fa-layer-group',
    isAvailable: true,
    stock: null,
    durationDays: null,
    createdAt: REWARDS_CREATED_AT,
    updatedAt: REWARDS_CREATED_AT,
  },
  {
    id: rewardId(6),
    title: 'Alerte talents',
    summary: 'Notification pour nouveaux profils',
    description: 'Recevez une alerte email dès que de nouveaux profils correspondant à vos critères de recherche s\'inscrivent sur la plateforme.',
    pointsCost: 75,
    minTier: 'SILVER',
    category: 'RECRUITMENT',
    icon: 'fa-solid fa-bell',
    isAvailable: true,
    stock: null,
    durationDays: 30,
    createdAt: REWARDS_CREATED_AT,
    updatedAt: REWARDS_CREATED_AT,
  },
  {
    id: rewardId(7),
    title: 'Accès anticipé talents',
    summary: 'Voyez les profils avant les autres',
    description: 'Bénéficiez d\'un accès exclusif aux nouveaux profils IT 48h avant leur publication générale sur la plateforme.',
    pointsCost: 200,
    minTier: 'GOLD',
    category: 'RECRUITMENT',
    icon: 'fa-solid fa-rocket',
    isAvailable: true,
    stock: null,
    durationDays: 30,
    createdAt: REWARDS_CREATED_AT,
    updatedAt: REWARDS_CREATED_AT,
  },
  {
    id: rewardId(8),
    title: 'Place événement REPAE',
    summary: 'Inscription gratuite à un événement',
    description: 'Obtenez une place gratuite pour participer au prochain événement networking organisé par REPAE.',
    pointsCost: 30,
    minTier: 'BRONZE',
    category: 'EVENT',
    icon: 'fa-solid fa-calendar-check',
    isAvailable: true,
    stock: 5,
    durationDays: null,
    createdAt: REWARDS_CREATED_AT,
    updatedAt: REWARDS_CREATED_AT,
  },
  {
    id: rewardId(9),
    title: 'Stand salon emploi',
    summary: 'Stand au prochain salon emploi REPAE',
    description: 'Réservez un stand lors du prochain salon de l\'emploi IT organisé par REPAE. Rencontrez directement les talents.',
    pointsCost: 500,
    minTier: 'GOLD',
    category: 'EVENT',
    icon: 'fa-solid fa-store',
    isAvailable: true,
    stock: 3,
    durationDays: null,
    createdAt: REWARDS_CREATED_AT,
    updatedAt: REWARDS_CREATED_AT,
  },
  {
    id: rewardId(10),
    title: 'Événement recrutement dédié',
    summary: 'Organisez votre propre événement',
    description: 'REPAE organise pour vous un événement de recrutement dédié avec une sélection de candidats correspondant à vos besoins.',
    pointsCost: 1000,
    minTier: 'PLATINUM',
    category: 'EVENT',
    icon: 'fa-solid fa-users',
    isAvailable: true,
    stock: 1,
    durationDays: null,
    createdAt: REWARDS_CREATED_AT,
    updatedAt: REWARDS_CREATED_AT,
  },
  {
    id: rewardId(11),
    title: 'Conseil RH 30min',
    summary: 'Session conseil avec expert RH',
    description: 'Bénéficiez de 30 minutes de conseil personnalisé avec un expert RH partenaire de REPAE pour optimiser votre stratégie de recrutement.',
    pointsCost: 100,
    minTier: 'SILVER',
    category: 'SUPPORT',
    icon: 'fa-solid fa-headset',
    isAvailable: true,
    stock: null,
    durationDays: null,
    createdAt: REWARDS_CREATED_AT,
    updatedAt: REWARDS_CREATED_AT,
  },
  {
    id: rewardId(12),
    title: 'Rédaction offre pro',
    summary: 'Rédaction professionnelle de votre offre',
    description: 'Notre équipe rédige votre offre d\'emploi de manière professionnelle pour maximiser son attractivité auprès des candidats.',
    pointsCost: 80,
    minTier: 'SILVER',
    category: 'SUPPORT',
    icon: 'fa-solid fa-pen',
    isAvailable: true,
    stock: null,
    durationDays: null,
    createdAt: REWARDS_CREATED_AT,
    updatedAt: REWARDS_CREATED_AT,
  },
  {
    id: rewardId(13),
    title: 'Partenariat annuel',
    summary: 'Devenez partenaire officiel REPAE',
    description: 'Statut de partenaire officiel REPAE pendant 1 an avec logo sur le site, mentions dans les communications et accès à tous les événements.',
    pointsCost: 2000,
    minTier: 'PLATINUM',
    category: 'EXCLUSIVE',
    icon: 'fa-solid fa-handshake',
    isAvailable: true,
    stock: 2,
    durationDays: 365,
    createdAt: REWARDS_CREATED_AT,
    updatedAt: REWARDS_CREATED_AT,
  },
  {
    id: rewardId(14),
    title: 'Formation recrutement IT',
    summary: 'Formation exclusive recrutement tech',
    description: 'Participez à une formation exclusive sur les bonnes pratiques de recrutement dans le secteur IT, animée par des experts.',
    pointsCost: 300,
    minTier: 'GOLD',
    category: 'EXCLUSIVE',
    icon: 'fa-solid fa-graduation-cap',
    isAvailable: true,
    stock: 10,
    durationDays: null,
    createdAt: REWARDS_CREATED_AT,
    updatedAt: REWARDS_CREATED_AT,
  },
]

// Historique des avantages échangés par l'entreprise connectée
export const loyaltyRedemptionsMock: LoyaltyRedemption[] = [
  {
    id: 'f4000000-0000-4000-8000-000000000001',
    loyaltyAccountId: currentLoyaltyAccount.id,
    rewardId: rewardId(1),
    pointsSpent: 50,
    redeemedAt: '2024-01-15T10:00:00.000Z',
    expiresAt: '2024-01-22T10:00:00.000Z',
    status: 'EXPIRED',
    createdAt: '2024-01-15T10:00:00.000Z',
    updatedAt: '2024-01-22T10:00:00.000Z',
  },
  {
    id: 'f4000000-0000-4000-8000-000000000002',
    loyaltyAccountId: currentLoyaltyAccount.id,
    rewardId: rewardId(4),
    pointsSpent: 20,
    redeemedAt: '2024-01-18T10:00:00.000Z',
    expiresAt: null,
    status: 'USED',
    createdAt: '2024-01-18T10:00:00.000Z',
    updatedAt: '2024-01-18T10:00:00.000Z',
  },
  {
    id: 'f4000000-0000-4000-8000-000000000003',
    loyaltyAccountId: currentLoyaltyAccount.id,
    rewardId: rewardId(2),
    pointsSpent: 100,
    redeemedAt: '2024-01-10T10:00:00.000Z',
    expiresAt: '2024-02-09T10:00:00.000Z',
    status: 'ACTIVE',
    createdAt: '2024-01-10T10:00:00.000Z',
    updatedAt: '2024-01-10T10:00:00.000Z',
  },
]

// Fonctions utilitaires
export const getRewardById = (id: string): LoyaltyReward | undefined => {
  return loyaltyRewardsMock.find(r => r.id === id)
}

/** Date d'expiration d'un avantage échangé à `redeemedAt`, d'après `durationDays` (`null` si sans durée). */
export const computeRedemptionExpiry = (reward: LoyaltyReward, redeemedAt: Date): string | null => {
  if (!reward.durationDays) return null
  return new Date(redeemedAt.getTime() + reward.durationDays * 24 * 60 * 60 * 1000).toISOString()
}

export const canRedeemReward = (
  reward: LoyaltyReward,
  tier: LoyaltyTier,
  pointsBalance: number,
): { canRedeem: boolean; reason?: string } => {
  if (!isTierAtLeast(tier, reward.minTier)) {
    return {
      canRedeem: false,
      reason: `Nécessite le badge ${loyaltyTierConfig[reward.minTier].label}`,
    }
  }

  if (pointsBalance < reward.pointsCost) {
    return {
      canRedeem: false,
      reason: `Il vous manque ${reward.pointsCost - pointsBalance} points`,
    }
  }

  if (reward.stock != null && reward.stock <= 0) {
    return {
      canRedeem: false,
      reason: 'Stock épuisé',
    }
  }

  if (!reward.isAvailable) {
    return {
      canRedeem: false,
      reason: 'Non disponible actuellement',
    }
  }

  return { canRedeem: true }
}
