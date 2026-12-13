// Candidatures aux offres d'emploi / stages — AUCUN backend à ce jour.
//
// Source unique pour l'espace entreprises (candidatures reçues) et l'espace IT (mes candidatures).
// UUID déterministes `ca000000-…` : index 1-12 = candidatures reçues par l'entreprise connectée,
// index 101-105 = candidatures de l'alumni connecté (ancien espace-it/candidatures.ts, 100 + ancien id).
// Les candidats portent l'UUID alumni `a1000000-…` du profil IT de même nom
// (data/espace-entreprises/profils-it.ts), pour que le lien « Voir le profil » reste cohérent.

import type { AlumniSkillItem } from '~/composables/useIdentityApi'
import type { Application, ApplicationCandidate, ApplicationStats, ApplicationStatus } from '~/types/job'
import { findMockSkill } from '~/data/skills'
import { getJobOfferById, toJobOfferSummary } from './job-offers'

/** Les niveaux ne sont pas connus des anciens mocks : INTERMEDIATE par défaut. */
const candidateSkill = (name: string): AlumniSkillItem => ({ ...findMockSkill(name), level: 'INTERMEDIATE' })

const summaryOf = (jobOfferId: string) => {
  const offer = getJobOfferById(jobOfferId)
  return offer ? toJobOfferSummary(offer) : null
}

/**
 * Alumni connecté côté espace IT (ancien `currentUser` mock). Le vrai profil vient de
 * `useItUser().alumni` ; cet instantané ne sert qu'aux candidatures mock ci-dessous.
 * Index 100 réservé : l'ancien id '1' désigne déjà Marie Kone dans les profils IT.
 */
const MOCK_CURRENT_ALUMNI_ID = 'a1000000-0000-4000-8000-000000000100'

const mockCurrentCandidate: ApplicationCandidate = {
  id: MOCK_CURRENT_ALUMNI_ID,
  firstName: 'Kouame',
  lastName: 'Yao',
  photoUrl: 'https://i.pravatar.cc/150?u=kouame',
  city: 'Abidjan',
  promotion: 2018,
  skills: [],
  currentPosition: 'Développeur Full Stack Senior',
  availability: 'JOB_SEEKING',
}

export const applicationsList: Application[] = [
  {
    id: 'ca000000-0000-4000-8000-000000000001',
    jobOfferId: 'e1000000-0000-4000-8000-000000000001',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000001'),
    alumniId: 'a1000000-0000-4000-8000-000000000002',
    candidate: {
      id: 'a1000000-0000-4000-8000-000000000002',
      firstName: 'Jean',
      lastName: 'Kouassi',
      photoUrl: 'https://i.pravatar.cc/150?u=jean',
      city: 'Abidjan',
      promotion: 2019,
      skills: [candidateSkill('Vue.js'), candidateSkill('Node.js'), candidateSkill('PostgreSQL'), candidateSkill('Docker')],
      currentPosition: 'Développeur Full Stack',
      availability: 'JOB_SEEKING',
    },
    status: 'SUBMITTED',
    cvUrl: '/mock/cv-jean-kouassi.pdf',
    coverLetter: 'Fort de 4 ans d\'expérience en développement web, je souhaite rejoindre votre équipe pour contribuer à vos projets innovants. Ma maîtrise de Vue.js et Node.js correspond parfaitement aux technologies que vous utilisez.',
    coverLetterUrl: null,
    recruiterNote: null,
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-01-15T00:00:00.000Z',
      },
    ],
    createdAt: '2024-01-15T00:00:00.000Z',
    updatedAt: '2024-01-15T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000002',
    jobOfferId: 'e1000000-0000-4000-8000-000000000001',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000001'),
    alumniId: 'a1000000-0000-4000-8000-000000000001',
    candidate: {
      id: 'a1000000-0000-4000-8000-000000000001',
      firstName: 'Marie',
      lastName: 'Kone',
      photoUrl: 'https://i.pravatar.cc/150?u=marie',
      city: 'Abidjan',
      promotion: 2017,
      skills: [candidateSkill('React'), candidateSkill('TypeScript'), candidateSkill('AWS'), candidateSkill('MongoDB')],
      currentPosition: 'Lead Developer',
      availability: 'EMPLOYED',
    },
    status: 'IN_REVIEW',
    cvUrl: '/mock/cv-marie-kone.pdf',
    coverLetter: 'Actuellement Lead Developer chez TechStartup, je recherche un nouveau défi au sein d\'une entreprise à forte croissance. Mon expérience en gestion d\'équipe et en architecture logicielle serait un atout pour votre structure.',
    coverLetterUrl: null,
    recruiterNote: 'Excellent profil, entretien technique prévu le 25/01',
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-01-14T00:00:00.000Z',
      },
      {
        status: 'IN_REVIEW',
        changedAt: '2024-01-18T00:00:00.000Z',
      },
    ],
    createdAt: '2024-01-14T00:00:00.000Z',
    updatedAt: '2024-01-18T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000003',
    jobOfferId: 'e1000000-0000-4000-8000-000000000001',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000001'),
    alumniId: 'a1000000-0000-4000-8000-000000000004',
    candidate: {
      id: 'a1000000-0000-4000-8000-000000000004',
      firstName: 'Paul',
      lastName: 'Mensah',
      photoUrl: 'https://i.pravatar.cc/150?u=paul',
      city: 'Dakar',
      promotion: 2020,
      skills: [candidateSkill('Python'), candidateSkill('Django'), candidateSkill('PostgreSQL'), candidateSkill('Redis')],
      currentPosition: 'Développeur Backend',
      availability: 'AVAILABLE',
    },
    status: 'VIEWED',
    cvUrl: '/mock/cv-paul-diallo.pdf',
    coverLetter: 'Passionné par le développement backend, je suis à la recherche d\'une opportunité qui me permettra de mettre en pratique mes compétences en Python et Django dans un environnement stimulant.',
    coverLetterUrl: null,
    recruiterNote: null,
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-01-12T00:00:00.000Z',
      },
      {
        status: 'VIEWED',
        changedAt: '2024-01-12T00:00:00.000Z',
      },
    ],
    createdAt: '2024-01-12T00:00:00.000Z',
    updatedAt: '2024-01-12T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000004',
    jobOfferId: 'e1000000-0000-4000-8000-000000000001',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000001'),
    alumniId: 'a1000000-0000-4000-8000-000000000003',
    candidate: {
      id: 'a1000000-0000-4000-8000-000000000003',
      firstName: 'Aminata',
      lastName: 'Diallo',
      photoUrl: 'https://i.pravatar.cc/150?u=aminata',
      city: 'Abidjan',
      promotion: 2018,
      skills: [candidateSkill('Java'), candidateSkill('Spring Boot'), candidateSkill('Kubernetes'), candidateSkill('CI/CD')],
      currentPosition: 'Software Engineer',
      availability: 'JOB_SEEKING',
    },
    status: 'REJECTED',
    cvUrl: '/mock/cv-aminata-traore.pdf',
    coverLetter: 'Ingénieure logiciel avec 5 ans d\'expérience, je souhaite intégrer une équipe dynamique pour développer des solutions à fort impact.',
    coverLetterUrl: null,
    recruiterNote: 'Profil intéressant mais stack technique différent de nos besoins actuels',
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-01-10T00:00:00.000Z',
      },
      {
        status: 'REJECTED',
        changedAt: '2024-01-16T00:00:00.000Z',
      },
    ],
    createdAt: '2024-01-10T00:00:00.000Z',
    updatedAt: '2024-01-16T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000005',
    jobOfferId: 'e1000000-0000-4000-8000-000000000002',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000002'),
    alumniId: 'a1000000-0000-4000-8000-000000000006',
    candidate: {
      id: 'a1000000-0000-4000-8000-000000000006',
      firstName: 'Yao',
      lastName: 'Kouame',
      photoUrl: 'https://i.pravatar.cc/150?u=yao',
      city: 'Abidjan',
      promotion: 2021,
      skills: [candidateSkill('Python'), candidateSkill('SQL'), candidateSkill('Power BI'), candidateSkill('Excel')],
      currentPosition: 'Data Analyst Junior',
      availability: 'JOB_SEEKING',
    },
    status: 'SUBMITTED',
    cvUrl: '/mock/cv-yao-kouame.pdf',
    coverLetter: 'Passionné par l\'analyse de données, je souhaite mettre mes compétences en Python et SQL au service de votre entreprise pour extraire des insights pertinents.',
    coverLetterUrl: null,
    recruiterNote: null,
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-01-18T00:00:00.000Z',
      },
    ],
    createdAt: '2024-01-18T00:00:00.000Z',
    updatedAt: '2024-01-18T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000006',
    jobOfferId: 'e1000000-0000-4000-8000-000000000002',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000002'),
    alumniId: 'a1000000-0000-4000-8000-000000000005',
    candidate: {
      id: 'a1000000-0000-4000-8000-000000000005',
      firstName: 'Fatou',
      lastName: 'Sylla',
      photoUrl: 'https://i.pravatar.cc/150?u=fatou',
      city: 'Abidjan',
      promotion: 2019,
      skills: [candidateSkill('Tableau'), candidateSkill('SQL'), candidateSkill('Python'), candidateSkill('Looker')],
      currentPosition: 'Business Intelligence Analyst',
      availability: 'EMPLOYED',
    },
    status: 'IN_REVIEW',
    cvUrl: '/mock/cv-fatou-sylla.pdf',
    coverLetter: 'Avec 4 ans d\'expérience en BI, je recherche une opportunité me permettant de prendre plus de responsabilités dans la stratégie data de l\'entreprise.',
    coverLetterUrl: null,
    recruiterNote: 'Profil senior intéressant, à rencontrer',
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-01-17T00:00:00.000Z',
      },
      {
        status: 'IN_REVIEW',
        changedAt: '2024-01-19T00:00:00.000Z',
      },
    ],
    createdAt: '2024-01-17T00:00:00.000Z',
    updatedAt: '2024-01-19T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000007',
    jobOfferId: 'e1000000-0000-4000-8000-000000000101',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000101'),
    alumniId: 'a1000000-0000-4000-8000-000000000012',
    candidate: {
      id: 'a1000000-0000-4000-8000-000000000012',
      firstName: 'Mamadou',
      lastName: 'Diop',
      photoUrl: 'https://i.pravatar.cc/150?u=mamadou',
      city: 'Abidjan',
      promotion: 2025,
      skills: [candidateSkill('React Native'), candidateSkill('JavaScript'), candidateSkill('Git'), candidateSkill('Firebase')],
      currentPosition: 'Étudiant M1 Informatique',
      availability: 'AVAILABLE',
    },
    status: 'SUBMITTED',
    cvUrl: '/mock/cv-mamadou-ba.pdf',
    coverLetter: 'Étudiant en Master 1 Informatique, je suis passionné par le développement mobile. Ce stage serait l\'opportunité idéale pour mettre en pratique mes connaissances en React Native.',
    coverLetterUrl: null,
    recruiterNote: null,
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-01-16T00:00:00.000Z',
      },
    ],
    createdAt: '2024-01-16T00:00:00.000Z',
    updatedAt: '2024-01-16T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000008',
    jobOfferId: 'e1000000-0000-4000-8000-000000000101',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000101'),
    alumniId: 'a1000000-0000-4000-8000-000000000007',
    candidate: {
      id: 'a1000000-0000-4000-8000-000000000007',
      firstName: 'Aissatou',
      lastName: 'Ba',
      photoUrl: 'https://i.pravatar.cc/150?u=aissatou',
      city: 'Dakar',
      promotion: 2025,
      skills: [candidateSkill('React'), candidateSkill('React Native'), candidateSkill('TypeScript'), candidateSkill('Node.js')],
      currentPosition: 'Étudiante M1 Génie Logiciel',
      availability: 'AVAILABLE',
    },
    status: 'IN_REVIEW',
    cvUrl: '/mock/cv-aissatou-diop.pdf',
    coverLetter: 'Passionnée par le développement mobile, j\'ai déjà réalisé plusieurs projets personnels avec React Native. Je serais ravie de rejoindre votre équipe pour un stage de fin d\'études.',
    coverLetterUrl: null,
    recruiterNote: 'Très bon profil technique, entretien positif',
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-01-14T00:00:00.000Z',
      },
      {
        status: 'IN_REVIEW',
        changedAt: '2024-01-18T00:00:00.000Z',
      },
    ],
    createdAt: '2024-01-14T00:00:00.000Z',
    updatedAt: '2024-01-18T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000009',
    jobOfferId: 'e1000000-0000-4000-8000-000000000101',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000101'),
    alumniId: 'a1000000-0000-4000-8000-000000000008',
    candidate: {
      id: 'a1000000-0000-4000-8000-000000000008',
      firstName: 'Ibrahim',
      lastName: 'Traore',
      photoUrl: 'https://i.pravatar.cc/150?u=ibrahim',
      city: 'Abidjan',
      promotion: 2026,
      skills: [candidateSkill('JavaScript'), candidateSkill('React'), candidateSkill('HTML/CSS'), candidateSkill('Git')],
      currentPosition: 'Étudiant L3 Informatique',
      availability: 'AVAILABLE',
    },
    status: 'VIEWED',
    cvUrl: '/mock/cv-ibrahim-toure.pdf',
    coverLetter: 'En dernière année de Licence, je recherche un stage me permettant de découvrir le développement mobile professionnel.',
    coverLetterUrl: null,
    recruiterNote: null,
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-01-13T00:00:00.000Z',
      },
      {
        status: 'VIEWED',
        changedAt: '2024-01-13T00:00:00.000Z',
      },
    ],
    createdAt: '2024-01-13T00:00:00.000Z',
    updatedAt: '2024-01-13T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000010',
    jobOfferId: 'e1000000-0000-4000-8000-000000000102',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000102'),
    alumniId: 'a1000000-0000-4000-8000-000000000009',
    candidate: {
      id: 'a1000000-0000-4000-8000-000000000009',
      firstName: 'Salimata',
      lastName: 'Coulibaly',
      photoUrl: 'https://i.pravatar.cc/150?u=salimata',
      city: 'Abidjan',
      promotion: 2024,
      skills: [candidateSkill('Python'), candidateSkill('TensorFlow'), candidateSkill('Scikit-learn'), candidateSkill('SQL')],
      currentPosition: 'Étudiante M2 Data Science',
      availability: 'AVAILABLE',
    },
    status: 'SUBMITTED',
    cvUrl: '/mock/cv-salimata-coulibaly.pdf',
    coverLetter: 'Étudiante en Master 2 Data Science, je suis particulièrement intéressée par l\'application du Machine Learning dans le secteur financier.',
    coverLetterUrl: null,
    recruiterNote: null,
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-01-17T00:00:00.000Z',
      },
    ],
    createdAt: '2024-01-17T00:00:00.000Z',
    updatedAt: '2024-01-17T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000011',
    jobOfferId: 'e1000000-0000-4000-8000-000000000102',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000102'),
    alumniId: 'a1000000-0000-4000-8000-000000000010',
    candidate: {
      id: 'a1000000-0000-4000-8000-000000000010',
      firstName: 'Ousmane',
      lastName: 'Sow',
      photoUrl: 'https://i.pravatar.cc/150?u=ousmane',
      city: 'Dakar',
      promotion: 2024,
      skills: [candidateSkill('Python'), candidateSkill('PyTorch'), candidateSkill('Deep Learning'), candidateSkill('NLP')],
      currentPosition: 'Étudiant M2 Intelligence Artificielle',
      availability: 'AVAILABLE',
    },
    status: 'ACCEPTED',
    cvUrl: '/mock/cv-ousmane-sow.pdf',
    coverLetter: 'Passionné par l\'IA et le Deep Learning, j\'ai réalisé plusieurs projets de NLP durant mon cursus. Ce stage est une opportunité unique de travailler sur des cas concrets.',
    coverLetterUrl: null,
    recruiterNote: 'Candidature retenue, début stage prévu le 01/03',
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-01-15T00:00:00.000Z',
      },
      {
        status: 'ACCEPTED',
        changedAt: '2024-01-20T00:00:00.000Z',
      },
    ],
    createdAt: '2024-01-15T00:00:00.000Z',
    updatedAt: '2024-01-20T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000012',
    jobOfferId: 'e1000000-0000-4000-8000-000000000103',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000103'),
    alumniId: 'a1000000-0000-4000-8000-000000000011',
    candidate: {
      id: 'a1000000-0000-4000-8000-000000000011',
      firstName: 'Kadiatou',
      lastName: 'Keita',
      photoUrl: 'https://i.pravatar.cc/150?u=kadiatou',
      city: 'Abidjan',
      promotion: 2026,
      skills: [candidateSkill('Gestion de projet'), candidateSkill('Excel'), candidateSkill('PowerPoint'), candidateSkill('Communication')],
      currentPosition: 'Étudiante L3 Management SI',
      availability: 'AVAILABLE',
    },
    status: 'SUBMITTED',
    cvUrl: '/mock/cv-kadiatou-keita.pdf',
    coverLetter: 'Étudiante en Management des Systèmes d\'Information, je souhaite découvrir le métier de chef de projet IT à travers ce stage.',
    coverLetterUrl: null,
    recruiterNote: null,
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-01-18T00:00:00.000Z',
      },
    ],
    createdAt: '2024-01-18T00:00:00.000Z',
    updatedAt: '2024-01-18T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000101',
    jobOfferId: 'e1000000-0000-4000-8000-000000000201',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000201'),
    alumniId: MOCK_CURRENT_ALUMNI_ID,
    candidate: mockCurrentCandidate,
    status: 'INTERVIEW',
    cvUrl: '/uploads/cv_kouame_yao.pdf',
    coverLetter: 'Je suis très intéressé par ce poste qui correspond parfaitement à mon profil. Fort de 5 ans d\'expérience en développement Full Stack, j\'ai travaillé sur des projets similaires impliquant des systèmes de paiement et des architectures microservices.',
    coverLetterUrl: '/uploads/lm_kouame_yao.pdf',
    recruiterNote: 'Profil intéressant, expérience pertinente',
    interviewAt: '2024-12-15T10:00:00.000Z',
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-12-05T00:00:00.000Z',
      },
      {
        status: 'INTERVIEW',
        changedAt: '2024-12-10T00:00:00.000Z',
      },
    ],
    createdAt: '2024-12-05T00:00:00.000Z',
    updatedAt: '2024-12-10T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000102',
    jobOfferId: 'e1000000-0000-4000-8000-000000000203',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000203'),
    alumniId: MOCK_CURRENT_ALUMNI_ID,
    candidate: mockCurrentCandidate,
    status: 'VIEWED',
    cvUrl: '/uploads/cv_kouame_yao.pdf',
    coverLetter: 'Passionné par l\'automatisation et l\'infrastructure cloud, je souhaite mettre mes compétences Kubernetes et Terraform au service de votre équipe.',
    coverLetterUrl: null,
    recruiterNote: null,
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-12-02T00:00:00.000Z',
      },
      {
        status: 'VIEWED',
        changedAt: '2024-12-08T00:00:00.000Z',
      },
    ],
    createdAt: '2024-12-02T00:00:00.000Z',
    updatedAt: '2024-12-08T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000103',
    jobOfferId: 'e1000000-0000-4000-8000-000000000208',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000208'),
    alumniId: MOCK_CURRENT_ALUMNI_ID,
    candidate: mockCurrentCandidate,
    status: 'REJECTED',
    cvUrl: '/uploads/cv_kouame_yao.pdf',
    coverLetter: 'Je suis motivé par la mission éducative de votre entreprise et souhaite contribuer au développement de votre plateforme d\'e-learning.',
    coverLetterUrl: null,
    recruiterNote: 'Profil intéressant mais nous recherchons plus d\'expérience en Python/Django',
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-11-28T00:00:00.000Z',
      },
      {
        status: 'REJECTED',
        changedAt: '2024-12-06T00:00:00.000Z',
      },
    ],
    createdAt: '2024-11-28T00:00:00.000Z',
    updatedAt: '2024-12-06T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000104',
    jobOfferId: 'e1000000-0000-4000-8000-000000000210',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000210'),
    alumniId: MOCK_CURRENT_ALUMNI_ID,
    candidate: mockCurrentCandidate,
    status: 'SUBMITTED',
    cvUrl: '/uploads/cv_kouame_yao.pdf',
    coverLetter: 'Avec mon expérience en architecture cloud et mes certifications AWS, je suis convaincu de pouvoir apporter une valeur ajoutée significative à votre équipe.',
    coverLetterUrl: '/uploads/lm_kouame_yao.pdf',
    recruiterNote: null,
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-12-08T00:00:00.000Z',
      },
    ],
    createdAt: '2024-12-08T00:00:00.000Z',
    updatedAt: '2024-12-08T00:00:00.000Z',
  },
  {
    id: 'ca000000-0000-4000-8000-000000000105',
    jobOfferId: 'e1000000-0000-4000-8000-000000000204',
    jobOffer: summaryOf('e1000000-0000-4000-8000-000000000204'),
    alumniId: MOCK_CURRENT_ALUMNI_ID,
    candidate: mockCurrentCandidate,
    status: 'ACCEPTED',
    cvUrl: '/uploads/cv_kouame_yao.pdf',
    coverLetter: 'Le domaine de la e-santé me passionne et je souhaite contribuer à améliorer l\'accès aux soins grâce à la technologie.',
    coverLetterUrl: null,
    recruiterNote: 'Excellent profil, expérience React Native solide. Proposition envoyée.',
    interviewAt: null,
    statusHistory: [
      {
        status: 'SUBMITTED',
        changedAt: '2024-11-20T00:00:00.000Z',
      },
      {
        status: 'ACCEPTED',
        changedAt: '2024-12-01T00:00:00.000Z',
      },
    ],
    createdAt: '2024-11-20T00:00:00.000Z',
    updatedAt: '2024-12-01T00:00:00.000Z',
  },
]

export const getApplicationById = (id: string): Application | undefined =>
  applicationsList.find(a => a.id === id)

export const getApplicationsByJobOffer = (jobOfferId: string): Application[] =>
  applicationsList.filter(a => a.jobOfferId === jobOfferId)

/** Candidatures reçues par une entreprise, toutes offres confondues. */
export const getCompanyApplications = (companyId: string): Application[] =>
  applicationsList.filter(a => a.jobOffer?.company.id === companyId)

const APPLICATION_STATUSES: ApplicationStatus[] = [
  'SUBMITTED', 'VIEWED', 'IN_REVIEW', 'INTERVIEW', 'ACCEPTED', 'REJECTED', 'WITHDRAWN',
]

export const computeApplicationStats = (applications: Application[]): ApplicationStats => ({
  total: applications.length,
  byStatus: Object.fromEntries(
    APPLICATION_STATUSES.map(status => [status, applications.filter(a => a.status === status).length]),
  ) as Record<ApplicationStatus, number>,
})
