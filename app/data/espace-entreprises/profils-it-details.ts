// Données mock du parcours des profils IT (vue Espace Entreprises).
//
// Forme des réponses de identity-service :
//   - expériences → `WorkExperienceItem` (GET /work-experiences/alumni/:alumniId)
//   - formations  → `EducationItem`      (GET /educations/alumni/:alumniId)
//   - projets     → `ProjectItem`        (GET /projects/alumni/:alumniId)
// UUID déterministes `<préfixe>-0000-4000-8000-<index>` (alumni a1000000, expériences e2000000,
// formations e3000000, projets e4000000, certifications e5000000, langues e6000000).
// Compétences : catalogue mock unique `data/skills.ts` (préfixe 5c000000). Dates ISO 8601 en UTC.
//
// Tout ce qui est marqué « HORS BACKEND » n'existe pas dans identity-service et doit être
// signalé à l'équipe backend avant de brancher cette vue sur l'API.

import type { EducationItem, ProjectItem, ProjectSkillItem, WorkExperienceItem } from '~/composables/useIdentityApi'
import { findMockSkill } from '~/data/skills'

const mockId = (prefix: string, index: number): string =>
  `${prefix}-0000-4000-8000-${String(index).padStart(12, '0')}`

/** UUID mock d'un alumni (index = ancien identifiant numérique du mock). */
export const itProfileId = (index: number): string => mockId('a1000000', index)

/** `YYYY-MM` → ISO complète au 1er du mois, minuit UTC. */
const iso = (yearMonth: string): string => `${yearMonth}-01T00:00:00.000Z`

// ─── Catalogue des compétences (forme `Skill` de GET /skills) ──────────────────

const IT_PROFILE_SKILL_NAMES: string[] = [
  'Python', 'Machine Learning', 'TensorFlow', 'SQL', 'AWS', 'Vue.js', 'Node.js', 'TypeScript',
  'PostgreSQL', 'Docker', 'Kubernetes', 'CI/CD', 'Terraform', 'React', 'GraphQL', 'Agile',
  'Next.js', 'Figma', 'UI/UX', 'Adobe XD', 'Prototypage', 'Recherche utilisateur', 'Java',
  'Spring Boot', 'Kafka', 'React Native', 'Flutter', 'Firebase', 'Git', 'Cybersécurité',
  'Tests d\'intrusion', 'SIEM', 'Product Management', 'Scrum', 'PyTorch', 'Deep Learning',
  'Selenium', 'Cypress', 'JavaScript', 'Azure', 'GCP', 'Architecture', 'CSS', 'Tailwind CSS',
  'Spark', 'Airflow', 'PHP', 'Laravel', 'MySQL', 'Jira', 'Confluence', 'Coaching', 'FastAPI',
  'Pinia', 'Supabase', 'Nuxt', 'Stripe', 'Storybook', 'Testing Library',
]

/** Compétences citées par les profils IT, prises dans le catalogue mock unique (`data/skills.ts`). */
export const itProfileSkillCatalog: ProjectSkillItem[] = IT_PROFILE_SKILL_NAMES.map(findMockSkill)

/** Compétence du catalogue mock unique, par son nom. */
export const findItProfileSkill = (name: string): ProjectSkillItem => findMockSkill(name)

// ─── Types (backend + extensions HORS BACKEND) ─────────────────────────────────

/** Expérience : `WorkExperienceItem` + réalisations clés. */
export interface ItWorkExperience extends WorkExperienceItem {
  /** HORS BACKEND : `WorkExperience` n'a qu'un champ `description`. */
  achievements?: string[] | null
}

/** Certification — HORS BACKEND (aucune entité équivalente dans identity-service). */
export interface ItCertification {
  id: string
  name: string
  issuer: string
  issuedAt: string
  expiresAt?: string | null
  verificationUrl?: string | null
}

/** Niveau de langue — HORS BACKEND. */
export type LanguageLevel = 'NATIVE' | 'BILINGUAL' | 'FLUENT' | 'PROFESSIONAL'

export const languageLevelConfig: Record<LanguageLevel, { label: string }> = {
  NATIVE: { label: 'Natif' },
  BILINGUAL: { label: 'Bilingue' },
  FLUENT: { label: 'Courant' },
  PROFESSIONAL: { label: 'Professionnel' },
}

/** Langue parlée — HORS BACKEND (aucune entité équivalente dans identity-service). */
export interface ItLanguage {
  id: string
  language: string
  level: LanguageLevel
}

export interface ItProfileCareer {
  experiences: ItWorkExperience[]
  educations: EducationItem[]
  projects: ProjectItem[]
  /** HORS BACKEND */
  certifications: ItCertification[]
  /** HORS BACKEND */
  languages: ItLanguage[]
}

// ─── Constructeurs (remplissent alumniId, id et horodatages) ───────────────────

type ExperienceInput = Omit<ItWorkExperience, 'id' | 'alumniId' | 'createdAt' | 'updatedAt'>
type EducationInput = Omit<EducationItem, 'id' | 'alumniId' | 'createdAt' | 'updatedAt'>
type ProjectInput = Omit<ProjectItem, 'id' | 'alumniId' | 'createdAt' | 'updatedAt' | 'skills'> & { skills: string[] }

const buildCareer = (
  index: number,
  updatedAt: string,
  data: {
    experiences: ExperienceInput[]
    educations: EducationInput[]
    projects?: ProjectInput[]
    certifications?: Omit<ItCertification, 'id'>[]
    languages: Omit<ItLanguage, 'id'>[]
  },
): ItProfileCareer => {
  const alumniId = itProfileId(index)
  const meta = { alumniId, createdAt: updatedAt, updatedAt }
  return {
    experiences: data.experiences.map((e, i) => ({ ...e, ...meta, id: mockId('e2000000', index * 10 + i + 1) })),
    educations: data.educations.map((e, i) => ({ ...e, ...meta, id: mockId('e3000000', index * 10 + i + 1) })),
    projects: (data.projects ?? []).map((p, i) => ({
      ...p,
      ...meta,
      id: mockId('e4000000', index * 10 + i + 1),
      skills: p.skills.map(findItProfileSkill),
    })),
    certifications: (data.certifications ?? []).map((c, i) => ({ ...c, id: mockId('e5000000', index * 10 + i + 1) })),
    languages: data.languages.map((l, i) => ({ ...l, id: mockId('e6000000', index * 10 + i + 1) })),
  }
}

const ABIDJAN = 'Abidjan, Côte d\'Ivoire'
const ESATIC = 'ESATIC - École Supérieure Africaine des TIC'
const FRENCH_NATIVE: Omit<ItLanguage, 'id'> = { language: 'Français', level: 'NATIVE' }
const GENERIC_ACHIEVEMENTS = ['Contribution aux projets de l\'équipe', 'Développement de fonctionnalités']

/** Formation ESATIC type (diplôme obtenu l'année de la promotion). */
const esaticEducation = (promotion: number, fieldOfStudy: string): EducationInput => ({
  schoolName: ESATIC,
  schoolAddress: ABIDJAN,
  degree: 'Diplôme d\'ingénieur',
  fieldOfStudy,
  startDate: iso(`${promotion - 3}-09`),
  endDate: iso(`${promotion}-07`),
})

// ─── Données ───────────────────────────────────────────────────────────────────

/** Parcours de chaque profil, indexé par l'UUID de l'alumni. */
export const itProfileCareers: Record<string, ItProfileCareer> = {
  [itProfileId(1)]: buildCareer(1, '2024-01-15T09:00:00.000Z', {
    experiences: [
      {
        position: 'Data Scientist Senior',
        companyName: 'DataTech CI',
        location: ABIDJAN,
        contractType: 'CDI',
        startDate: iso('2022-03'),
        description: 'Lead de l\'équipe Data Science, responsable des projets de Machine Learning pour les clients du secteur financier.',
        achievements: [
          'Développement d\'un modèle de scoring crédit avec 92 % de précision',
          'Mise en place d\'un pipeline MLOps pour le déploiement automatisé',
          'Formation de 5 data analysts aux techniques de ML',
          'Réduction de 30 % du temps de traitement des données',
        ],
      },
      {
        position: 'Data Scientist',
        companyName: 'FinanceAfrica',
        location: ABIDJAN,
        contractType: 'CDI',
        startDate: iso('2020-01'),
        endDate: iso('2022-02'),
        description: 'Analyse de données et développement de modèles prédictifs pour la détection de fraude.',
        achievements: [
          'Création d\'un système de détection de fraude en temps réel',
          'Analyse de plus de 10 millions de transactions',
          'Collaboration avec les équipes conformité',
        ],
      },
      {
        position: 'Data Analyst',
        companyName: 'ConsultData',
        location: ABIDJAN,
        contractType: 'INTERNSHIP',
        startDate: iso('2019-06'),
        endDate: iso('2019-12'),
        description: 'Stage de fin d\'études en analyse de données et reporting.',
        achievements: ['Création de tableaux de bord Power BI', 'Automatisation des rapports mensuels'],
      },
    ],
    educations: [
      {
        schoolName: 'Université Félix Houphouët-Boigny',
        schoolAddress: ABIDJAN,
        degree: 'Master 2',
        fieldOfStudy: 'Data Science et Intelligence Artificielle',
        grade: 'Très bien',
        startDate: iso('2017-09'),
        endDate: iso('2019-07'),
      },
      {
        schoolName: 'Université Félix Houphouët-Boigny',
        schoolAddress: ABIDJAN,
        degree: 'Licence',
        fieldOfStudy: 'Mathématiques appliquées',
        startDate: iso('2014-09'),
        endDate: iso('2017-07'),
      },
    ],
    projects: [
      {
        title: 'PredictLoan',
        description: 'Application de prédiction d\'approbation de prêts basée sur le Machine Learning.',
        projectUrl: 'https://github.com/mariekone/predictloan',
        skills: ['Python', 'TensorFlow', 'FastAPI', 'React'],
      },
    ],
    certifications: [
      { name: 'AWS Certified Machine Learning - Specialty', issuer: 'Amazon Web Services', issuedAt: iso('2023-06'), expiresAt: iso('2026-06') },
      { name: 'TensorFlow Developer Certificate', issuer: 'Google', issuedAt: iso('2022-09') },
    ],
    languages: [FRENCH_NATIVE, { language: 'Anglais', level: 'PROFESSIONAL' }],
  }),

  [itProfileId(2)]: buildCareer(2, '2024-01-18T09:00:00.000Z', {
    experiences: [
      {
        position: 'Développeur Full Stack Senior',
        companyName: 'TechStartup CI',
        location: ABIDJAN,
        contractType: 'CDI',
        startDate: iso('2022-01'),
        endDate: iso('2024-06'),
        description: 'Développement d\'applications web avec Vue.js et Node.js pour une plateforme SaaS B2B.',
        achievements: [
          'Architecture et développement d\'un tableau de bord analytique',
          'Migration de l\'application de Vue 2 vers Vue 3',
          'Intégration d\'un système de paiement',
          'Amélioration des performances de 40 %',
        ],
      },
      {
        position: 'Développeur Frontend',
        companyName: 'WebAgency',
        location: ABIDJAN,
        contractType: 'CDD',
        startDate: iso('2020-06'),
        endDate: iso('2021-12'),
        description: 'Création d\'interfaces utilisateur modernes pour divers clients.',
        achievements: ['Développement de plus de 15 sites web responsives', 'Conception de composants Vue.js réutilisables'],
      },
    ],
    educations: [
      { ...esaticEducation(2020, 'Génie logiciel'), degree: 'Master 2', grade: 'Bien' },
    ],
    projects: [
      {
        title: 'TaskManager Pro',
        description: 'Application de gestion de tâches collaborative avec Vue.js.',
        projectUrl: 'https://taskmanager-pro.app',
        skills: ['Vue.js', 'Pinia', 'Tailwind CSS', 'Supabase'],
      },
      {
        title: 'Modèle e-commerce',
        description: 'Modèle de boutique en ligne open source avec Nuxt.',
        projectUrl: 'https://github.com/jeankouassi/ecommerce-nuxt',
        skills: ['Nuxt', 'TypeScript', 'Stripe'],
      },
    ],
    certifications: [
      { name: 'Vue.js Certified Developer', issuer: 'Vue School', issuedAt: iso('2023-03') },
    ],
    languages: [FRENCH_NATIVE, { language: 'Anglais', level: 'FLUENT' }],
  }),

  [itProfileId(3)]: buildCareer(3, '2024-01-10T09:00:00.000Z', {
    experiences: [
      {
        position: 'DevOps Engineer',
        companyName: 'CloudAfrica',
        location: 'Dakar, Sénégal',
        contractType: 'CDI',
        startDate: iso('2018-01'),
        description: 'Conception et exploitation de l\'infrastructure cloud et des chaînes CI/CD.',
        achievements: GENERIC_ACHIEVEMENTS,
      },
    ],
    educations: [esaticEducation(2018, 'Réseaux et systèmes')],
    languages: [FRENCH_NATIVE],
  }),

  [itProfileId(4)]: buildCareer(4, '2024-01-12T09:00:00.000Z', {
    experiences: [
      {
        position: 'Lead Developer React',
        companyName: 'ShopTech',
        location: ABIDJAN,
        contractType: 'CDI',
        startDate: iso('2021-06'),
        description: 'Direction technique de l\'équipe frontend (8 développeurs) pour une plateforme e-commerce majeure.',
        achievements: [
          'Refonte complète de la plateforme avec React et Next.js',
          'Mise en place de GraphQL pour l\'API',
          'Mise en œuvre du design system',
          'Augmentation de la productivité de l\'équipe de 50 %',
        ],
      },
      {
        position: 'Senior React Developer',
        companyName: 'DigitalAgency',
        location: ABIDJAN,
        contractType: 'CDI',
        startDate: iso('2018-09'),
        endDate: iso('2021-05'),
        description: 'Développement d\'applications React pour des clients variés.',
        achievements: [
          'Développement de plus de 10 applications React en production',
          'Mentorat de développeurs juniors',
          'Création de composants accessibles (WCAG 2.1)',
        ],
      },
      {
        position: 'Frontend Developer',
        companyName: 'WebCorp',
        location: ABIDJAN,
        contractType: 'CDD',
        startDate: iso('2017-01'),
        endDate: iso('2018-08'),
        description: 'Développement frontend avec React et Angular.',
        achievements: ['Migration d\'applications historiques vers React', 'Optimisation des performances web'],
      },
    ],
    educations: [
      {
        schoolName: 'INP-HB',
        schoolAddress: 'Yamoussoukro, Côte d\'Ivoire',
        degree: 'Diplôme d\'ingénieur',
        fieldOfStudy: 'Informatique',
        grade: 'Très bien',
        startDate: iso('2014-09'),
        endDate: iso('2017-07'),
      },
    ],
    projects: [
      {
        title: 'React Component Library',
        description: 'Bibliothèque de composants React accessible et personnalisable.',
        projectUrl: 'https://github.com/paulmensah/react-ui-lib',
        skills: ['React', 'TypeScript', 'Storybook', 'Testing Library'],
      },
    ],
    certifications: [
      { name: 'Meta Front-End Developer Professional Certificate', issuer: 'Meta', issuedAt: iso('2022-11') },
      { name: 'AWS Certified Developer - Associate', issuer: 'Amazon Web Services', issuedAt: iso('2023-02'), expiresAt: iso('2026-02') },
    ],
    languages: [FRENCH_NATIVE, { language: 'Anglais', level: 'BILINGUAL' }],
  }),

  [itProfileId(5)]: buildCareer(5, '2024-01-20T09:00:00.000Z', {
    experiences: [
      {
        position: 'UX/UI Designer',
        companyName: 'Studio Teranga Digital',
        location: 'Dakar, Sénégal',
        contractType: 'FREELANCE',
        startDate: iso('2021-09'),
        endDate: iso('2024-06'),
        description: 'Conception d\'interfaces mobiles et web pour des startups tech africaines.',
        achievements: GENERIC_ACHIEVEMENTS,
      },
    ],
    educations: [esaticEducation(2021, 'Multimédia et design numérique')],
    languages: [FRENCH_NATIVE],
  }),

  [itProfileId(6)]: buildCareer(6, '2024-01-08T09:00:00.000Z', {
    experiences: [
      {
        position: 'Backend Developer Java',
        companyName: 'AfriBank Tech',
        location: ABIDJAN,
        contractType: 'CDI',
        startDate: iso('2019-09'),
        description: 'Développement de microservices Java pour les systèmes bancaires.',
        achievements: GENERIC_ACHIEVEMENTS,
      },
    ],
    educations: [esaticEducation(2019, 'Génie logiciel')],
    languages: [FRENCH_NATIVE],
  }),

  [itProfileId(7)]: buildCareer(7, '2024-01-16T09:00:00.000Z', {
    experiences: [
      {
        position: 'Mobile Developer',
        companyName: 'AppFactory Douala',
        location: 'Douala, Cameroun',
        contractType: 'CDD',
        startDate: iso('2020-09'),
        endDate: iso('2024-08'),
        description: 'Développement d\'applications iOS et Android avec React Native et Flutter.',
        achievements: GENERIC_ACHIEVEMENTS,
      },
    ],
    educations: [esaticEducation(2020, 'Génie logiciel')],
    languages: [FRENCH_NATIVE],
  }),

  [itProfileId(8)]: buildCareer(8, '2024-01-05T09:00:00.000Z', {
    experiences: [
      {
        position: 'Security Engineer',
        companyName: 'SecureIT Africa',
        location: ABIDJAN,
        contractType: 'CDI',
        startDate: iso('2016-09'),
        description: 'Audits de sécurité, tests d\'intrusion et mise en conformité.',
        achievements: GENERIC_ACHIEVEMENTS,
      },
    ],
    educations: [esaticEducation(2016, 'Sécurité des systèmes d\'information')],
    languages: [FRENCH_NATIVE],
  }),

  [itProfileId(9)]: buildCareer(9, '2024-01-19T09:00:00.000Z', {
    experiences: [
      {
        position: 'Product Manager',
        companyName: 'SaaSAfrica',
        location: ABIDJAN,
        contractType: 'CDI',
        startDate: iso('2018-09'),
        endDate: iso('2024-09'),
        description: 'Lancement de produits B2B SaaS en méthodologie agile.',
        achievements: GENERIC_ACHIEVEMENTS,
      },
    ],
    educations: [esaticEducation(2018, 'Systèmes d\'information')],
    languages: [FRENCH_NATIVE],
  }),

  [itProfileId(10)]: buildCareer(10, '2024-01-14T09:00:00.000Z', {
    experiences: [
      {
        position: 'Machine Learning Engineer',
        companyName: 'AI Labs Africa',
        location: 'Dakar, Sénégal',
        contractType: 'CDI',
        startDate: iso('2019-09'),
        description: 'Mise en production de modèles de NLP et de vision par ordinateur.',
        achievements: GENERIC_ACHIEVEMENTS,
      },
    ],
    educations: [esaticEducation(2019, 'Intelligence artificielle')],
    languages: [FRENCH_NATIVE],
  }),

  [itProfileId(11)]: buildCareer(11, '2024-01-17T09:00:00.000Z', {
    experiences: [
      {
        position: 'QA Engineer',
        companyName: 'TestLab Lomé',
        location: 'Lomé, Togo',
        contractType: 'CDD',
        startDate: iso('2021-09'),
        endDate: iso('2024-07'),
        description: 'Automatisation des tests fonctionnels et de performance.',
        achievements: GENERIC_ACHIEVEMENTS,
      },
    ],
    educations: [esaticEducation(2021, 'Génie logiciel')],
    languages: [FRENCH_NATIVE],
  }),

  [itProfileId(12)]: buildCareer(12, '2024-01-11T09:00:00.000Z', {
    experiences: [
      {
        position: 'Cloud Architect',
        companyName: 'MultiCloud Solutions',
        location: ABIDJAN,
        contractType: 'CDI',
        startDate: iso('2015-09'),
        description: 'Conception de solutions cloud-native multi-cloud (AWS, Azure, GCP).',
        achievements: GENERIC_ACHIEVEMENTS,
      },
    ],
    educations: [esaticEducation(2015, 'Réseaux et systèmes')],
    languages: [FRENCH_NATIVE],
  }),

  [itProfileId(13)]: buildCareer(13, '2024-01-21T09:00:00.000Z', {
    experiences: [
      {
        position: 'Frontend Developer',
        companyName: 'WebFaso',
        location: 'Ouagadougou, Burkina Faso',
        contractType: 'INTERNSHIP',
        startDate: iso('2022-09'),
        endDate: iso('2024-06'),
        description: 'Intégration d\'interfaces Vue.js et animations CSS.',
        achievements: GENERIC_ACHIEVEMENTS,
      },
    ],
    educations: [esaticEducation(2022, 'Génie logiciel')],
    languages: [FRENCH_NATIVE],
  }),

  [itProfileId(14)]: buildCareer(14, '2024-01-09T09:00:00.000Z', {
    experiences: [
      {
        position: 'Data Engineer',
        companyName: 'DataFlow CI',
        location: ABIDJAN,
        contractType: 'CDI',
        startDate: iso('2018-09'),
        description: 'Conception de pipelines de données et d\'architectures data lake.',
        achievements: GENERIC_ACHIEVEMENTS,
      },
    ],
    educations: [esaticEducation(2018, 'Big Data')],
    languages: [FRENCH_NATIVE],
  }),

  [itProfileId(15)]: buildCareer(15, '2024-01-13T09:00:00.000Z', {
    experiences: [
      {
        position: 'PHP Developer',
        companyName: 'ShopGuinée',
        location: 'Conakry, Guinée',
        contractType: 'CDI',
        startDate: iso('2020-09'),
        endDate: iso('2024-09'),
        description: 'Développement de boutiques en ligne avec Laravel.',
        achievements: GENERIC_ACHIEVEMENTS,
      },
    ],
    educations: [esaticEducation(2020, 'Génie logiciel')],
    languages: [FRENCH_NATIVE],
  }),

  [itProfileId(16)]: buildCareer(16, '2024-01-06T09:00:00.000Z', {
    experiences: [
      {
        position: 'Scrum Master',
        companyName: 'AgileWorks Bamako',
        location: 'Bamako, Mali',
        contractType: 'CDI',
        startDate: iso('2017-09'),
        endDate: iso('2024-10'),
        description: 'Accompagnement des équipes dans leur transformation agile.',
        achievements: GENERIC_ACHIEVEMENTS,
      },
    ],
    educations: [esaticEducation(2017, 'Systèmes d\'information')],
    languages: [FRENCH_NATIVE],
  }),
}

/** Parcours vide (profil sans données détaillées). */
const EMPTY_CAREER: ItProfileCareer = { experiences: [], educations: [], projects: [], certifications: [], languages: [] }

/** Parcours d'un alumni (vide s'il n'en a pas). */
export const getItProfileCareer = (alumniId: string): ItProfileCareer => itProfileCareers[alumniId] ?? EMPTY_CAREER
