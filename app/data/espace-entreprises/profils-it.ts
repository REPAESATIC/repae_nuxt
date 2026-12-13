// Données mock des profils IT consultés depuis l'Espace Entreprises.
//
// Forme de référence : `AlumniItem` (miroir de `AlumniDto`, GET /alumnis et GET /alumnis/:id),
// complété du parcours (expériences, formations, projets) au format des routes de identity-service.
// Le titre, l'entreprise actuelle, les années et le niveau d'expérience ne sont PAS stockés :
// ils sont dérivés des expériences (voir les fonctions `getItProfile*`).
//
// Les champs de `ItProfileExtension` sont « HORS BACKEND » : ils n'existent pas dans
// identity-service et doivent être signalés à l'équipe backend.

import type { AlumniItem, AlumniSkillItem, SkillLevel } from '~/composables/useIdentityApi'
import type { AvailabilityStatus } from '~/types/alumni'
import type { ExperienceLevel } from '~/types/job'
import { getCurrentJob, getYearsOfExperience } from '~/utils/profile'
import {
  findItProfileSkill,
  getItProfileCareer,
  itProfileId,
  itProfileSkillCatalog,
  type ItProfileCareer,
} from './profils-it-details'

// ─── Types ─────────────────────────────────────────────────────────────────────

/** Informations HORS BACKEND affichées aux entreprises. */
export interface ItProfileExtension {
  /** HORS BACKEND : disponibilité professionnelle (voir `types/alumni.ts`). */
  availability: AvailabilityStatus
  /** HORS BACKEND : secteur d'activité. */
  sector?: string | null
  /** HORS BACKEND : nombre de consultations du profil. */
  viewCount: number
  /** HORS BACKEND côté AlumniDto : correspond à `UserPreference.displayEmail`, non exposé. */
  isEmailVisible: boolean
  /** HORS BACKEND côté AlumniDto : correspond à `UserPreference.displayPhone`, non exposé. */
  isPhoneVisible: boolean
}

/** Profil IT complet : alumni + parcours + extensions hors backend. */
export type ItProfile = AlumniItem & ItProfileCareer & ItProfileExtension

// ─── Construction des mocks ────────────────────────────────────────────────────

/** Niveaux des compétences listées, dans l'ordre (à défaut : 2 expert, 2 avancé, puis intermédiaire). */
const toSkills = (names: string[], levels?: SkillLevel[]): AlumniSkillItem[] =>
  names.map((name, i) => ({
    ...findItProfileSkill(name),
    level: levels?.[i] ?? (i < 2 ? 'EXPERT' : i < 4 ? 'ADVANCED' : 'INTERMEDIATE'),
  }))

type ProfileInput = Omit<AlumniItem, 'id' | 'userId' | 'createdAt' | 'skills'> &
  ItProfileExtension & { skills: AlumniSkillItem[] }

const buildProfile = (index: number, data: ProfileInput): ItProfile => {
  const id = itProfileId(index)
  return {
    ...data,
    id,
    userId: `b1000000-0000-4000-8000-${String(index).padStart(12, '0')}`,
    createdAt: `${data.promotion ?? 2020}-09-01T08:00:00.000Z`,
    ...getItProfileCareer(id),
  }
}

/** Valeurs communes à tous les profils de démonstration. */
const BASE = { isVerified: true, isAdherent: true }

// ─── Données ───────────────────────────────────────────────────────────────────

export const itProfiles: ItProfile[] = [
  buildProfile(1, {
    ...BASE,
    firstName: 'Marie',
    lastName: 'Kone',
    email: 'marie.kone@email.com',
    phoneNumber: '+225 07 12 34 56 78',
    photoUrl: 'https://i.pravatar.cc/150?u=marie.kone',
    bio: 'Data Scientist passionnée avec 5 ans d\'expérience en Machine Learning et analyse de données. Spécialisée dans les modèles prédictifs pour le secteur financier.',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    promotion: 2019,
    degree: 'Master 2 Data Science',
    isOpenToMentoring: true,
    skills: toSkills(['Python', 'Machine Learning', 'TensorFlow', 'SQL', 'AWS'], ['EXPERT', 'EXPERT', 'ADVANCED', 'ADVANCED', 'INTERMEDIATE']),
    linkedinUrl: 'https://linkedin.com/in/marie-kone',
    githubUrl: 'https://github.com/mariekone',
    portfolioUrl: 'https://mariekone.dev',
    updatedAt: '2024-01-15T09:00:00.000Z',
    availability: 'JOB_SEEKING',
    sector: 'Finance',
    viewCount: 127,
    isEmailVisible: true,
    isPhoneVisible: false,
  }),
  buildProfile(2, {
    ...BASE,
    firstName: 'Jean',
    lastName: 'Kouassi',
    email: 'jean.kouassi@email.com',
    phoneNumber: '+225 05 98 76 54 32',
    photoUrl: 'https://i.pravatar.cc/150?u=jean.kouassi',
    bio: 'Développeur Full Stack spécialisé en Vue.js et Node.js. Expérience en développement d\'applications web performantes et évolutives.',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    promotion: 2020,
    degree: 'Master 2 Génie logiciel',
    isOpenToMentoring: false,
    skills: toSkills(['Vue.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'], ['EXPERT', 'ADVANCED', 'ADVANCED', 'INTERMEDIATE', 'INTERMEDIATE']),
    linkedinUrl: 'https://linkedin.com/in/jean-kouassi',
    githubUrl: 'https://github.com/jeankouassi',
    portfolioUrl: 'https://jeankouassi.dev',
    updatedAt: '2024-01-18T09:00:00.000Z',
    availability: 'AVAILABLE',
    sector: 'Tech',
    viewCount: 89,
    isEmailVisible: true,
    isPhoneVisible: true,
  }),
  buildProfile(3, {
    ...BASE,
    firstName: 'Aminata',
    lastName: 'Diallo',
    email: 'aminata.diallo@email.com',
    phoneNumber: '+221 77 000 00 03',
    photoUrl: 'https://i.pravatar.cc/150?u=aminata.diallo',
    bio: 'Ingénieure DevOps certifiée AWS avec une expertise en infrastructure cloud et automatisation. Passionnée par les pratiques CI/CD et la conteneurisation.',
    city: 'Dakar',
    country: 'Sénégal',
    promotion: 2018,
    degree: 'Diplôme d\'ingénieur',
    isOpenToMentoring: true,
    skills: toSkills(['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Python', 'Terraform']),
    linkedinUrl: 'https://linkedin.com/in/aminata-diallo',
    updatedAt: '2024-01-10T09:00:00.000Z',
    availability: 'EMPLOYED',
    sector: 'Services cloud',
    viewCount: 156,
    isEmailVisible: true,
    isPhoneVisible: false,
  }),
  buildProfile(4, {
    ...BASE,
    firstName: 'Paul',
    lastName: 'Mensah',
    email: 'paul.mensah@email.com',
    phoneNumber: '+225 07 11 22 33 44',
    photoUrl: 'https://i.pravatar.cc/150?u=paul.mensah',
    bio: 'Lead Developer avec 7 ans d\'expérience en développement front-end. Expert React et TypeScript, j\'accompagne les équipes vers l\'excellence technique.',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    promotion: 2017,
    degree: 'Diplôme d\'ingénieur',
    isOpenToMentoring: true,
    skills: toSkills(['React', 'TypeScript', 'Node.js', 'GraphQL', 'Next.js'], ['EXPERT', 'EXPERT', 'ADVANCED', 'ADVANCED', 'ADVANCED']),
    linkedinUrl: 'https://linkedin.com/in/paul-mensah',
    githubUrl: 'https://github.com/paulmensah',
    xUrl: 'https://x.com/paulmensah_dev',
    portfolioUrl: 'https://paulmensah.io',
    updatedAt: '2024-01-12T09:00:00.000Z',
    availability: 'JOB_SEEKING',
    sector: 'E-commerce',
    viewCount: 203,
    isEmailVisible: true,
    isPhoneVisible: true,
  }),
  buildProfile(5, {
    ...BASE,
    firstName: 'Fatou',
    lastName: 'Sylla',
    email: 'fatou.sylla@email.com',
    phoneNumber: '+221 77 000 00 05',
    photoUrl: 'https://i.pravatar.cc/150?u=fatou.sylla',
    bio: 'Designer UX/UI créative avec une approche centrée utilisateur. Expérience en design d\'applications mobiles et web pour des startups tech africaines.',
    city: 'Dakar',
    country: 'Sénégal',
    promotion: 2021,
    degree: 'Diplôme d\'ingénieur',
    isOpenToMentoring: false,
    skills: toSkills(['Figma', 'UI/UX', 'Adobe XD', 'Prototypage', 'Recherche utilisateur']),
    linkedinUrl: 'https://linkedin.com/in/fatou-sylla',
    updatedAt: '2024-01-20T09:00:00.000Z',
    availability: 'AVAILABLE',
    sector: 'Design',
    viewCount: 78,
    isEmailVisible: true,
    isPhoneVisible: true,
  }),
  buildProfile(6, {
    ...BASE,
    firstName: 'Yao',
    lastName: 'Kouame',
    email: 'yao.kouame@email.com',
    phoneNumber: '+225 07 00 00 00 06',
    photoUrl: 'https://i.pravatar.cc/150?u=yao.kouame',
    bio: 'Développeur Backend spécialisé en Java et Spring Boot. Expertise en architectures microservices et systèmes distribués.',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    promotion: 2019,
    degree: 'Diplôme d\'ingénieur',
    isOpenToMentoring: false,
    skills: toSkills(['Java', 'Spring Boot', 'PostgreSQL', 'Kafka', 'Docker']),
    linkedinUrl: 'https://linkedin.com/in/yao-kouame',
    updatedAt: '2024-01-08T09:00:00.000Z',
    availability: 'EMPLOYED',
    sector: 'Banque',
    viewCount: 112,
    isEmailVisible: false,
    isPhoneVisible: false,
  }),
  buildProfile(7, {
    ...BASE,
    firstName: 'Aissatou',
    lastName: 'Ba',
    email: 'aissatou.ba@email.com',
    phoneNumber: '+237 6 00 00 00 07',
    photoUrl: 'https://i.pravatar.cc/150?u=aissatou.ba',
    bio: 'Développeuse mobile passionnée, spécialisée en React Native et Flutter. Création d\'applications performantes pour iOS et Android.',
    city: 'Douala',
    country: 'Cameroun',
    promotion: 2020,
    degree: 'Diplôme d\'ingénieur',
    isOpenToMentoring: false,
    skills: toSkills(['React Native', 'Flutter', 'TypeScript', 'Firebase', 'Git']),
    linkedinUrl: 'https://linkedin.com/in/aissatou-ba',
    updatedAt: '2024-01-16T09:00:00.000Z',
    availability: 'JOB_SEEKING',
    sector: 'Mobile',
    viewCount: 95,
    isEmailVisible: true,
    isPhoneVisible: false,
  }),
  buildProfile(8, {
    ...BASE,
    firstName: 'Ibrahim',
    lastName: 'Traore',
    email: 'ibrahim.traore@email.com',
    phoneNumber: '+225 07 00 00 00 08',
    photoUrl: 'https://i.pravatar.cc/150?u=ibrahim.traore',
    bio: 'Ingénieur en cybersécurité certifié CISSP. Expertise en audit de sécurité, tests d\'intrusion et conformité.',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    promotion: 2016,
    degree: 'Diplôme d\'ingénieur',
    isOpenToMentoring: true,
    skills: toSkills(['Cybersécurité', 'Tests d\'intrusion', 'AWS', 'Python', 'SIEM']),
    linkedinUrl: 'https://linkedin.com/in/ibrahim-traore',
    updatedAt: '2024-01-05T09:00:00.000Z',
    availability: 'EMPLOYED',
    sector: 'Sécurité',
    viewCount: 167,
    isEmailVisible: true,
    isPhoneVisible: false,
  }),
  buildProfile(9, {
    ...BASE,
    firstName: 'Salimata',
    lastName: 'Coulibaly',
    email: 'salimata.coulibaly@email.com',
    phoneNumber: '+225 07 00 00 00 09',
    photoUrl: 'https://i.pravatar.cc/150?u=salimata.coulibaly',
    bio: 'Product Manager avec un parcours technique. Expérience en lancement de produits B2B SaaS et en méthodologies agiles.',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    promotion: 2018,
    degree: 'Diplôme d\'ingénieur',
    isOpenToMentoring: true,
    skills: toSkills(['Product Management', 'Agile', 'Scrum', 'Recherche utilisateur', 'SQL']),
    linkedinUrl: 'https://linkedin.com/in/salimata-coulibaly',
    updatedAt: '2024-01-19T09:00:00.000Z',
    availability: 'AVAILABLE',
    sector: 'SaaS',
    viewCount: 134,
    isEmailVisible: true,
    isPhoneVisible: true,
  }),
  buildProfile(10, {
    ...BASE,
    firstName: 'Ousmane',
    lastName: 'Sow',
    email: 'ousmane.sow@email.com',
    phoneNumber: '+221 77 000 00 10',
    photoUrl: 'https://i.pravatar.cc/150?u=ousmane.sow',
    bio: 'ML Engineer spécialisé en NLP et vision par ordinateur. Expérience en déploiement de modèles en production à grande échelle.',
    city: 'Dakar',
    country: 'Sénégal',
    promotion: 2019,
    degree: 'Diplôme d\'ingénieur',
    isOpenToMentoring: false,
    skills: toSkills(['Python', 'TensorFlow', 'PyTorch', 'Deep Learning', 'AWS']),
    linkedinUrl: 'https://linkedin.com/in/ousmane-sow',
    updatedAt: '2024-01-14T09:00:00.000Z',
    availability: 'JOB_SEEKING',
    sector: 'Intelligence artificielle',
    viewCount: 189,
    isEmailVisible: true,
    isPhoneVisible: false,
  }),
  buildProfile(11, {
    ...BASE,
    firstName: 'Kadiatou',
    lastName: 'Keita',
    email: 'kadiatou.keita@email.com',
    phoneNumber: '+228 90 00 00 11',
    photoUrl: 'https://i.pravatar.cc/150?u=kadiatou.keita',
    bio: 'Ingénieure QA avec une expertise en automatisation des tests. Maîtrise de Selenium, Cypress et des tests de performance.',
    city: 'Lomé',
    country: 'Togo',
    promotion: 2021,
    degree: 'Diplôme d\'ingénieur',
    isOpenToMentoring: false,
    skills: toSkills(['Selenium', 'Cypress', 'JavaScript', 'CI/CD', 'Agile']),
    linkedinUrl: 'https://linkedin.com/in/kadiatou-keita',
    updatedAt: '2024-01-17T09:00:00.000Z',
    availability: 'AVAILABLE',
    sector: 'Qualité logicielle',
    viewCount: 62,
    isEmailVisible: true,
    isPhoneVisible: true,
  }),
  buildProfile(12, {
    ...BASE,
    firstName: 'Mamadou',
    lastName: 'Diop',
    email: 'mamadou.diop@email.com',
    phoneNumber: '+225 07 00 00 00 12',
    photoUrl: 'https://i.pravatar.cc/150?u=mamadou.diop',
    bio: 'Architecte cloud certifié multi-cloud (AWS, Azure, GCP). Conception de solutions cloud-native pour des entreprises en croissance.',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    promotion: 2015,
    degree: 'Diplôme d\'ingénieur',
    isOpenToMentoring: true,
    skills: toSkills(['AWS', 'Azure', 'GCP', 'Kubernetes', 'Terraform', 'Architecture']),
    linkedinUrl: 'https://linkedin.com/in/mamadou-diop',
    updatedAt: '2024-01-11T09:00:00.000Z',
    availability: 'EMPLOYED',
    sector: 'Cloud',
    viewCount: 245,
    isEmailVisible: true,
    isPhoneVisible: false,
  }),
  buildProfile(13, {
    ...BASE,
    firstName: 'Adama',
    lastName: 'Toure',
    email: 'adama.toure@email.com',
    phoneNumber: '+226 70 00 00 13',
    photoUrl: 'https://i.pravatar.cc/150?u=adama.toure',
    bio: 'Développeur Frontend passionné par les interfaces utilisateur modernes. Expertise Vue.js et animations CSS.',
    city: 'Ouagadougou',
    country: 'Burkina Faso',
    promotion: 2022,
    degree: 'Diplôme d\'ingénieur',
    isOpenToMentoring: false,
    skills: toSkills(['Vue.js', 'JavaScript', 'CSS', 'Tailwind CSS', 'Git']),
    linkedinUrl: 'https://linkedin.com/in/adama-toure',
    updatedAt: '2024-01-21T09:00:00.000Z',
    availability: 'JOB_SEEKING',
    sector: 'Web',
    viewCount: 45,
    isEmailVisible: true,
    isPhoneVisible: true,
  }),
  buildProfile(14, {
    ...BASE,
    firstName: 'Nadia',
    lastName: 'Ouedraogo',
    email: 'nadia.ouedraogo@email.com',
    phoneNumber: '+225 07 00 00 00 14',
    photoUrl: 'https://i.pravatar.cc/150?u=nadia.ouedraogo',
    bio: 'Data Engineer spécialisée en pipelines de données et ETL. Expérience avec Spark, Airflow et les architectures data lake.',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    promotion: 2018,
    degree: 'Diplôme d\'ingénieur',
    isOpenToMentoring: true,
    skills: toSkills(['Python', 'Spark', 'Airflow', 'SQL', 'AWS', 'Kafka']),
    linkedinUrl: 'https://linkedin.com/in/nadia-ouedraogo',
    updatedAt: '2024-01-09T09:00:00.000Z',
    availability: 'EMPLOYED',
    sector: 'Data',
    viewCount: 98,
    isEmailVisible: true,
    isPhoneVisible: false,
  }),
  buildProfile(15, {
    ...BASE,
    firstName: 'Sekou',
    lastName: 'Camara',
    email: 'sekou.camara@email.com',
    phoneNumber: '+224 620 00 00 15',
    photoUrl: 'https://i.pravatar.cc/150?u=sekou.camara',
    bio: 'Développeur PHP/Laravel avec une expérience en e-commerce. Création de solutions web robustes et performantes.',
    city: 'Conakry',
    country: 'Guinée',
    promotion: 2020,
    degree: 'Diplôme d\'ingénieur',
    isOpenToMentoring: false,
    skills: toSkills(['PHP', 'Laravel', 'MySQL', 'Vue.js', 'Docker']),
    linkedinUrl: 'https://linkedin.com/in/sekou-camara',
    updatedAt: '2024-01-13T09:00:00.000Z',
    availability: 'AVAILABLE',
    sector: 'E-commerce',
    viewCount: 56,
    isEmailVisible: true,
    isPhoneVisible: true,
  }),
  buildProfile(16, {
    ...BASE,
    firstName: 'Mariam',
    lastName: 'Sangare',
    email: 'mariam.sangare@email.com',
    phoneNumber: '+223 70 00 00 16',
    photoUrl: 'https://i.pravatar.cc/150?u=mariam.sangare',
    bio: 'Scrum Master certifiée avec une expérience en transformation agile. Accompagnement des équipes vers l\'excellence opérationnelle.',
    city: 'Bamako',
    country: 'Mali',
    promotion: 2017,
    degree: 'Diplôme d\'ingénieur',
    isOpenToMentoring: true,
    skills: toSkills(['Scrum', 'Agile', 'Jira', 'Confluence', 'Coaching']),
    linkedinUrl: 'https://linkedin.com/in/mariam-sangare',
    updatedAt: '2024-01-06T09:00:00.000Z',
    availability: 'JOB_SEEKING',
    sector: 'Management',
    viewCount: 87,
    isEmailVisible: true,
    isPhoneVisible: false,
  }),
]

// ─── Valeurs dérivées (non stockées) ───────────────────────────────────────────

/** Titre affiché : poste actuel, sinon dernier poste occupé, sinon diplôme. */
export const getItProfileTitle = (profile: ItProfile): string => {
  const current = getCurrentJob(profile.experiences)
  if (current) return current.position
  const latest = [...profile.experiences].sort((a, b) => b.startDate.localeCompare(a.startDate))[0]
  return latest?.position ?? profile.degree ?? ''
}

/** Entreprise de l'expérience en cours, s'il y en a une. */
export const getItProfileCurrentCompany = (profile: ItProfile): string | undefined =>
  getCurrentJob(profile.experiences)?.companyName

/** Années d'expérience cumulées. */
export const getItProfileYears = (profile: ItProfile): number => getYearsOfExperience(profile.experiences)

/** Niveau d'expérience dérivé des années (seuils alignés sur `experienceLevelConfig` des offres). */
export const getItProfileLevel = (profile: ItProfile): ExperienceLevel => {
  const years = getItProfileYears(profile)
  if (years < 2) return 'JUNIOR'
  if (years < 5) return 'INTERMEDIATE'
  if (years < 8) return 'SENIOR'
  return 'EXPERT'
}

// ─── Accès et filtres ──────────────────────────────────────────────────────────

/** Équivalent de GET /alumnis/:id. */
export const getItProfileById = (id: string): ItProfile | undefined => itProfiles.find(p => p.id === id)

/**
 * Filtres de la liste.
 * - Première partie : paramètres de GET /alumnis. Le backend attend `promotionId` et `countryId` ;
 *   le mock filtre sur l'année et le nom (seules valeurs exposées par `AlumniDto`).
 * - Seconde partie : filtrage côté client, sans équivalent backend.
 */
export interface ItProfileFilters {
  // ── GET /alumnis ──
  /** Backend : recherche dans firstName, lastName, bio et city. */
  search?: string
  promotion?: number | null
  country?: string | null
  isOpenToMentoring?: boolean | null
  // ── Côté client (hors backend) ──
  /** Le mock cherche aussi dans le titre dérivé et les compétences. */
  skills?: string[]
  availability?: AvailabilityStatus | null
  experienceLevel?: ExperienceLevel | null
}

export const filterItProfiles = (filters: ItProfileFilters): ItProfile[] => {
  let result = [...itProfiles]

  if (filters.search) {
    const query = filters.search.toLowerCase()
    result = result.filter(p =>
      [p.firstName, p.lastName, p.bio, p.city, getItProfileTitle(p), ...(p.skills ?? []).map(s => s.name)]
        .some(value => value?.toLowerCase().includes(query))
    )
  }
  if (filters.promotion) {
    result = result.filter(p => p.promotion === filters.promotion)
  }
  if (filters.country) {
    result = result.filter(p => p.country === filters.country)
  }
  if (filters.isOpenToMentoring != null) {
    result = result.filter(p => p.isOpenToMentoring === filters.isOpenToMentoring)
  }
  if (filters.skills && filters.skills.length > 0) {
    const wanted = filters.skills
    result = result.filter(p => (p.skills ?? []).some(s => wanted.includes(s.name)))
  }
  if (filters.availability) {
    result = result.filter(p => p.availability === filters.availability)
  }
  if (filters.experienceLevel) {
    result = result.filter(p => getItProfileLevel(p) === filters.experienceLevel)
  }

  return result
}

// ─── Listes pour les filtres et statistiques ───────────────────────────────────

/** Compétences proposées dans le filtre (équivalent du catalogue GET /skills). */
export const itProfileSkillNames: string[] = itProfileSkillCatalog.map(s => s.name).sort((a, b) => a.localeCompare(b, 'fr'))

/** Pays présents (équivalent de GET /countries). */
export const itProfileCountries: string[] = [...new Set(itProfiles.map(p => p.country).filter((c): c is string => Boolean(c)))]
  .sort((a, b) => a.localeCompare(b, 'fr'))

/** Promotions présentes (équivalent de GET /promotions). */
export const itProfilePromotions: number[] = [...new Set(itProfiles.map(p => p.promotion).filter((y): y is number => y != null))]
  .sort((a, b) => b - a)

export const itProfileStats = {
  total: itProfiles.length,
  available: itProfiles.filter(p => p.availability === 'AVAILABLE').length,
  jobSeeking: itProfiles.filter(p => p.availability === 'JOB_SEEKING').length,
  employed: itProfiles.filter(p => p.availability === 'EMPLOYED').length,
}
