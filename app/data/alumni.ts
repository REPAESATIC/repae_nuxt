import type { MapCountryData } from '~/composables/useAlumniMap'

// Pays principal (siège)
export const mainCountry = 'ci'

// Jeu de repli INDICATIF (pas des chiffres réels), utilisé quand `GET /alumnis` ne renvoie
// rien : API injoignable ou visiteur anonyme (la route exige un JWT). `useAlumniMap` expose
// alors `isIndicative = true` et la carte affiche la mention « Données indicatives ».
// Ordre de grandeur aligné sur le réseau (~500 alumni, total = 500). Aucun seed de départements
// n'existant dans identity-service, les intitulés restent génériques.
export const alumniData: Record<string, MapCountryData> = {
  ci: {
    id: 'ci',
    country: 'Côte d\'Ivoire',
    mainCity: 'Abidjan',
    alumniCount: 405,
    topSkills: ['Développement Web', 'Réseaux', 'Cybersécurité', 'Cloud Computing', 'Data Science'],
    departments: ['Informatique', 'Télécoms', 'Digital'],
    alumni: [],
  },
  fr: {
    id: 'fr',
    country: 'France',
    mainCity: 'Paris',
    alumniCount: 25,
    topSkills: ['Cloud Computing', 'DevOps', 'Intelligence Artificielle'],
    departments: ['Informatique', 'Télécoms'],
    alumni: [],
  },
  ma: {
    id: 'ma',
    country: 'Maroc',
    mainCity: 'Casablanca',
    alumniCount: 18,
    topSkills: ['Développement Web', 'Réseaux', 'Sécurité'],
    departments: ['Informatique', 'Télécoms'],
    alumni: [],
  },
  sn: {
    id: 'sn',
    country: 'Sénégal',
    mainCity: 'Dakar',
    alumniCount: 14,
    topSkills: ['Télécoms', 'Réseaux', 'Développement Mobile'],
    departments: ['Télécoms', 'Informatique'],
    alumni: [],
  },
  tn: {
    id: 'tn',
    country: 'Tunisie',
    mainCity: 'Tunis',
    alumniCount: 11,
    topSkills: ['Développement Web', 'Réseaux', 'Cloud'],
    departments: ['Informatique', 'Télécoms'],
    alumni: [],
  },
  ca: {
    id: 'ca',
    country: 'Canada',
    mainCity: 'Montréal',
    alumniCount: 10,
    topSkills: ['Intelligence Artificielle', 'Cloud', 'DevOps'],
    departments: ['Informatique'],
    alumni: [],
  },
  be: {
    id: 'be',
    country: 'Belgique',
    mainCity: 'Bruxelles',
    alumniCount: 6,
    topSkills: ['Cybersécurité', 'Réseaux', 'Cloud'],
    departments: ['Informatique', 'Télécoms'],
    alumni: [],
  },
  cm: {
    id: 'cm',
    country: 'Cameroun',
    mainCity: 'Douala',
    alumniCount: 5,
    topSkills: ['Télécoms', 'Réseaux', 'Développement Web'],
    departments: ['Télécoms', 'Informatique'],
    alumni: [],
  },
  us: {
    id: 'us',
    country: 'États-Unis',
    mainCity: 'New York',
    alumniCount: 4,
    topSkills: ['Data Science', 'Cloud', 'Intelligence Artificielle'],
    departments: ['Informatique'],
    alumni: [],
  },
  ch: {
    id: 'ch',
    country: 'Suisse',
    mainCity: 'Genève',
    alumniCount: 2,
    topSkills: ['Cybersécurité', 'Réseaux', 'Cloud'],
    departments: ['Informatique', 'Télécoms'],
    alumni: [],
  },
}
