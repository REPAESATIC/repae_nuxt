<script setup lang="ts">
import type { EventItem } from '~/composables/useEventsApi'
import type { CategoryItem } from '~/composables/useNewsApi'

definePageMeta({
  layout: 'admin',
})

const { fetchEventsList, deleteEvent } = useEventsApi()
const { fetchCategories } = useNewsApi()
const { handleAuthError } = useAdminAuth()
const toast = useToast()

// State
const events = ref<EventItem[]>([])
const categories = ref<CategoryItem[]>([])
const total = ref(0)
const page = ref(1)
const limit = ref(20)
const loading = ref(true)
const searchQuery = ref('')
const categoryFilter = ref('')

// Computed
const totalPages = computed(() => Math.ceil(total.value / limit.value))

// Fetch data
const loadEvents = async () => {
  loading.value = true
  try {
    const result = await fetchEventsList({
      search: searchQuery.value || undefined,
      categoryId: categoryFilter.value || undefined,
      page: page.value,
      limit: limit.value,
    })
    events.value = result.data
    total.value = result.total
  } catch (e: any) {
    toast.error('Erreur de chargement', e?.data?.message || 'Impossible de charger les événements.')
  } finally {
    loading.value = false
  }
}

const loadCategories = async () => {
  try {
    const result = await fetchCategories()
    categories.value = result.data
  } catch {
    // silently fail - categories are non-critical for the list
  }
}

// Watchers
watch([searchQuery, categoryFilter], () => {
  page.value = 1
  loadEvents()
})

watch(page, () => loadEvents())

// Init
onMounted(() => {
  loadEvents()
  loadCategories()
})

// Suppression : le serveur ne l'autorise qu'en brouillon ou archivé.
const eventToDelete = ref<EventItem | null>(null)
const deleting = ref(false)

const isDeletable = (status: string) => status === 'DRAFT' || status === 'ARCHIVED'

const askDelete = (item: EventItem) => {
  eventToDelete.value = item
}

const confirmDelete = async () => {
  const item = eventToDelete.value
  if (!item) return

  deleting.value = true
  try {
    await deleteEvent(item.id)
    toast.success('Événement supprimé', `« ${item.title} » a été supprimé.`)
    eventToDelete.value = null

    // Si la page devient vide après suppression, on recule d'une page
    if (events.value.length === 1 && page.value > 1) {
      page.value -= 1
    } else {
      await loadEvents()
    }
  } catch (e: any) {
    if (handleAuthError(e)) return
    toast.error('Suppression impossible', apiErrorMessage(e, 'Impossible de supprimer l\'événement.'))
  } finally {
    deleting.value = false
  }
}

// Helpers
const getCategoryName = (categoryId: string) => {
  return categories.value.find(c => c.id === categoryId)?.name || '-'
}

const statusConfig: Record<string, { label: string; class: string }> = {
  DRAFT: { label: 'Brouillon', class: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/15 dark:text-yellow-400' },
  PUBLISHED: { label: 'Publié', class: 'bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400' },
  ARCHIVED: { label: 'Archivé', class: 'bg-gray-100 text-gray-600 dark:bg-gray-500/15 dark:text-gray-400' },
  FINISHED: { label: 'Terminé', class: 'bg-gray-100 text-gray-600 dark:bg-gray-500/15 dark:text-gray-400' },
}

const locationTypeConfig: Record<string, { label: string; icon: string; class: string }> = {
  PHYSICAL: { label: 'Présentiel', icon: 'fa-solid fa-location-dot', class: 'text-blue-600 dark:text-blue-400' },
  ONLINE: { label: 'En ligne', icon: 'fa-solid fa-globe', class: 'text-emerald-600 dark:text-emerald-400' },
}

const formatEventDate = (date: string) => {
  return new Date(date).toLocaleDateString('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>

<template>
  <div>
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <h2 class="text-xl font-bold font-brand text-repae-gray-900 dark:text-white">
          Événements
        </h2>
        <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400 mt-1">
          {{ total }} événement{{ total > 1 ? 's' : '' }} au total
        </p>
      </div>
      <NuxtLink
        to="/admin/evenements/creer"
        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-repae-blue-500 hover:bg-repae-blue-600 text-white font-semibold font-brand text-sm transition-colors cursor-pointer"
      >
        <font-awesome-icon icon="fa-solid fa-plus" />
        Nouvel événement
      </NuxtLink>
    </div>

    <!-- Filters -->
    <div class="flex flex-col sm:flex-row gap-3 mb-6">
      <!-- Search -->
      <div class="relative flex-1">
        <font-awesome-icon
          icon="fa-solid fa-search"
          class="absolute left-3 top-1/2 -translate-y-1/2 text-repae-gray-400 text-sm"
        />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Rechercher un événement..."
          class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-repae-gray-800 border border-gray-200 dark:border-repae-gray-700 text-sm text-repae-gray-900 dark:text-white placeholder:text-repae-gray-400 focus:outline-none focus:ring-2 focus:ring-repae-blue-500/30 focus:border-repae-blue-500 transition-all"
        />
      </div>

      <!-- Category filter -->
      <select
        v-model="categoryFilter"
        class="px-4 py-2.5 rounded-xl bg-white dark:bg-repae-gray-800 border border-gray-200 dark:border-repae-gray-700 text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-repae-blue-500/30 focus:border-repae-blue-500 cursor-pointer"
      >
        <option value="">Toutes les catégories</option>
        <option v-for="cat in categories" :key="cat.id" :value="cat.id">
          {{ cat.name }}
        </option>
      </select>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="flex items-center justify-center py-20">
      <font-awesome-icon icon="fa-solid fa-spinner" class="text-repae-blue-500 text-2xl animate-spin" />
    </div>

    <!-- Empty state -->
    <div
      v-else-if="events.length === 0"
      class="text-center py-20 bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700"
    >
      <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-repae-blue-100 dark:bg-repae-blue-500/15 flex items-center justify-center">
        <font-awesome-icon icon="fa-solid fa-calendar-alt" class="text-repae-blue-500 text-2xl" />
      </div>
      <h3 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-2">
        Aucun événement
      </h3>
      <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400 mb-6">
        {{ searchQuery || categoryFilter ? 'Aucun résultat pour ces filtres.' : 'Commencez par créer votre premier événement.' }}
      </p>
      <NuxtLink
        v-if="!searchQuery && !categoryFilter"
        to="/admin/evenements/creer"
        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-repae-blue-500 hover:bg-repae-blue-600 text-white font-semibold font-brand text-sm transition-colors cursor-pointer"
      >
        <font-awesome-icon icon="fa-solid fa-plus" />
        Créer un événement
      </NuxtLink>
    </div>

    <!-- Table -->
    <div v-else class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200 dark:border-repae-gray-700">
              <th class="text-left px-6 py-4 text-xs font-semibold font-brand text-repae-gray-500 dark:text-repae-gray-400 uppercase tracking-wider">
                Événement
              </th>
              <th class="text-left px-6 py-4 text-xs font-semibold font-brand text-repae-gray-500 dark:text-repae-gray-400 uppercase tracking-wider hidden md:table-cell">
                Catégorie
              </th>
              <th class="text-left px-6 py-4 text-xs font-semibold font-brand text-repae-gray-500 dark:text-repae-gray-400 uppercase tracking-wider hidden sm:table-cell">
                Statut
              </th>
              <th class="text-left px-6 py-4 text-xs font-semibold font-brand text-repae-gray-500 dark:text-repae-gray-400 uppercase tracking-wider hidden lg:table-cell">
                Date
              </th>
              <th class="text-left px-6 py-4 text-xs font-semibold font-brand text-repae-gray-500 dark:text-repae-gray-400 uppercase tracking-wider hidden lg:table-cell">
                Lieu
              </th>
              <th class="px-6 py-4" />
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-repae-gray-700/50">
            <tr
              v-for="item in events"
              :key="item.id"
              class="hover:bg-gray-50 dark:hover:bg-repae-gray-700/30 transition-colors"
            >
              <!-- Title + image -->
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div
                    v-if="item.imageUrl"
                    class="w-12 h-12 rounded-lg bg-cover bg-center shrink-0 hidden sm:block"
                    :style="{ backgroundImage: `url(${item.imageUrl})` }"
                  />
                  <div
                    v-else
                    class="w-12 h-12 rounded-lg bg-repae-blue-100 dark:bg-repae-blue-500/15 items-center justify-center shrink-0 hidden sm:flex"
                  >
                    <font-awesome-icon icon="fa-solid fa-calendar-alt" class="text-repae-blue-500 text-sm" />
                  </div>
                  <div class="min-w-0">
                    <p class="text-sm font-semibold font-brand text-repae-gray-900 dark:text-white truncate max-w-xs">
                      {{ item.title }}
                    </p>
                    <p v-if="item.isFeatured" class="text-xs text-amber-500 font-medium mt-0.5">
                      <font-awesome-icon icon="fa-solid fa-star" class="mr-1" />
                      À la une
                    </p>
                  </div>
                </div>
              </td>

              <!-- Category -->
              <td class="px-6 py-4 hidden md:table-cell">
                <span class="text-sm text-repae-gray-600 dark:text-repae-gray-300">
                  {{ getCategoryName(item.categoryId) }}
                </span>
              </td>

              <!-- Status -->
              <td class="px-6 py-4 hidden sm:table-cell">
                <span
                  :class="[
                    'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold',
                    statusConfig[item.status]?.class || ''
                  ]"
                >
                  {{ statusConfig[item.status]?.label || item.status }}
                </span>
              </td>

              <!-- Event date -->
              <td class="px-6 py-4 hidden lg:table-cell">
                <span class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
                  {{ formatEventDate(item.eventDate) }}
                </span>
              </td>

              <!-- Location -->
              <td class="px-6 py-4 hidden lg:table-cell">
                <div class="flex items-center gap-1.5">
                  <font-awesome-icon
                    :icon="locationTypeConfig[item.location.type]?.icon || 'fa-solid fa-location-dot'"
                    :class="['text-xs', locationTypeConfig[item.location.type]?.class || '']"
                  />
                  <span class="text-sm text-repae-gray-600 dark:text-repae-gray-300 truncate max-w-[150px]">
                    {{ item.location.locationName || locationTypeConfig[item.location.type]?.label || '-' }}
                  </span>
                </div>
              </td>

              <!-- Actions -->
              <td class="px-6 py-4 text-right whitespace-nowrap">
                <NuxtLink
                  :to="`/admin/evenements/${item.id}`"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-repae-blue-600 dark:text-repae-blue-400 hover:bg-repae-blue-50 dark:hover:bg-repae-blue-500/10 transition-colors cursor-pointer"
                >
                  <font-awesome-icon icon="fa-solid fa-pen" />
                  Modifier
                </NuxtLink>
                <button
                  v-if="isDeletable(item.status)"
                  type="button"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors cursor-pointer"
                  title="Supprimer l'événement"
                  @click="askDelete(item)"
                >
                  <font-awesome-icon icon="fa-solid fa-trash" />
                  Supprimer
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <UiPagination v-model:page="page" :total-pages="totalPages" />
    </div>

    <!-- Confirmation de suppression -->
    <UiConfirmModal
      :open="eventToDelete !== null"
      :loading="deleting"
      title="Supprimer cet événement ?"
      :message="eventToDelete ? `« ${eventToDelete.title} » sera définitivement supprimé, ainsi que son image. Cette action est irréversible.` : ''"
      confirm-label="Supprimer"
      @confirm="confirmDelete"
      @cancel="eventToDelete = null"
    />
  </div>
</template>
