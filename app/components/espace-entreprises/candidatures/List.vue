<script setup lang="ts">
import type { Application, ApplicationStats, ApplicationStatus } from '~/types/job'
import { RECRUITER_APPLICATION_STATUSES, recruiterApplicationStatusConfig } from '~/utils/job-labels'

const props = defineProps<{
  candidatures: Application[]
  stats: ApplicationStats
}>()

const emit = defineEmits<{
  (e: 'view', candidature: Application): void
  (e: 'update-status', id: string, status: ApplicationStatus): void
}>()

// Filters
const selectedStatus = ref<ApplicationStatus | 'all'>('all')
const sortBy = ref<'date' | 'name'>('date')
const sortOrder = ref<'asc' | 'desc'>('desc')
const searchQuery = ref('')

// Status tabs
const statusTabs = computed<{ value: ApplicationStatus | 'all'; label: string; count: number }[]>(() => [
  { value: 'all', label: 'Toutes', count: props.stats.total },
  ...RECRUITER_APPLICATION_STATUSES.map(status => ({
    value: status,
    label: recruiterApplicationStatusConfig[status].pluralLabel,
    count: props.stats.byStatus[status]
  }))
])

// Filtered and sorted candidatures
const filteredCandidatures = computed(() => {
  let result = [...props.candidatures]

  // Filter by status
  if (selectedStatus.value !== 'all') {
    result = result.filter(c => c.status === selectedStatus.value)
  }

  // Filter by search
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(c =>
      c.candidate.firstName.toLowerCase().includes(query) ||
      c.candidate.lastName.toLowerCase().includes(query) ||
      (c.candidate.currentPosition ?? '').toLowerCase().includes(query) ||
      (c.candidate.skills ?? []).some(skill => skill.name.toLowerCase().includes(query))
    )
  }

  // Sort
  result.sort((a, b) => {
    if (sortBy.value === 'date') {
      const dateA = new Date(a.createdAt).getTime()
      const dateB = new Date(b.createdAt).getTime()
      return sortOrder.value === 'desc' ? dateB - dateA : dateA - dateB
    } else {
      const nameA = `${a.candidate.lastName} ${a.candidate.firstName}`.toLowerCase()
      const nameB = `${b.candidate.lastName} ${b.candidate.firstName}`.toLowerCase()
      return sortOrder.value === 'desc'
        ? nameB.localeCompare(nameA)
        : nameA.localeCompare(nameB)
    }
  })

  return result
})

const toggleSortOrder = () => {
  sortOrder.value = sortOrder.value === 'desc' ? 'asc' : 'desc'
}

const handleView = (candidature: Application) => {
  emit('view', candidature)
}

const handleUpdateStatus = (id: string, status: ApplicationStatus) => {
  emit('update-status', id, status)
}
</script>

<template>
  <div class="space-y-6">
    <!-- Filters bar -->
    <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-4 space-y-4">
      <!-- Status tabs -->
      <div class="flex items-center gap-2 overflow-x-auto pb-2">
        <button
          v-for="tab in statusTabs"
          :key="tab.value"
          type="button"
          :class="[
            'px-4 py-2 rounded-lg text-sm font-medium font-brand whitespace-nowrap transition-colors cursor-pointer',
            selectedStatus === tab.value
              ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
              : 'text-repae-gray-500 dark:text-repae-gray-400 hover:bg-gray-100 dark:hover:bg-repae-gray-700'
          ]"
          @click="selectedStatus = tab.value"
        >
          {{ tab.label }}
          <span
            :class="[
              'ml-1.5 px-1.5 py-0.5 rounded-full text-xs',
              selectedStatus === tab.value
                ? 'bg-emerald-500 text-white'
                : 'bg-gray-200 dark:bg-repae-gray-700 text-repae-gray-600 dark:text-repae-gray-400'
            ]"
          >
            {{ tab.count }}
          </span>
        </button>
      </div>

      <!-- Search and sort -->
      <div class="flex flex-col sm:flex-row gap-4">
        <!-- Search -->
        <div class="flex-1 relative">
          <font-awesome-icon
            icon="fa-solid fa-search"
            class="absolute left-3 top-1/2 -translate-y-1/2 text-repae-gray-400"
          />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Rechercher un candidat..."
            class="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-lg text-sm text-repae-gray-900 dark:text-white placeholder-repae-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
          />
        </div>

        <!-- Sort -->
        <div class="flex items-center gap-2">
          <select
            v-model="sortBy"
            class="px-3 py-2 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-lg text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 cursor-pointer"
          >
            <option value="date">Trier par date</option>
            <option value="name">Trier par nom</option>
          </select>

          <button
            type="button"
            class="p-2 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-lg text-repae-gray-500 hover:text-repae-gray-700 dark:hover:text-repae-gray-300 transition-colors cursor-pointer"
            :title="sortOrder === 'desc' ? 'Ordre décroissant' : 'Ordre croissant'"
            @click="toggleSortOrder"
          >
            <font-awesome-icon
              :icon="sortOrder === 'desc' ? 'fa-solid fa-sort-amount-down' : 'fa-solid fa-sort-amount-up'"
            />
          </button>
        </div>
      </div>
    </div>

    <!-- Results count -->
    <div class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
      {{ filteredCandidatures.length }} candidature{{ filteredCandidatures.length > 1 ? 's' : '' }}
      <span v-if="selectedStatus !== 'all'">
        - Filtre : {{ recruiterApplicationStatusConfig[selectedStatus].label }}
      </span>
    </div>

    <!-- Candidatures list -->
    <div v-if="filteredCandidatures.length > 0" class="space-y-4">
      <EspaceEntreprisesCandidaturesCard
        v-for="candidature in filteredCandidatures"
        :key="candidature.id"
        :candidature="candidature"
        @view="handleView"
        @update-status="handleUpdateStatus"
      />
    </div>

    <!-- Empty state -->
    <div
      v-else
      class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-12 text-center"
    >
      <div class="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-repae-gray-700 rounded-full flex items-center justify-center">
        <font-awesome-icon icon="fa-solid fa-inbox" class="text-2xl text-repae-gray-400" />
      </div>
      <h3 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-2">
        Aucune candidature
      </h3>
      <p class="text-repae-gray-500 dark:text-repae-gray-400">
        <template v-if="searchQuery">
          Aucun résultat pour "{{ searchQuery }}"
        </template>
        <template v-else-if="selectedStatus !== 'all'">
          Aucune candidature avec le statut "{{ recruiterApplicationStatusConfig[selectedStatus].label }}"
        </template>
        <template v-else>
          Cette offre n'a pas encore reçu de candidature
        </template>
      </p>
    </div>
  </div>
</template>
