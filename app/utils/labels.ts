// Libellés d'affichage français des enums partagés entre plusieurs espaces.
//
// Règle : les données (API ou mocks) portent les valeurs d'enum du backend (MAJUSCULES) ;
// le texte affiché passe TOUJOURS par une de ces tables, jamais par la valeur brute
// (pas de `value.toUpperCase()` ni de ternaire de libellés dans les templates).
// Fichier auto-importé par Nuxt (app/utils/).

import type { ContractType, SkillLevel } from '~/composables/useIdentityApi'
import type { AvailabilityStatus } from '~/types/alumni'
import type { JobContractType } from '~/types/job'

export interface BadgeConfig {
  label: string
  /** Classes Tailwind du badge (fond + texte, clair et sombre). */
  color: string
  icon: string
}

/** Types de contrat : les 7 valeurs backend + CONSULTANT (front-only, offres uniquement). */
export const contractTypeConfig: Record<JobContractType, BadgeConfig> = {
  CDI: {
    label: 'CDI',
    color: 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400',
    icon: 'fa-solid fa-infinity',
  },
  CDD: {
    label: 'CDD',
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
    icon: 'fa-solid fa-calendar-check',
  },
  INTERNSHIP: {
    label: 'Stage',
    color: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400',
    icon: 'fa-solid fa-graduation-cap',
  },
  FREELANCE: {
    label: 'Freelance',
    color: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400',
    icon: 'fa-solid fa-laptop-code',
  },
  PART_TIME: {
    label: 'Temps partiel',
    color: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-400',
    icon: 'fa-solid fa-clock',
  },
  ALTERNATION: {
    label: 'Alternance',
    color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-400',
    icon: 'fa-solid fa-rotate',
  },
  VOLUNTEER: {
    label: 'Bénévolat',
    color: 'bg-pink-100 text-pink-700 dark:bg-pink-500/20 dark:text-pink-400',
    icon: 'fa-solid fa-heart',
  },
  CONSULTANT: {
    label: 'Consultant',
    color: 'bg-teal-100 text-teal-700 dark:bg-teal-500/20 dark:text-teal-400',
    icon: 'fa-solid fa-user-tie',
  },
}

/** Les 7 types acceptés par le backend (expériences de profil), dans l'ordre d'affichage. */
export const BACKEND_CONTRACT_TYPES: ContractType[] = [
  'CDI', 'CDD', 'INTERNSHIP', 'FREELANCE', 'PART_TIME', 'ALTERNATION', 'VOLUNTEER',
]

/** Niveaux de compétence (enum backend `SkillLevel`). */
export const skillLevelConfig: Record<SkillLevel, { label: string; color: string; percent: number }> = {
  BEGINNER: { label: 'Débutant', color: 'bg-gray-400 dark:bg-gray-500', percent: 25 },
  INTERMEDIATE: { label: 'Intermédiaire', color: 'bg-blue-500 dark:bg-blue-400', percent: 50 },
  ADVANCED: { label: 'Avancé', color: 'bg-green-500 dark:bg-green-400', percent: 75 },
  EXPERT: { label: 'Expert', color: 'bg-repae-blue-500 dark:bg-repae-blue-400', percent: 100 },
}

export const SKILL_LEVELS: SkillLevel[] = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT']

/** Disponibilité professionnelle — HORS BACKEND (voir types/alumni.ts). */
export const availabilityConfig: Record<AvailabilityStatus, BadgeConfig & { dotColor: string }> = {
  AVAILABLE: {
    label: 'Disponible',
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400',
    icon: 'fa-solid fa-check-circle',
    dotColor: 'bg-emerald-500',
  },
  EMPLOYED: {
    label: 'En poste',
    color: 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400',
    icon: 'fa-solid fa-briefcase',
    dotColor: 'bg-gray-500',
  },
  JOB_SEEKING: {
    label: 'En recherche',
    color: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400',
    icon: 'fa-solid fa-search',
    dotColor: 'bg-amber-500',
  },
}
