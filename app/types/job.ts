// Offres d'emploi / stages et candidatures — AUCUN backend à ce jour.
//
// Un seul modèle pour l'emploi et le stage (un stage = `contractType: 'INTERNSHIP'`), partagé
// par l'espace IT et l'espace entreprises. Conventions backend : camelCase anglais, `id` UUID,
// dates ISO 8601, `createdAt`/`updatedAt`, enums en MAJUSCULES, pagination `Paginated<T>`.
// Champs facultatifs : `?: T | null` — tester par valeur, jamais `!== undefined`.

import type { AlumniItem, ContractType, Paginated } from '~/composables/useIdentityApi'
import type { AvailabilityStatus } from './alumni'
import type { CompanySummary } from './company'

/**
 * Type de contrat d'une offre : enum backend `ContractType` + `CONSULTANT`.
 * `CONSULTANT` est une valeur FRONT-ONLY, à faire ajouter à l'enum backend.
 * (Les expériences de profil, elles, n'acceptent que `ContractType`.)
 */
export type JobContractType = ContractType | 'CONSULTANT'

export type WorkMode = 'ON_SITE' | 'HYBRID' | 'REMOTE'

/** Niveau d'expérience attendu — sémantique distincte de `SkillLevel`, ne pas fusionner. */
export type ExperienceLevel = 'JUNIOR' | 'INTERMEDIATE' | 'SENIOR' | 'EXPERT'

export type EducationLevel = 'BAC' | 'BAC_PLUS_2' | 'BAC_PLUS_3' | 'BAC_PLUS_4' | 'BAC_PLUS_5' | 'DOCTORATE'

/** DRAFT / PUBLISHED / ARCHIVED reprennent `PublicationStatus` (content-services). */
export type JobOfferStatus = 'DRAFT' | 'PUBLISHED' | 'PAUSED' | 'EXPIRED' | 'CLOSED' | 'FILLED' | 'ARCHIVED'

export type ApplicationStatus =
  | 'SUBMITTED'
  | 'VIEWED'
  | 'IN_REVIEW'
  | 'INTERVIEW'
  | 'ACCEPTED'
  | 'REJECTED'
  | 'WITHDRAWN'

export type SalaryPeriod = 'MONTH' | 'YEAR' | 'DAY' | 'MISSION'

export type AuthorType = 'ALUMNI' | 'COMPANY' | 'ADMIN'

/** Référence à une compétence du catalogue (`Skill` identity-service). */
export interface SkillRef {
  id: string
  name: string
}

/** Auteur dénormalisé, calqué sur `NewsDto.author` (content-services). */
export interface JobOfferAuthor {
  id: string
  fullName: string
  avatarUrl?: string | null
  position?: string | null
}

export interface JobOffer {
  id: string
  title: string
  companyId: string
  company: CompanySummary
  authorType: AuthorType
  author?: JobOfferAuthor | null
  contractType: JobContractType
  experienceLevel?: ExperienceLevel | null
  workMode: WorkMode
  city: string
  /** Nom du pays, comme `AlumniDto.country`. */
  country: string
  countryId?: string | null
  salaryMin?: number | null
  salaryMax?: number | null
  /** Code ISO 4217 — 'XOF' pour le franc CFA. */
  currency?: string | null
  salaryPeriod?: SalaryPeriod | null
  /** Accroche courte (comme `News.summary`). */
  summary?: string | null
  /** Description complète. */
  description: string
  candidateProfile?: string | null
  responsibilities: string[]
  requiredSkills: SkillRef[]
  preferredSkills?: SkillRef[] | null
  benefits?: string[] | null
  requiredEducationLevel?: EducationLevel | null
  // ── Spécifique au stage (contractType === 'INTERNSHIP') ──
  durationMonths?: number | null
  isHiringPossible?: boolean | null
  tutorName?: string | null
  tutorPosition?: string | null
  startDate?: string | null
  // ── Cycle de vie ──
  status: JobOfferStatus
  applicationDeadline?: string | null
  publishedAt?: string | null
  viewCount: number
  applicationCount: number
  unreadApplicationCount: number
  createdAt: string
  updatedAt: string
}

export type JobOfferSummary = Pick<JobOffer, 'id' | 'title' | 'contractType' | 'company'>

/** Instantané du candidat, calqué sur `AlumniItem` (identity-service). */
export type ApplicationCandidate = Pick<
  AlumniItem,
  'id' | 'firstName' | 'lastName' | 'photoUrl' | 'city' | 'promotion' | 'skills'
> & {
  /** Dérivé de la WorkExperience sans `endDate` — absent d'AlumniDto. */
  currentPosition?: string | null
  /** HORS BACKEND (voir types/alumni.ts). */
  availability?: AvailabilityStatus | null
}

export interface ApplicationStatusChange {
  status: ApplicationStatus
  changedAt: string
}

export interface Application {
  id: string
  jobOfferId: string
  jobOffer?: JobOfferSummary | null
  alumniId: string
  candidate: ApplicationCandidate
  status: ApplicationStatus
  cvUrl?: string | null
  /** Lettre / message de motivation en texte. */
  coverLetter?: string | null
  /** Lettre de motivation jointe en fichier. */
  coverLetterUrl?: string | null
  recruiterNote?: string | null
  interviewAt?: string | null
  statusHistory?: ApplicationStatusChange[] | null
  createdAt: string
  updatedAt: string
}

export interface JobOfferStats {
  total: number
  byStatus: Record<JobOfferStatus, number>
  viewCount: number
  applicationCount: number
  unreadApplicationCount: number
}

export interface ApplicationStats {
  total: number
  byStatus: Record<ApplicationStatus, number>
}

export type PaginatedJobOffers = Paginated<JobOffer>
export type PaginatedApplications = Paginated<Application>

/** Point mensuel du graphique de recrutement (tableau de bord entreprise). */
export interface MonthlyRecruitmentStats {
  /** Mois au format ISO `YYYY-MM`. */
  month: string
  applicationCount: number
  publishedOfferCount: number
  profileViewCount: number
}
