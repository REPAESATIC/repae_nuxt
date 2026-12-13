// Entreprises — AUCUN backend à ce jour (ni entité, ni rôle `COMPANY` dans `UserRole`).
//
// Modèle calqué sur les conventions de identity-service / content-services :
// camelCase anglais, `id` UUID, dates ISO 8601, `createdAt`/`updatedAt`, booléens `isXxx`,
// URLs `xxxUrl`, pays par son nom (comme `AlumniDto.country`) + `countryId` optionnel.
// Champs facultatifs : `?: T | null` — tester par valeur (`if (x)` / `x != null`), jamais `!== undefined`.
//
// Deux natures d'entreprise (MCD `Entreprise` / `EntrepriseAlumni`, banck/bd/mdc.md) :
//  - PartnerCompany : entreprise recruteuse disposant d'un compte (espace entreprises) ;
//  - AlumniCompany  : vitrine d'une entreprise fondée par un alumni (espace IT), sans compte.

export type CompanySize = 'STARTUP' | 'SME' | 'LARGE_ENTERPRISE'

/** Secteurs d'activité — liste unique pour l'admin, l'inscription et la vitrine alumni. */
export type CompanySector =
  | 'INFORMATION_TECHNOLOGY'
  | 'IT_SERVICES'
  | 'TELECOMMUNICATIONS'
  | 'FINANCE_BANKING'
  | 'FINTECH'
  | 'EDTECH'
  | 'AGRITECH'
  | 'HEALTHTECH'
  | 'E_COMMERCE'
  | 'ENERGY'
  | 'RETAIL_DISTRIBUTION'
  | 'CONSULTING_AUDIT'
  | 'HEALTH'
  | 'EDUCATION'
  | 'INDUSTRY'
  | 'TRANSPORT_LOGISTICS'
  | 'OTHER'

/** Résumé dénormalisé d'une entreprise, embarqué dans une offre ou une candidature. */
export interface CompanySummary {
  id: string
  name: string
  logoUrl?: string | null
  city?: string | null
  country?: string | null
}

/** Champs communs aux deux natures d'entreprise. */
export interface CompanyBase {
  id: string
  name: string
  logoUrl?: string | null
  /** Accroche courte (comme `News.summary`). */
  summary?: string | null
  /** Présentation longue. */
  description: string
  sector: CompanySector
  websiteUrl?: string | null
  linkedinUrl?: string | null
  /** E-mail de contact public — distinct de l'e-mail du compte (`User.email`). */
  contactEmail?: string | null
  phoneNumber?: string | null
  address?: string | null
  city: string
  /** Nom du pays, comme `AlumniDto.country`. */
  country: string
  countryId?: string | null
  createdAt: string
  updatedAt: string
}

/** Entreprise recruteuse disposant d'un compte utilisateur. */
export interface PartnerCompany extends CompanyBase {
  userId: string
  size: CompanySize
  isVerified: boolean
}

/** Fondateur ou cofondateur d'une entreprise alumni. */
export interface CompanyFounder {
  /** Lien vers l'annuaire si le fondateur est un alumni inscrit. */
  alumniId?: string | null
  firstName: string
  lastName: string
  photoUrl?: string | null
  /** Année de promotion, comme `AlumniDto.promotion`. */
  promotion?: number | null
  /** Rôle dans l'entreprise (CEO, CTO…). */
  title: string
  isPrimary: boolean
}

/** Vitrine d'une entreprise fondée par un alumni. */
export interface AlumniCompany extends CompanyBase {
  foundedYear: number
  employeeCountRange?: string | null
  revenueRange?: string | null
  services: string[]
  technologies: string[]
  founders: CompanyFounder[]
  notableClients: string[]
  awards: string[]
}
