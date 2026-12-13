// Données mock des entreprises créées par les alumni (Côte d'Ivoire - ESATIC) — aucun backend à ce jour.
// Forme : `AlumniCompany` (app/types/company.ts). Secteurs : `companySectorConfig` (app/utils/company-labels.ts).

import type { AlumniCompany, CompanyFounder, CompanySector } from '~/types/company'

const ALUMNI_COMPANIES_CREATED_AT = '2024-06-01T09:00:00.000Z'

export const alumniCompanies: AlumniCompany[] = [
  {
    id: 'c2000000-0000-4000-8000-000000000001',
    name: 'AfriPay Solutions',
    logoUrl: 'https://picsum.photos/200/200?random=100',
    summary: 'Solutions de paiement mobile innovantes pour l\'Afrique de l\'Ouest',
    description: `AfriPay Solutions est une fintech ivoirienne spécialisée dans le développement de solutions de paiement mobile adaptées aux réalités africaines. Notre mission est de démocratiser l'accès aux services financiers pour les populations non bancarisées.

Nous proposons une plateforme complète permettant aux commerçants d'accepter les paiements via tous les opérateurs de mobile money, ainsi qu'une API robuste pour l'intégration dans les applications tierces.

Depuis notre création en 2020, nous avons traité plus de 5 millions de transactions et accompagnons plus de 2000 commerçants dans leur transformation digitale.`,
    sector: 'FINTECH',
    foundedYear: 2020,
    websiteUrl: 'https://afripay.ci',
    linkedinUrl: 'https://linkedin.com/company/afripay-solutions',
    contactEmail: 'contact@afripay.ci',
    phoneNumber: '+225 27 22 00 00 01',
    address: 'Plateau, Immeuble CCIA, 5ème étage',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    countryId: null,
    employeeCountRange: '15-25',
    revenueRange: '500M - 1Md FCFA',
    services: ['Paiement mobile', 'API d\'intégration', 'Plateforme marchands', 'Solutions B2B'],
    technologies: ['Node.js', 'React', 'PostgreSQL', 'AWS', 'Mobile Money API'],
    founders: [
      {
        alumniId: 'a1000000-0000-4000-8000-000000000005',
        firstName: 'Jean-Baptiste',
        lastName: 'Koffi',
        photoUrl: 'https://i.pravatar.cc/150?u=jbkoffi',
        promotion: 2015,
        title: 'CEO & Fondateur',
        isPrimary: true,
      },
      {
        alumniId: null,
        firstName: 'Aminata',
        lastName: 'Coulibaly',
        photoUrl: 'https://i.pravatar.cc/150?u=aminatac',
        promotion: null,
        title: 'CTO',
        isPrimary: false,
      },
    ],
    notableClients: ['SODECI', 'CIE', 'Carrefour CI', 'Jumia'],
    awards: ['Prix Innovation CGECI 2022', 'Top 50 Startups Africaines 2023'],
    createdAt: ALUMNI_COMPANIES_CREATED_AT,
    updatedAt: ALUMNI_COMPANIES_CREATED_AT,
  },
  {
    id: 'c2000000-0000-4000-8000-000000000002',
    name: 'EduTech Afrique',
    logoUrl: 'https://picsum.photos/200/200?random=101',
    summary: 'Plateforme e-learning adaptée au contexte africain',
    description: `EduTech Afrique développe des solutions d'apprentissage en ligne conçues pour répondre aux défis spécifiques du continent : accès limité à Internet, appareils à faibles spécifications, et contenus adaptés aux programmes locaux.

Notre plateforme permet aux étudiants d'accéder à des cours vidéo optimisés, des exercices interactifs et des certifications reconnues, même avec une connexion Internet instable.

Nous collaborons avec plusieurs universités et écoles professionnelles pour digitaliser leurs formations et toucher un public plus large.`,
    sector: 'EDTECH',
    foundedYear: 2019,
    websiteUrl: 'https://edutech-afrique.com',
    linkedinUrl: 'https://linkedin.com/company/edutech-afrique',
    contactEmail: 'info@edutech-afrique.com',
    phoneNumber: '+225 27 22 00 00 02',
    address: 'Cocody, Rue des Jardins',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    countryId: null,
    employeeCountRange: '10-15',
    revenueRange: null,
    services: ['E-learning', 'LMS personnalisé', 'Production de contenus', 'Certifications'],
    technologies: ['Vue.js', 'Laravel', 'MySQL', 'Video streaming', 'PWA'],
    founders: [
      {
        alumniId: 'a1000000-0000-4000-8000-000000000010',
        firstName: 'Marie-Claire',
        lastName: 'N\'Guessan',
        photoUrl: 'https://i.pravatar.cc/150?u=marieclaire',
        promotion: 2016,
        title: 'CEO & Fondatrice',
        isPrimary: true,
      },
    ],
    notableClients: ['ESATIC', 'INP-HB', 'Université FHB'],
    awards: ['Lauréat Orange Fab 2021'],
    createdAt: ALUMNI_COMPANIES_CREATED_AT,
    updatedAt: ALUMNI_COMPANIES_CREATED_AT,
  },
  {
    id: 'c2000000-0000-4000-8000-000000000003',
    name: 'AgriConnect CI',
    logoUrl: 'https://picsum.photos/200/200?random=102',
    summary: 'Solutions digitales pour la chaîne de valeur agricole',
    description: `AgriConnect CI met la technologie au service de l'agriculture ivoirienne. Notre plateforme connecte directement les agriculteurs aux acheteurs, élimine les intermédiaires et garantit des prix justes pour les producteurs.

Nous proposons également des outils de gestion agricole : suivi des parcelles, prévisions météo localisées, conseils agronomiques personnalisés et accès au financement via nos partenaires.

Notre solution a déjà bénéficié à plus de 5000 agriculteurs dans les régions du centre et du nord de la Côte d'Ivoire.`,
    sector: 'AGRITECH',
    foundedYear: 2021,
    websiteUrl: 'https://agriconnect.ci',
    linkedinUrl: null,
    contactEmail: 'contact@agriconnect.ci',
    phoneNumber: '+225 27 22 00 00 03',
    address: 'Marcory, Zone 4',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    countryId: null,
    employeeCountRange: '5-10',
    revenueRange: null,
    services: ['Marketplace agricole', 'Gestion de parcelles', 'Financement agricole', 'Formation'],
    technologies: ['React Native', 'Node.js', 'MongoDB', 'Google Maps API', 'SMS API'],
    founders: [
      {
        alumniId: 'a1000000-0000-4000-8000-000000000003',
        firstName: 'Seydou',
        lastName: 'Traore',
        photoUrl: 'https://i.pravatar.cc/150?u=seydou',
        promotion: 2017,
        title: 'CEO & Fondateur',
        isPrimary: true,
      },
    ],
    notableClients: ['Coopérative CAPA', 'ANADER', 'FIRCA'],
    awards: [],
    createdAt: ALUMNI_COMPANIES_CREATED_AT,
    updatedAt: ALUMNI_COMPANIES_CREATED_AT,
  },
  {
    id: 'c2000000-0000-4000-8000-000000000004',
    name: 'SantePlus Digital',
    logoUrl: 'https://picsum.photos/200/200?random=103',
    summary: 'Téléconsultation et gestion médicale numérique',
    description: `SantePlus Digital révolutionne l'accès aux soins en Côte d'Ivoire grâce à la téléconsultation. Notre application permet aux patients de consulter des médecins certifiés depuis leur smartphone, d'obtenir des ordonnances électroniques et de gérer leur dossier médical.

Pour les structures de santé, nous proposons un logiciel complet de gestion : dossiers patients, facturation, stocks de médicaments et statistiques.

Notre objectif est de réduire les déserts médicaux et d'améliorer la qualité des soins dans les zones rurales.`,
    sector: 'HEALTHTECH',
    foundedYear: 2020,
    websiteUrl: 'https://santeplus.ci',
    linkedinUrl: 'https://linkedin.com/company/santeplus-digital',
    contactEmail: 'support@santeplus.ci',
    phoneNumber: '+225 27 22 00 00 04',
    address: 'Cocody Angre',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    countryId: null,
    employeeCountRange: '10-15',
    revenueRange: null,
    services: ['Téléconsultation', 'Gestion clinique', 'Ordonnances électroniques', 'Dossier médical'],
    technologies: ['Flutter', 'Firebase', 'Node.js', 'WebRTC', 'PostgreSQL'],
    founders: [
      {
        alumniId: 'a1000000-0000-4000-8000-000000000008',
        firstName: 'Christelle',
        lastName: 'Aka',
        photoUrl: 'https://i.pravatar.cc/150?u=christelle',
        promotion: 2019,
        title: 'CEO & Fondatrice',
        isPrimary: true,
      },
      {
        alumniId: null,
        firstName: 'Dr. Kouadio',
        lastName: 'Assouan',
        photoUrl: 'https://i.pravatar.cc/150?u=drkouadio',
        promotion: null,
        title: 'Directeur Médical',
        isPrimary: false,
      },
    ],
    notableClients: ['CHU Cocody', 'Clinique Procrea', 'Pharmacies Pharma+'],
    awards: ['Prix Santé Digitale MUGEFCI 2022'],
    createdAt: ALUMNI_COMPANIES_CREATED_AT,
    updatedAt: ALUMNI_COMPANIES_CREATED_AT,
  },
  {
    id: 'c2000000-0000-4000-8000-000000000005',
    name: 'DevHub Africa',
    logoUrl: 'https://picsum.photos/200/200?random=104',
    summary: 'Services de développement logiciel et conseil IT',
    description: `DevHub Africa est une entreprise de services numériques fondée par des alumni de l'ESATIC. Nous accompagnons les entreprises ivoiriennes et internationales dans leur transformation digitale.

Notre équipe de développeurs seniors maîtrise les technologies modernes et suit les meilleures pratiques de l'industrie. Nous intervenons sur des projets web, mobile, cloud et data.

Notre force : une connaissance approfondie du contexte africain combinée à une expertise technique de niveau international.`,
    sector: 'IT_SERVICES',
    foundedYear: 2018,
    websiteUrl: 'https://devhub-africa.com',
    linkedinUrl: 'https://linkedin.com/company/devhub-africa',
    contactEmail: 'hello@devhub-africa.com',
    phoneNumber: '+225 27 22 00 00 05',
    address: 'Plateau, Avenue Noguès',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    countryId: null,
    employeeCountRange: '25-50',
    revenueRange: '1Md - 2Md FCFA',
    services: ['Développement web', 'Applications mobiles', 'Cloud & DevOps', 'Conseil IT'],
    technologies: ['Vue.js', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes'],
    founders: [
      {
        alumniId: 'a1000000-0000-4000-8000-000000000001',
        firstName: 'Kouame',
        lastName: 'Yao',
        photoUrl: 'https://i.pravatar.cc/300?u=kouame',
        promotion: 2018,
        title: 'CEO & Co-fondateur',
        isPrimary: true,
      },
      {
        alumniId: null,
        firstName: 'Aya',
        lastName: 'Kouassi',
        photoUrl: 'https://i.pravatar.cc/150?u=aya',
        promotion: null,
        title: 'CTO & Co-fondatrice',
        isPrimary: false,
      },
    ],
    notableClients: ['MTN CI', 'Orange CI', 'Société Générale', 'Total Energies'],
    awards: ['Certification ISO 27001', 'Partenaire AWS'],
    createdAt: ALUMNI_COMPANIES_CREATED_AT,
    updatedAt: ALUMNI_COMPANIES_CREATED_AT,
  },
  {
    id: 'c2000000-0000-4000-8000-000000000006',
    name: 'LogiTrack West',
    logoUrl: 'https://picsum.photos/200/200?random=105',
    summary: 'Solutions de tracking et gestion logistique',
    description: `LogiTrack West propose des solutions de géolocalisation et de gestion de flottes adaptées aux entreprises de transport et de logistique en Afrique de l'Ouest.

Notre plateforme permet le suivi en temps réel des véhicules, l'optimisation des itinéraires, la gestion des chauffeurs et l'analyse des données de transport. Compatible avec tous types de boîtiers GPS.

Nous aidons nos clients à réduire leurs coûts de carburant de 15 à 25% en moyenne grâce à l'optimisation des trajets et au suivi du comportement de conduite.`,
    sector: 'TRANSPORT_LOGISTICS',
    foundedYear: 2019,
    websiteUrl: 'https://logitrack-west.com',
    linkedinUrl: null,
    contactEmail: 'commercial@logitrack-west.com',
    phoneNumber: '+225 27 22 00 00 06',
    address: 'Yopougon, Zone Industrielle',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    countryId: null,
    employeeCountRange: '10-15',
    revenueRange: null,
    services: ['Tracking GPS', 'Gestion de flottes', 'Optimisation trajets', 'Rapports analytiques'],
    technologies: ['Angular', 'Java Spring', 'PostgreSQL', 'Google Maps', 'IoT'],
    founders: [
      {
        alumniId: 'a1000000-0000-4000-8000-000000000009',
        firstName: 'Ibrahim',
        lastName: 'Sangare',
        photoUrl: 'https://i.pravatar.cc/150?u=ibrahim',
        promotion: 2018,
        title: 'CEO & Fondateur',
        isPrimary: true,
      },
    ],
    notableClients: ['Bolloré Transport', 'DHL CI', 'Ivoire Cargo'],
    awards: [],
    createdAt: ALUMNI_COMPANIES_CREATED_AT,
    updatedAt: ALUMNI_COMPANIES_CREATED_AT,
  },
  {
    id: 'c2000000-0000-4000-8000-000000000007',
    name: 'CyberShield CI',
    logoUrl: 'https://picsum.photos/200/200?random=106',
    summary: 'Cabinet de conseil en cybersécurité',
    description: `CyberShield CI est un cabinet spécialisé dans la sécurité informatique. Nous accompagnons les entreprises et administrations ivoiriennes dans la protection de leurs systèmes d'information.

Nos services couvrent l'audit de sécurité, les tests d'intrusion, la mise en conformité (ISO 27001, PCI-DSS) et la formation des équipes. Nous intervenons également en réponse aux incidents de sécurité.

Notre équipe est composée d'experts certifiés (CISSP, CEH, OSCP) avec une expérience internationale.`,
    sector: 'IT_SERVICES',
    foundedYear: 2020,
    websiteUrl: 'https://cybershield.ci',
    linkedinUrl: 'https://linkedin.com/company/cybershield-ci',
    contactEmail: 'security@cybershield.ci',
    phoneNumber: '+225 27 22 00 00 07',
    address: 'Cocody II Plateaux',
    city: 'Abidjan',
    country: 'Côte d\'Ivoire',
    countryId: null,
    employeeCountRange: '5-10',
    revenueRange: null,
    services: ['Audit sécurité', 'Tests d\'intrusion', 'Conformité ISO 27001', 'Formation sécurité'],
    technologies: ['Kali Linux', 'Nessus', 'Burp Suite', 'Splunk', 'SIEM'],
    founders: [
      {
        alumniId: 'a1000000-0000-4000-8000-000000000007',
        firstName: 'Moussa',
        lastName: 'Coulibaly',
        photoUrl: 'https://i.pravatar.cc/150?u=moussa',
        promotion: 2017,
        title: 'CEO & Fondateur',
        isPrimary: true,
      },
    ],
    notableClients: ['BCEAO', 'Ministère de l\'Économie', 'Bank of Africa'],
    awards: ['Agrément ARTCI 2022'],
    createdAt: ALUMNI_COMPANIES_CREATED_AT,
    updatedAt: ALUMNI_COMPANIES_CREATED_AT,
  },
]

/** Villes des entreprises alumni (filtre de la vitrine). */
export const alumniCompanyCities = [...new Set(alumniCompanies.map(c => c.city))].sort()

/** Fondateur principal d'une entreprise alumni. */
export const getPrimaryFounder = (company: AlumniCompany): CompanyFounder | undefined =>
  company.founders.find(f => f.isPrimary) ?? company.founders[0]

/** Filtrage de la vitrine (recherche texte, secteur, ville). */
export const filterAlumniCompanies = (
  companies: AlumniCompany[],
  filters: { search?: string; sector?: CompanySector | null; city?: string | null },
): AlumniCompany[] => {
  const q = filters.search?.toLowerCase()
  return companies.filter(c => {
    if (q) {
      const matches = c.name.toLowerCase().includes(q)
        || (c.summary ?? '').toLowerCase().includes(q)
        || c.founders.some(f => `${f.firstName} ${f.lastName}`.toLowerCase().includes(q))
      if (!matches) return false
    }
    if (filters.sector && c.sector !== filters.sector) return false
    if (filters.city && c.city !== filters.city) return false
    return true
  })
}
