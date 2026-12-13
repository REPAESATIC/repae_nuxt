// Statistiques mensuelles de recrutement de l'entreprise connectée — AUCUN backend à ce jour.
// Agrégat sur 6 mois : non dérivable des quelques candidatures mock, d'où ce jeu dédié.

import type { MonthlyRecruitmentStats } from '~/types/job'

export const monthlyRecruitmentStats: MonthlyRecruitmentStats[] = [
  { month: '2023-08', applicationCount: 23, publishedOfferCount: 2, profileViewCount: 45 },
  { month: '2023-09', applicationCount: 31, publishedOfferCount: 3, profileViewCount: 67 },
  { month: '2023-10', applicationCount: 28, publishedOfferCount: 2, profileViewCount: 52 },
  { month: '2023-11', applicationCount: 42, publishedOfferCount: 4, profileViewCount: 89 },
  { month: '2023-12', applicationCount: 35, publishedOfferCount: 3, profileViewCount: 78 },
  { month: '2024-01', applicationCount: 47, publishedOfferCount: 5, profileViewCount: 128 },
]
