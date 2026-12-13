// Utilitaires d'affichage et de formulaire pour les profils alumni (types de identity-service).
//
// Les dates du backend sont des ISO 8601 complètes (`2021-03-01T00:00:00.000Z`). Tous les calculs
// se font en UTC : avec `getMonth()` local, une date à minuit UTC s'afficherait au mois précédent
// dans les fuseaux négatifs (alumni au Canada, aux États-Unis…).
// Fichier auto-importé par Nuxt, mais à importer explicitement (`~/utils/profile`) pour le typecheck.

import type { WorkExperienceItem } from '~/composables/useIdentityApi'

const SHORT_MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc']
const LONG_MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']

const parseIso = (iso?: string | null): Date | null => {
  if (!iso) return null
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? null : date
}

// ─── Formulaires `<input type="month">` ─────────────────────────────────────────

/** ISO → valeur d'un `<input type="month">` (`YYYY-MM`). Chaîne vide si absente ou invalide. */
export const isoToMonthInput = (iso?: string | null): string => {
  const date = parseIso(iso)
  if (!date) return ''
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`
}

/** Valeur d'un `<input type="month">` (`YYYY-MM`) → ISO complète au 1er du mois, minuit UTC. */
export const monthInputToIso = (yearMonth?: string | null): string | undefined => {
  if (!yearMonth) return undefined
  return `${yearMonth}-01T00:00:00.000Z`
}

// ─── Affichage des dates ────────────────────────────────────────────────────────

/** « Mar 2021 » (court, par défaut) ou « Mars 2021 » (long). */
export const formatMonthYear = (iso?: string | null, style: 'short' | 'long' = 'short'): string => {
  const date = parseIso(iso)
  if (!date) return ''
  const months = style === 'long' ? LONG_MONTHS : SHORT_MONTHS
  return `${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

/** « Mar 2021 - Présent » si pas de date de fin, sinon « Mar 2021 - Fév 2023 ». */
export const formatPeriod = (startIso: string, endIso?: string | null): string => {
  const start = formatMonthYear(startIso)
  return endIso ? `${start} - ${formatMonthYear(endIso)}` : `${start} - Présent`
}

/** Nombre de mois entiers entre deux dates (fin absente = aujourd'hui). */
const monthsBetween = (startIso: string, endIso?: string | null): number => {
  const start = parseIso(startIso)
  if (!start) return 0
  const end = parseIso(endIso) ?? new Date()
  const months = (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + (end.getUTCMonth() - start.getUTCMonth())
  return Math.max(0, months)
}

/** Durée lisible : « 2 ans 3 mois », « 1 an », « 5 mois ». */
export const formatDuration = (startIso: string, endIso?: string | null): string => {
  const months = monthsBetween(startIso, endIso)
  const years = Math.floor(months / 12)
  const remainingMonths = months % 12
  const yearsLabel = `${years} an${years > 1 ? 's' : ''}`
  if (years > 0 && remainingMonths > 0) return `${yearsLabel} ${remainingMonths} mois`
  if (years > 0) return yearsLabel
  return `${remainingMonths} mois`
}

// ─── Valeurs dérivées des expériences ──────────────────────────────────────────

/** Expérience en cours (sans date de fin) la plus récente. Le backend trie déjà par `startDate desc`. */
export const getCurrentJob = <T extends Pick<WorkExperienceItem, 'startDate' | 'endDate'>>(experiences: T[]): T | undefined => {
  return [...experiences]
    .filter(e => !e.endDate)
    .sort((a, b) => b.startDate.localeCompare(a.startDate))[0]
}

/** Années d'expérience cumulées (arrondi inférieur), chevauchements non dédoublonnés. */
export const getYearsOfExperience = (experiences: Pick<WorkExperienceItem, 'startDate' | 'endDate'>[]): number => {
  const months = experiences.reduce((sum, e) => sum + monthsBetween(e.startDate, e.endDate), 0)
  return Math.floor(months / 12)
}
