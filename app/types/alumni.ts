// Types alumni complémentaires au backend.
//
// La forme de référence d'un alumni est `AlumniItem` (composables/useIdentityApi.ts), miroir
// exact de `AlumniDto` renvoyé par identity-service. Ce fichier ne contient que ce qui
// N'EXISTE PAS encore côté backend et doit être signalé à l'équipe backend.

/**
 * Disponibilité professionnelle d'un alumni — HORS BACKEND.
 *
 * identity-service n'a aucun champ équivalent (le MCD le prévoit : `banck/bd/mdc.md`).
 * À ne pas confondre avec `AlumniItem.isOpenToMentoring` (ouverture au mentorat), qui est
 * une information distincte et, elle, bien stockée.
 */
export type AvailabilityStatus = 'AVAILABLE' | 'EMPLOYED' | 'JOB_SEEKING'
