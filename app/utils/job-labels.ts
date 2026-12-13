// Libellés d'affichage et formatage des offres d'emploi / stages et candidatures.
//
// Règle : les données portent des valeurs d'enum (MAJUSCULES, voir types/job.ts) ; le texte
// affiché passe TOUJOURS par une de ces tables. Le type de contrat est dans utils/labels.ts
// (`contractTypeConfig`, partagé avec les expériences de profil).
// Fichier auto-importé par Nuxt, mais à importer explicitement (`~/utils/job-labels`).

import type {
  ApplicationStatus,
  EducationLevel,
  ExperienceLevel,
  JobOffer,
  JobOfferStatus,
  WorkMode,
} from '~/types/job'
import type { BadgeConfig } from '~/utils/labels'

// ─── Offre ─────────────────────────────────────────────────────────────────────

export const workModeConfig: Record<WorkMode, { label: string; icon: string }> = {
  ON_SITE: { label: 'Présentiel', icon: 'fa-solid fa-building' },
  HYBRID: { label: 'Hybride', icon: 'fa-solid fa-arrows-left-right' },
  REMOTE: { label: 'Full Remote', icon: 'fa-solid fa-house-laptop' },
}

export const experienceLevelConfig: Record<ExperienceLevel, { label: string; years: string }> = {
  JUNIOR: { label: 'Junior', years: '0-2 ans' },
  INTERMEDIATE: { label: 'Intermédiaire', years: '2-5 ans' },
  SENIOR: { label: 'Senior', years: '5-8 ans' },
  EXPERT: { label: 'Expert', years: '8+ ans' },
}

export const educationLevelConfig: Record<EducationLevel, { label: string; shortLabel: string }> = {
  BAC: { label: 'Baccalauréat', shortLabel: 'Bac' },
  BAC_PLUS_2: { label: 'Bac+2 (BTS/DUT)', shortLabel: 'Bac+2' },
  BAC_PLUS_3: { label: 'Licence (Bac+3)', shortLabel: 'Licence' },
  BAC_PLUS_4: { label: 'Master 1 (Bac+4)', shortLabel: 'M1' },
  BAC_PLUS_5: { label: 'Master 2 / Ingénieur (Bac+5)', shortLabel: 'M2' },
  DOCTORATE: { label: 'Doctorat (Bac+8)', shortLabel: 'Doctorat' },
}

export const jobOfferStatusConfig: Record<JobOfferStatus, BadgeConfig> = {
  DRAFT: {
    label: 'Brouillon',
    color: 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400',
    icon: 'fa-solid fa-file-alt',
  },
  PUBLISHED: {
    label: 'Publiée',
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400',
    icon: 'fa-solid fa-check-circle',
  },
  PAUSED: {
    label: 'En pause',
    color: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400',
    icon: 'fa-solid fa-pause',
  },
  EXPIRED: {
    label: 'Expirée',
    color: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400',
    icon: 'fa-solid fa-clock',
  },
  CLOSED: {
    label: 'Clôturée',
    color: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400',
    icon: 'fa-solid fa-times-circle',
  },
  FILLED: {
    label: 'Pourvue',
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
    icon: 'fa-solid fa-user-check',
  },
  ARCHIVED: {
    label: 'Archivée',
    color: 'bg-gray-100 text-gray-500 dark:bg-gray-500/20 dark:text-gray-500',
    icon: 'fa-solid fa-box-archive',
  },
}

/** Durées de stage proposées (mois). */
export const internshipDurationOptions: { value: number; label: string }[] = [
  { value: 2, label: '2 mois' },
  { value: 3, label: '3 mois' },
  { value: 4, label: '4 mois' },
  { value: 6, label: '6 mois' },
  { value: 12, label: '12 mois' },
]

/** Un stage est une offre de type INTERNSHIP — pas de champ « type d'offre » séparé. */
export const isInternshipOffer = (offer: Pick<JobOffer, 'contractType'>): boolean =>
  offer.contractType === 'INTERNSHIP'

/** Type d'offre affiché (emploi / stage), dérivé du type de contrat. */
export const jobOfferKindConfig = {
  JOB: {
    label: 'Emploi',
    longLabel: 'Offre d\'emploi',
    icon: 'fa-solid fa-briefcase',
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400',
    textColor: 'text-emerald-600 dark:text-emerald-400',
    iconColor: 'text-emerald-500',
    listPath: '/espace-entreprises/offres',
    viewLabel: 'Voir l\'offre',
  },
  INTERNSHIP: {
    label: 'Stage',
    longLabel: 'Stage',
    icon: 'fa-solid fa-graduation-cap',
    color: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400',
    textColor: 'text-purple-600 dark:text-purple-400',
    iconColor: 'text-purple-500',
    listPath: '/espace-entreprises/stages',
    viewLabel: 'Voir le stage',
  },
} as const

export const getJobOfferKind = (offer: Pick<JobOffer, 'contractType'>): keyof typeof jobOfferKindConfig =>
  isInternshipOffer(offer) ? 'INTERNSHIP' : 'JOB'

// ─── Candidature ───────────────────────────────────────────────────────────────

/** Statuts vus par le candidat (espace IT). */
export const candidateApplicationStatusConfig: Record<ApplicationStatus, BadgeConfig & { description: string }> = {
  SUBMITTED: {
    label: 'En attente',
    color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400',
    icon: 'fa-solid fa-clock',
    description: 'Votre candidature est en cours d\'examen',
  },
  VIEWED: {
    label: 'Vue',
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
    icon: 'fa-solid fa-eye',
    description: 'Le recruteur a consulté votre candidature',
  },
  IN_REVIEW: {
    label: 'En cours',
    color: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400',
    icon: 'fa-solid fa-clock',
    description: 'Votre candidature est à l\'étude',
  },
  INTERVIEW: {
    label: 'Entretien',
    color: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400',
    icon: 'fa-solid fa-calendar-check',
    description: 'Un entretien a été planifié',
  },
  ACCEPTED: {
    label: 'Acceptée',
    color: 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400',
    icon: 'fa-solid fa-check-circle',
    description: 'Félicitations ! Votre candidature a été retenue',
  },
  REJECTED: {
    label: 'Refusée',
    color: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400',
    icon: 'fa-solid fa-times-circle',
    description: 'Votre candidature n\'a pas été retenue',
  },
  WITHDRAWN: {
    label: 'Retirée',
    color: 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400',
    icon: 'fa-solid fa-ban',
    description: 'Vous avez retiré votre candidature',
  },
}

/** Statuts vus par le recruteur (espace entreprises). */
export const recruiterApplicationStatusConfig: Record<ApplicationStatus, BadgeConfig & { pluralLabel: string }> = {
  SUBMITTED: {
    label: 'Nouvelle',
    pluralLabel: 'Nouvelles',
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
    icon: 'fa-solid fa-envelope',
  },
  VIEWED: {
    label: 'Vue',
    pluralLabel: 'Vues',
    color: 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400',
    icon: 'fa-solid fa-eye',
  },
  IN_REVIEW: {
    label: 'En cours',
    pluralLabel: 'En cours',
    color: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-400',
    icon: 'fa-solid fa-clock',
  },
  INTERVIEW: {
    label: 'Entretien',
    pluralLabel: 'Entretiens',
    color: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400',
    icon: 'fa-solid fa-calendar-check',
  },
  ACCEPTED: {
    label: 'Acceptée',
    pluralLabel: 'Acceptées',
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400',
    icon: 'fa-solid fa-check-circle',
  },
  REJECTED: {
    label: 'Refusée',
    pluralLabel: 'Refusées',
    color: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400',
    icon: 'fa-solid fa-times-circle',
  },
  WITHDRAWN: {
    label: 'Retirée',
    pluralLabel: 'Retirées',
    color: 'bg-gray-100 text-gray-500 dark:bg-gray-500/20 dark:text-gray-500',
    icon: 'fa-solid fa-ban',
  },
}

/** Statuts gérés par le recruteur, dans l'ordre du pipeline (onglets, tri). */
export const RECRUITER_APPLICATION_STATUSES: ApplicationStatus[] = [
  'SUBMITTED', 'VIEWED', 'IN_REVIEW', 'ACCEPTED', 'REJECTED',
]

/** Statut final : plus d'action de pipeline possible. */
export const isFinalApplicationStatus = (status: ApplicationStatus): boolean =>
  status === 'ACCEPTED' || status === 'REJECTED' || status === 'WITHDRAWN'

// ─── Formatage ─────────────────────────────────────────────────────────────────

/** Libellé affiché d'une devise ISO 4217. */
const currencyLabels: Record<string, string> = {
  XOF: 'FCFA',
  XAF: 'FCFA',
  EUR: '€',
  USD: '$',
}

export const formatCurrency = (currency?: string | null): string =>
  currency ? (currencyLabels[currency] ?? currency) : 'FCFA'

const salaryPeriodSuffix: Record<string, string> = {
  MONTH: '',
  YEAR: '/an',
  DAY: '/jour',
  MISSION: '/mission',
}

/**
 * Rémunération affichée (« 800 000 - 1 200 000 FCFA ») ; `null` si non communiquée.
 */
export const formatSalary = (
  offer: Pick<JobOffer, 'salaryMin' | 'salaryMax' | 'currency' | 'salaryPeriod'>,
): string | null => {
  const { salaryMin, salaryMax } = offer
  if (!salaryMin && !salaryMax) return null

  const n = (v: number) => new Intl.NumberFormat('fr-FR').format(v)
  const unit = `${formatCurrency(offer.currency)}${offer.salaryPeriod ? salaryPeriodSuffix[offer.salaryPeriod] ?? '' : ''}`

  if (salaryMin && salaryMax && salaryMin !== salaryMax) return `${n(salaryMin)} - ${n(salaryMax)} ${unit}`
  if (salaryMin && salaryMax) return `${n(salaryMin)} ${unit}`
  if (salaryMin) return `À partir de ${n(salaryMin)} ${unit}`
  return `Jusqu'à ${n(salaryMax!)} ${unit}`
}

/** Temps écoulé depuis une date ISO (« Il y a 3 jours »). */
export const timeAgo = (isoDate: string): string => {
  const diffDays = Math.floor((Date.now() - new Date(isoDate).getTime()) / (1000 * 60 * 60 * 24))

  if (diffDays <= 0) return 'Aujourd\'hui'
  if (diffDays === 1) return 'Hier'
  if (diffDays < 7) return `Il y a ${diffDays} jours`
  if (diffDays < 30) return `Il y a ${Math.floor(diffDays / 7)} semaine(s)`
  return `Il y a ${Math.floor(diffDays / 30)} mois`
}

/** Nom complet d'un candidat. */
export const candidateFullName = (candidate: { firstName: string; lastName: string }): string =>
  `${candidate.firstName} ${candidate.lastName}`
