// Données mock du forum d'entraide professionnelle — aucun backend à ce jour.
// Types : app/types/forum.ts. Auteurs = alumni (UUID a1000000-…, même id que les profils IT).
// `replyCount` = nombre réel de réponses (sous-réponses comprises) présentes dans `forumRepliesMock`.

import type { ForumCategory, ForumReply, ForumReplyNode, ForumStats, ForumTopic } from '~/types/forum'

const FORUM_CREATED_AT = '2024-09-01T08:00:00.000Z'

// Catégories — même forme que `Category` (content-services)
export const forumCategoriesMock: ForumCategory[] = [
  {
    id: 'd3000000-0000-4000-8000-000000000001',
    name: 'Technique',
    slug: 'technique',
    description: 'Développement, architecture, outils et bonnes pratiques.',
    icon: 'fa-solid fa-code',
    hexColor: '#1D4ED8',
    bgHexColor: '#DBEAFE',
    displayOrder: 1,
    createdAt: FORUM_CREATED_AT,
    updatedAt: FORUM_CREATED_AT,
  },
  {
    id: 'd3000000-0000-4000-8000-000000000002',
    name: 'Carrière',
    slug: 'carriere',
    description: 'Évolution professionnelle, entretiens, négociation.',
    icon: 'fa-solid fa-briefcase',
    hexColor: '#7E22CE',
    bgHexColor: '#F3E8FF',
    displayOrder: 2,
    createdAt: FORUM_CREATED_AT,
    updatedAt: FORUM_CREATED_AT,
  },
  {
    id: 'd3000000-0000-4000-8000-000000000003',
    name: 'Freelance',
    slug: 'freelance',
    description: 'Se lancer et travailler en indépendant.',
    icon: 'fa-solid fa-user-tie',
    hexColor: '#15803D',
    bgHexColor: '#DCFCE7',
    displayOrder: 3,
    createdAt: FORUM_CREATED_AT,
    updatedAt: FORUM_CREATED_AT,
  },
  {
    id: 'd3000000-0000-4000-8000-000000000004',
    name: 'Formation',
    slug: 'formation',
    description: 'Certifications, cours et reconversion.',
    icon: 'fa-solid fa-graduation-cap',
    hexColor: '#B45309',
    bgHexColor: '#FEF3C7',
    displayOrder: 4,
    createdAt: FORUM_CREATED_AT,
    updatedAt: FORUM_CREATED_AT,
  },
  {
    id: 'd3000000-0000-4000-8000-000000000005',
    name: 'Autre',
    slug: 'autre',
    description: 'Tout ce qui ne rentre pas ailleurs.',
    icon: 'fa-solid fa-circle-question',
    hexColor: '#374151',
    bgHexColor: '#F3F4F6',
    displayOrder: 5,
    createdAt: FORUM_CREATED_AT,
    updatedAt: FORUM_CREATED_AT,
  },
]

// Sujets
export const forumTopicsMock: ForumTopic[] = [
  {
    id: 'd1000000-0000-4000-8000-000000000001',
    title: 'Comment migrer une application Laravel vers NestJS ?',
    content: 'Je travaille sur un projet de migration d\'une API Laravel vers NestJS. Quels sont les points de vigilance et les bonnes pratiques à suivre ?',
    categoryId: 'd3000000-0000-4000-8000-000000000001',
    authorId: 'a1000000-0000-4000-8000-000000000002',
    author: {
      id: 'a1000000-0000-4000-8000-000000000002',
      firstName: 'Aya',
      lastName: 'Kouassi',
      photoUrl: 'https://i.pravatar.cc/150?u=aya',
      currentPosition: 'Backend Developer',
    },
    tags: ['Laravel', 'NestJS', 'Migration', 'API'],
    viewCount: 124,
    replyCount: 8,
    isResolved: false,
    isPinned: false,
    isLocked: false,
    lastActivityAt: '2024-12-11T20:30:00.000Z',
    createdAt: '2024-12-11T14:30:00.000Z',
    updatedAt: '2024-12-11T14:30:00.000Z',
  },
  {
    id: 'd1000000-0000-4000-8000-000000000002',
    title: 'Négociation salariale : vos conseils ?',
    content: 'J\'ai une offre intéressante mais le salaire proposé est en dessous de mes attentes. Comment bien négocier sans risquer de perdre l\'opportunité ?',
    categoryId: 'd3000000-0000-4000-8000-000000000002',
    authorId: 'a1000000-0000-4000-8000-000000000003',
    author: {
      id: 'a1000000-0000-4000-8000-000000000003',
      firstName: 'Moussa',
      lastName: 'Diallo',
      photoUrl: 'https://i.pravatar.cc/150?u=moussa',
      currentPosition: 'DevOps Engineer',
    },
    tags: ['Négociation', 'Salaire', 'Entretien'],
    viewCount: 256,
    replyCount: 4,
    isResolved: true,
    isPinned: false,
    isLocked: false,
    lastActivityAt: '2024-12-10T13:00:00.000Z',
    createdAt: '2024-12-10T09:15:00.000Z',
    updatedAt: '2024-12-10T09:15:00.000Z',
  },
  {
    id: 'd1000000-0000-4000-8000-000000000003',
    title: 'Démarrer en freelance depuis Abidjan : retours d\'expérience',
    content: 'Je souhaite me lancer en freelance tout en restant à Abidjan. Quelles plateformes utilisez-vous ? Comment gérez-vous les paiements internationaux ?',
    categoryId: 'd3000000-0000-4000-8000-000000000003',
    authorId: 'a1000000-0000-4000-8000-000000000004',
    author: {
      id: 'a1000000-0000-4000-8000-000000000004',
      firstName: 'Fatou',
      lastName: 'Kone',
      photoUrl: 'https://i.pravatar.cc/150?u=fatou',
      currentPosition: 'UI/UX Designer',
    },
    tags: ['Freelance', 'Remote', 'Paiement', 'Abidjan'],
    viewCount: 389,
    replyCount: 5,
    isResolved: false,
    isPinned: false,
    isLocked: false,
    lastActivityAt: '2024-12-09T22:00:00.000Z',
    createdAt: '2024-12-09T16:45:00.000Z',
    updatedAt: '2024-12-09T16:45:00.000Z',
  },
  {
    id: 'd1000000-0000-4000-8000-000000000004',
    title: 'Certification AWS : laquelle choisir pour débuter ?',
    content: 'Je veux me certifier AWS mais je suis perdu entre les différentes certifications. Par laquelle commencer quand on a 2 ans d\'expérience ?',
    categoryId: 'd3000000-0000-4000-8000-000000000004',
    authorId: 'a1000000-0000-4000-8000-000000000005',
    author: {
      id: 'a1000000-0000-4000-8000-000000000005',
      firstName: 'Ibrahim',
      lastName: 'Toure',
      photoUrl: 'https://i.pravatar.cc/150?u=ibrahim',
      currentPosition: 'Full Stack Developer',
    },
    tags: ['AWS', 'Certification', 'Cloud'],
    viewCount: 178,
    replyCount: 2,
    isResolved: true,
    isPinned: false,
    isLocked: false,
    lastActivityAt: '2024-12-08T14:00:00.000Z',
    createdAt: '2024-12-08T11:20:00.000Z',
    updatedAt: '2024-12-08T11:20:00.000Z',
  },
  {
    id: 'd1000000-0000-4000-8000-000000000005',
    title: 'Problème de performance avec React Query et grandes listes',
    content: 'J\'ai une application React avec des listes de +1000 éléments. Même avec React Query et la virtualisation, j\'ai des lags. Des suggestions ?',
    categoryId: 'd3000000-0000-4000-8000-000000000001',
    authorId: 'a1000000-0000-4000-8000-000000000006',
    author: {
      id: 'a1000000-0000-4000-8000-000000000006',
      firstName: 'Sekou',
      lastName: 'Bamba',
      photoUrl: 'https://i.pravatar.cc/150?u=sekou',
      currentPosition: 'Frontend Developer',
    },
    tags: ['React', 'Performance', 'React Query', 'Virtualisation'],
    viewCount: 95,
    replyCount: 0,
    isResolved: false,
    isPinned: false,
    isLocked: false,
    lastActivityAt: '2024-12-07T08:00:00.000Z',
    createdAt: '2024-12-07T08:00:00.000Z',
    updatedAt: '2024-12-07T08:00:00.000Z',
  },
  {
    id: 'd1000000-0000-4000-8000-000000000006',
    title: 'Reconversion vers la data science : par où commencer ?',
    content: 'Après 5 ans en développement web, je souhaite me reconvertir vers la data science. Quelles compétences prioriser ? Quelles formations recommandez-vous ?',
    categoryId: 'd3000000-0000-4000-8000-000000000002',
    authorId: 'a1000000-0000-4000-8000-000000000007',
    author: {
      id: 'a1000000-0000-4000-8000-000000000007',
      firstName: 'Marie',
      lastName: 'Ouattara',
      photoUrl: 'https://i.pravatar.cc/150?u=marie',
      currentPosition: 'Web Developer',
    },
    tags: ['Data Science', 'Reconversion', 'Python', 'Machine Learning'],
    viewCount: 312,
    replyCount: 0,
    isResolved: false,
    isPinned: false,
    isLocked: false,
    lastActivityAt: '2024-12-06T14:10:00.000Z',
    createdAt: '2024-12-06T14:10:00.000Z',
    updatedAt: '2024-12-06T14:10:00.000Z',
  },
]

// Réponses (`parentId` renseigné pour les réponses imbriquées)
export const forumRepliesMock: ForumReply[] = [
  {
    id: 'd2000000-0000-4000-8000-000000000001',
    topicId: 'd1000000-0000-4000-8000-000000000001',
    parentId: null,
    content: `Salut ! J'ai fait cette migration l'année dernière. Voici mes conseils :

1. **Commence par les modèles** : NestJS utilise TypeORM ou Prisma, donc adapte tes modèles Eloquent
2. **Les middlewares** deviennent des Guards et Interceptors dans NestJS
3. **Attention aux validations** : passe de Laravel Validation à class-validator

Le plus dur c'est de changer de mentalité entre les deux frameworks.`,
    authorId: 'a1000000-0000-4000-8000-000000000008',
    author: {
      id: 'a1000000-0000-4000-8000-000000000008',
      firstName: 'Adama',
      lastName: 'Camara',
      photoUrl: 'https://i.pravatar.cc/150?u=adama',
      currentPosition: 'Senior Backend Developer',
    },
    likeCount: 12,
    isBestAnswer: false,
    createdAt: '2024-12-11T15:45:00.000Z',
    updatedAt: '2024-12-11T15:45:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000002',
    topicId: 'd1000000-0000-4000-8000-000000000001',
    parentId: null,
    content: 'Je te conseille aussi de regarder du côté de NestJS-Query si tu as beaucoup de CRUD. Ça simplifie énormément la migration des Controllers Laravel.',
    authorId: 'a1000000-0000-4000-8000-000000000009',
    author: {
      id: 'a1000000-0000-4000-8000-000000000009',
      firstName: 'Aminata',
      lastName: 'Sangare',
      photoUrl: 'https://i.pravatar.cc/150?u=aminata',
      currentPosition: 'Tech Lead',
    },
    likeCount: 5,
    isBestAnswer: false,
    createdAt: '2024-12-11T16:30:00.000Z',
    updatedAt: '2024-12-11T16:30:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000003',
    topicId: 'd1000000-0000-4000-8000-000000000001',
    parentId: null,
    content: 'N\'oublie pas les tests ! PHPUnit vs Jest c\'est un autre monde. Prévois du temps pour réécrire ta suite de tests.',
    authorId: 'a1000000-0000-4000-8000-000000000010',
    author: {
      id: 'a1000000-0000-4000-8000-000000000010',
      firstName: 'Bakary',
      lastName: 'Traore',
      photoUrl: 'https://i.pravatar.cc/150?u=bakary',
      currentPosition: 'QA Engineer',
    },
    likeCount: 8,
    isBestAnswer: false,
    createdAt: '2024-12-11T17:00:00.000Z',
    updatedAt: '2024-12-11T17:00:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000004',
    topicId: 'd1000000-0000-4000-8000-000000000002',
    parentId: null,
    content: `Le secret c'est de toujours donner une fourchette et non un chiffre fixe. Par exemple : "Je recherche entre X et Y selon les avantages proposés".

Aussi, renseigne-toi sur les salaires du marché avant (Glassdoor, discussions avec des collègues).`,
    authorId: 'a1000000-0000-4000-8000-000000000011',
    author: {
      id: 'a1000000-0000-4000-8000-000000000011',
      firstName: 'Fatoumata',
      lastName: 'Coulibaly',
      photoUrl: 'https://i.pravatar.cc/150?u=fatoumata',
      currentPosition: 'HR Manager',
    },
    likeCount: 25,
    isBestAnswer: true,
    createdAt: '2024-12-10T10:00:00.000Z',
    updatedAt: '2024-12-10T10:00:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000005',
    topicId: 'd1000000-0000-4000-8000-000000000002',
    parentId: null,
    content: 'Important : ne jamais donner ton salaire actuel en premier ! Laisse-les faire la première offre. Et n\'hésite pas à négocier les avantages si le salaire est bloqué (télétravail, formation, congés...).',
    authorId: 'a1000000-0000-4000-8000-000000000012',
    author: {
      id: 'a1000000-0000-4000-8000-000000000012',
      firstName: 'Mamadou',
      lastName: 'Diabate',
      photoUrl: 'https://i.pravatar.cc/150?u=mamadou',
      currentPosition: 'Engineering Manager',
    },
    likeCount: 18,
    isBestAnswer: false,
    createdAt: '2024-12-10T11:30:00.000Z',
    updatedAt: '2024-12-10T11:30:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000006',
    topicId: 'd1000000-0000-4000-8000-000000000003',
    parentId: null,
    content: `Pour les plateformes, je recommande :
- **Malt** : très bien pour la France/Europe
- **Upwork** : international mais compétitif
- **Toptal** : si tu passes leur test, les projets sont top

Pour les paiements, Wise (ex-TransferWise) est incontournable depuis Abidjan !`,
    authorId: 'a1000000-0000-4000-8000-000000000013',
    author: {
      id: 'a1000000-0000-4000-8000-000000000013',
      firstName: 'Christelle',
      lastName: 'Yao',
      photoUrl: 'https://i.pravatar.cc/150?u=christelle',
      currentPosition: 'Freelance Developer',
    },
    likeCount: 32,
    isBestAnswer: false,
    createdAt: '2024-12-09T18:00:00.000Z',
    updatedAt: '2024-12-09T18:00:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000007',
    topicId: 'd1000000-0000-4000-8000-000000000003',
    parentId: null,
    content: 'Pense aussi à te créer une présence LinkedIn forte. Beaucoup de mes clients viennent de là. Et n\'oublie pas de te déclarer légalement (statut auto-entrepreneur ou équivalent en CI).',
    authorId: 'a1000000-0000-4000-8000-000000000014',
    author: {
      id: 'a1000000-0000-4000-8000-000000000014',
      firstName: 'Jean-Baptiste',
      lastName: 'Konan',
      photoUrl: 'https://i.pravatar.cc/150?u=jeanbaptiste',
      currentPosition: 'Independent Consultant',
    },
    likeCount: 15,
    isBestAnswer: false,
    createdAt: '2024-12-09T19:30:00.000Z',
    updatedAt: '2024-12-09T19:30:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000008',
    topicId: 'd1000000-0000-4000-8000-000000000004',
    parentId: null,
    content: `Avec 2 ans d'expérience, je te conseille de commencer par **AWS Cloud Practitioner** pour avoir les bases, puis enchaîner avec **AWS Solutions Architect Associate**.

Les ressources : les cours gratuits d'AWS Skill Builder + les labs pratiques sont excellents.`,
    authorId: 'a1000000-0000-4000-8000-000000000015',
    author: {
      id: 'a1000000-0000-4000-8000-000000000015',
      firstName: 'Didier',
      lastName: 'Ake',
      photoUrl: 'https://i.pravatar.cc/150?u=didier',
      currentPosition: 'Cloud Architect',
    },
    likeCount: 20,
    isBestAnswer: true,
    createdAt: '2024-12-08T12:00:00.000Z',
    updatedAt: '2024-12-08T12:00:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000009',
    topicId: 'd1000000-0000-4000-8000-000000000004',
    parentId: null,
    content: 'Le Solutions Architect Associate est vraiment THE certification à avoir. Elle ouvre beaucoup de portes. Compte environ 2-3 mois de préparation si tu bosses déjà.',
    authorId: 'a1000000-0000-4000-8000-000000000016',
    author: {
      id: 'a1000000-0000-4000-8000-000000000016',
      firstName: 'Olivier',
      lastName: 'N\'Guessan',
      photoUrl: 'https://i.pravatar.cc/150?u=olivier',
      currentPosition: 'DevOps Engineer',
    },
    likeCount: 10,
    isBestAnswer: false,
    createdAt: '2024-12-08T14:00:00.000Z',
    updatedAt: '2024-12-08T14:00:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000010',
    topicId: 'd1000000-0000-4000-8000-000000000001',
    parentId: 'd2000000-0000-4000-8000-000000000001',
    content: 'Merci Adama ! Pour TypeORM vs Prisma, tu recommandes lequel pour quelqu\'un qui vient de Laravel ?',
    authorId: 'a1000000-0000-4000-8000-000000000001',
    author: {
      id: 'a1000000-0000-4000-8000-000000000001',
      firstName: 'Aya',
      lastName: 'Kouassi',
      photoUrl: 'https://i.pravatar.cc/150?u=aya',
      currentPosition: 'Full Stack Developer',
    },
    likeCount: 3,
    isBestAnswer: false,
    createdAt: '2024-12-11T18:00:00.000Z',
    updatedAt: '2024-12-11T18:00:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000011',
    topicId: 'd1000000-0000-4000-8000-000000000001',
    parentId: 'd2000000-0000-4000-8000-000000000010',
    content: 'Prisma sans hésiter ! La syntaxe est plus intuitive et le schema.prisma ressemble beaucoup aux migrations Laravel. En plus, le typage TypeScript est automatique.',
    authorId: 'a1000000-0000-4000-8000-000000000008',
    author: {
      id: 'a1000000-0000-4000-8000-000000000008',
      firstName: 'Adama',
      lastName: 'Camara',
      photoUrl: 'https://i.pravatar.cc/150?u=adama',
      currentPosition: 'Senior Backend Developer',
    },
    likeCount: 7,
    isBestAnswer: false,
    createdAt: '2024-12-11T18:30:00.000Z',
    updatedAt: '2024-12-11T18:30:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000012',
    topicId: 'd1000000-0000-4000-8000-000000000001',
    parentId: 'd2000000-0000-4000-8000-000000000011',
    content: 'Je confirme, Prisma c\'est top ! J\'ai fait le switch et je regrette pas.',
    authorId: 'a1000000-0000-4000-8000-000000000009',
    author: {
      id: 'a1000000-0000-4000-8000-000000000009',
      firstName: 'Aminata',
      lastName: 'Sangare',
      photoUrl: 'https://i.pravatar.cc/150?u=aminata',
      currentPosition: 'Tech Lead',
    },
    likeCount: 2,
    isBestAnswer: false,
    createdAt: '2024-12-11T19:00:00.000Z',
    updatedAt: '2024-12-11T19:00:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000013',
    topicId: 'd1000000-0000-4000-8000-000000000001',
    parentId: 'd2000000-0000-4000-8000-000000000001',
    content: 'Pour les Guards NestJS, tu as des ressources à recommander ? J\'ai du mal avec le concept.',
    authorId: 'a1000000-0000-4000-8000-000000000017',
    author: {
      id: 'a1000000-0000-4000-8000-000000000017',
      firstName: 'Sekou',
      lastName: 'Bamba',
      photoUrl: 'https://i.pravatar.cc/150?u=sekou',
      currentPosition: 'Junior Developer',
    },
    likeCount: 1,
    isBestAnswer: false,
    createdAt: '2024-12-11T20:00:00.000Z',
    updatedAt: '2024-12-11T20:00:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000014',
    topicId: 'd1000000-0000-4000-8000-000000000001',
    parentId: 'd2000000-0000-4000-8000-000000000013',
    content: `La doc officielle NestJS est excellente pour les Guards : https://docs.nestjs.com/guards
Et regarde aussi les vidéos de Fireship sur YouTube !`,
    authorId: 'a1000000-0000-4000-8000-000000000008',
    author: {
      id: 'a1000000-0000-4000-8000-000000000008',
      firstName: 'Adama',
      lastName: 'Camara',
      photoUrl: 'https://i.pravatar.cc/150?u=adama',
      currentPosition: 'Senior Backend Developer',
    },
    likeCount: 4,
    isBestAnswer: false,
    createdAt: '2024-12-11T20:30:00.000Z',
    updatedAt: '2024-12-11T20:30:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000015',
    topicId: 'd1000000-0000-4000-8000-000000000002',
    parentId: 'd2000000-0000-4000-8000-000000000004',
    content: 'Très bon conseil ! Et pour la recherche des salaires du marché, vous conseillez quoi comme source fiable en Côte d\'Ivoire ?',
    authorId: 'a1000000-0000-4000-8000-000000000018',
    author: {
      id: 'a1000000-0000-4000-8000-000000000018',
      firstName: 'Ibrahim',
      lastName: 'Toure',
      photoUrl: 'https://i.pravatar.cc/150?u=ibrahim',
      currentPosition: 'Software Engineer',
    },
    likeCount: 5,
    isBestAnswer: false,
    createdAt: '2024-12-10T12:00:00.000Z',
    updatedAt: '2024-12-10T12:00:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000016',
    topicId: 'd1000000-0000-4000-8000-000000000002',
    parentId: 'd2000000-0000-4000-8000-000000000015',
    content: 'Pour la CI, je recommande de rejoindre les groupes LinkedIn et Telegram des devs ivoiriens. Les discussions y sont franches sur les salaires. Sinon, les cabinets comme Afrique RH publient parfois des études.',
    authorId: 'a1000000-0000-4000-8000-000000000011',
    author: {
      id: 'a1000000-0000-4000-8000-000000000011',
      firstName: 'Fatoumata',
      lastName: 'Coulibaly',
      photoUrl: 'https://i.pravatar.cc/150?u=fatoumata',
      currentPosition: 'HR Manager',
    },
    likeCount: 12,
    isBestAnswer: false,
    createdAt: '2024-12-10T13:00:00.000Z',
    updatedAt: '2024-12-10T13:00:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000017',
    topicId: 'd1000000-0000-4000-8000-000000000003',
    parentId: 'd2000000-0000-4000-8000-000000000006',
    content: 'Wise fonctionne bien depuis Abidjan ? J\'ai entendu dire qu\'il y avait des problèmes de vérification.',
    authorId: 'a1000000-0000-4000-8000-000000000019',
    author: {
      id: 'a1000000-0000-4000-8000-000000000019',
      firstName: 'Mariam',
      lastName: 'Kone',
      photoUrl: 'https://i.pravatar.cc/150?u=mariam',
      currentPosition: 'Frontend Developer',
    },
    likeCount: 3,
    isBestAnswer: false,
    createdAt: '2024-12-09T20:00:00.000Z',
    updatedAt: '2024-12-09T20:00:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000018',
    topicId: 'd1000000-0000-4000-8000-000000000003',
    parentId: 'd2000000-0000-4000-8000-000000000017',
    content: 'Oui ça marche ! La vérification peut prendre 2-3 jours mais après c\'est fluide. J\'utilise la carte virtuelle pour mes achats en ligne aussi.',
    authorId: 'a1000000-0000-4000-8000-000000000013',
    author: {
      id: 'a1000000-0000-4000-8000-000000000013',
      firstName: 'Christelle',
      lastName: 'Yao',
      photoUrl: 'https://i.pravatar.cc/150?u=christelle',
      currentPosition: 'Freelance Developer',
    },
    likeCount: 6,
    isBestAnswer: false,
    createdAt: '2024-12-09T21:00:00.000Z',
    updatedAt: '2024-12-09T21:00:00.000Z',
  },
  {
    id: 'd2000000-0000-4000-8000-000000000019',
    topicId: 'd1000000-0000-4000-8000-000000000003',
    parentId: 'd2000000-0000-4000-8000-000000000018',
    content: 'Super, merci pour le retour ! Je vais me lancer alors.',
    authorId: 'a1000000-0000-4000-8000-000000000019',
    author: {
      id: 'a1000000-0000-4000-8000-000000000019',
      firstName: 'Mariam',
      lastName: 'Kone',
      photoUrl: 'https://i.pravatar.cc/150?u=mariam',
      currentPosition: 'Frontend Developer',
    },
    likeCount: 1,
    isBestAnswer: false,
    createdAt: '2024-12-09T22:00:00.000Z',
    updatedAt: '2024-12-09T22:00:00.000Z',
  },
]

// ─── Fonctions utilitaires ─────────────────────────────────────────────────────

export const getForumCategoryById = (id: string): ForumCategory | undefined => {
  return forumCategoriesMock.find(c => c.id === id)
}

export const getForumTopicById = (id: string): ForumTopic | undefined => {
  return forumTopicsMock.find(t => t.id === id)
}

/** Sujets les plus récents. */
export const getRecentForumTopics = (limit: number = 5): ForumTopic[] => {
  return forumTopicsMock
    .slice()
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit)
}

/** Sujets les plus populaires (par nombre de réponses). */
export const getPopularForumTopics = (limit: number = 5): ForumTopic[] => {
  return forumTopicsMock
    .slice()
    .sort((a, b) => b.replyCount - a.replyCount)
    .slice(0, limit)
}

export const getForumStats = (): ForumStats => {
  return {
    totalTopics: forumTopicsMock.length,
    resolvedTopics: forumTopicsMock.filter(t => t.isResolved).length,
    totalReplies: forumTopicsMock.reduce((sum, t) => sum + t.replyCount, 0),
    totalViews: forumTopicsMock.reduce((sum, t) => sum + t.viewCount, 0),
  }
}

// Tri : meilleure réponse en premier, puis par nombre de « j'aime »
const compareReplies = (a: ForumReply, b: ForumReply): number => {
  if (a.isBestAnswer !== b.isBestAnswer) return a.isBestAnswer ? -1 : 1
  return b.likeCount - a.likeCount
}

/** Arbre des réponses d'un sujet (réponses imbriquées via `parentId`). */
export const getForumReplyTree = (topicId: string): ForumReplyNode[] => {
  const topicReplies = forumRepliesMock.filter(r => r.topicId === topicId)

  const nodes = new Map<string, ForumReplyNode>()
  topicReplies.forEach(r => nodes.set(r.id, { ...r, replies: [] }))

  const roots: ForumReplyNode[] = []
  topicReplies.forEach(r => {
    const node = nodes.get(r.id)!
    const parent = r.parentId ? nodes.get(r.parentId) : undefined
    if (parent) parent.replies.push(node)
    else if (!r.parentId) roots.push(node)
  })

  const sortTree = (list: ForumReplyNode[]): ForumReplyNode[] =>
    list.sort(compareReplies).map(n => ({ ...n, replies: sortTree(n.replies) }))

  return sortTree(roots)
}

/** Réponses de premier niveau d'un sujet (version plate). */
export const getTopLevelForumReplies = (topicId: string): ForumReply[] => {
  return forumRepliesMock
    .filter(r => r.topicId === topicId && !r.parentId)
    .sort(compareReplies)
}
