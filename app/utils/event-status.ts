// Statut d'affichage d'un événement public (à venir / en cours / terminé), dérivé
// des dates et du statut de publication renvoyés par content-services.
// Importer explicitement : `import { getEventDisplayStatus } from '~/utils/event-status'`.

import type { EventItem } from '~/composables/useEventsApi'

export type EventDisplayStatus = 'upcoming' | 'ongoing' | 'completed'

/** Durée supposée d'un événement sans date de fin : une journée. */
const DEFAULT_EVENT_DURATION_MS = 24 * 60 * 60 * 1000

/**
 * - ARCHIVED ou FINISHED : terminé, quelles que soient les dates ;
 * - sinon on compare maintenant à la plage [eventDate, eventEndDate] ;
 *   sans `eventEndDate`, la fin est fixée à eventDate + 24 h.
 */
export const getEventDisplayStatus = (
  event: Pick<EventItem, 'status' | 'eventDate' | 'eventEndDate'>,
  now: Date = new Date(),
): EventDisplayStatus => {
  if (event.status === 'ARCHIVED' || event.status === 'FINISHED') return 'completed'

  const start = new Date(event.eventDate)
  const end = event.eventEndDate
    ? new Date(event.eventEndDate)
    : new Date(start.getTime() + DEFAULT_EVENT_DURATION_MS)

  if (now > end) return 'completed'
  if (now >= start) return 'ongoing'
  return 'upcoming'
}
