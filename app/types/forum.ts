// Forum d'entraide entre alumni — AUCUN backend à ce jour.
//
// Modèle calqué sur les conventions de identity-service / content-services et sur le MCD
// (`CategorieForum`, `SujetForum`, `ReponseForum`, banck/bd/mdc.md) :
// camelCase anglais, `id` UUID, dates ISO 8601, `createdAt`/`updatedAt`, booléens `isXxx`, FK `xxxId`.
// Champs facultatifs : `?: T | null` — tester par valeur, jamais `!== undefined`.

import type { AlumniItem } from '~/composables/useIdentityApi'

/** Catégorie de forum — même forme que `Category` (content-services) + icône et ordre d'affichage. */
export interface ForumCategory {
  id: string
  name: string
  slug: string
  description?: string | null
  icon: string
  hexColor: string
  bgHexColor: string
  displayOrder: number
  createdAt: string
  updatedAt: string
}

/**
 * Auteur d'un sujet ou d'une réponse : un alumni (identity-service).
 * `currentPosition` n'existe pas dans `Alumni` : il se déduit de l'expérience en cours.
 */
export type ForumAuthor = Pick<AlumniItem, 'id' | 'firstName' | 'lastName'> & {
  photoUrl?: string | null
  currentPosition?: string | null
}

/** Sujet de discussion (question). */
export interface ForumTopic {
  id: string
  title: string
  content: string
  categoryId: string
  category?: ForumCategory | null
  authorId: string
  author: ForumAuthor
  tags: string[]
  viewCount: number
  /** Nombre total de réponses, sous-réponses comprises. */
  replyCount: number
  isResolved: boolean
  isPinned: boolean
  isLocked: boolean
  lastActivityAt: string
  createdAt: string
  updatedAt: string
}

/** Réponse à un sujet ; `parentId` renseigné pour une réponse imbriquée. */
export interface ForumReply {
  id: string
  topicId: string
  parentId?: string | null
  content: string
  authorId: string
  author: ForumAuthor
  likeCount: number
  isBestAnswer: boolean
  createdAt: string
  updatedAt: string
}

/** Réponse avec ses sous-réponses (arbre construit côté client). */
export interface ForumReplyNode extends ForumReply {
  replies: ForumReplyNode[]
}

export interface ForumStats {
  totalTopics: number
  resolvedTopics: number
  totalReplies: number
  totalViews: number
}
