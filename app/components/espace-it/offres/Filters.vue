<script setup lang="ts">
import type { ExperienceLevel, JobContractType, WorkMode } from '~/types/job'
import { contractTypeConfig } from '~/utils/labels'
import { experienceLevelConfig, workModeConfig } from '~/utils/job-labels'
import { jobOffersList } from '~/data/jobs/job-offers'

export interface JobOfferFilters {
  search: string
  contractType: JobContractType | null
  experienceLevel: ExperienceLevel | null
  workMode: WorkMode | null
  city: string | null
}

const props = defineProps<{
  filters: JobOfferFilters
  totalResults: number
}>()

const emit = defineEmits<{
  (e: 'update:filters', filters: JobOfferFilters): void
  (e: 'reset'): void
}>()

// Liste des villes uniques des offres publiées
const villes = computed(() =>
  [...new Set(jobOffersList.filter(o => o.status === 'PUBLISHED').map(o => o.city))].sort()
)

// Types de contrat proposés pour le filtre
const FILTER_CONTRACT_TYPES: JobContractType[] = ['CDI', 'CDD', 'INTERNSHIP', 'ALTERNATION', 'FREELANCE', 'CONSULTANT']
const typesContrat = FILTER_CONTRACT_TYPES.map(value => ({
  value,
  label: contractTypeConfig[value].label
}))

// Niveaux d'expérience pour le select
const niveauxExperience = (Object.keys(experienceLevelConfig) as ExperienceLevel[]).map(value => ({
  value,
  label: `${experienceLevelConfig[value].label} (${experienceLevelConfig[value].years})`
}))

// Modes de travail pour le filtre
const modesRemote = (Object.keys(workModeConfig) as WorkMode[]).map(value => ({
  value,
  label: workModeConfig[value].label
}))

// Check if any filter is active
const hasActiveFilters = computed(() => {
  return props.filters.search ||
    props.filters.contractType ||
    props.filters.experienceLevel ||
    props.filters.workMode ||
    props.filters.city
})

// Update individual filter
const updateFilter = <K extends keyof JobOfferFilters>(key: K, value: JobOfferFilters[K]) => {
  emit('update:filters', { ...props.filters, [key]: value })
}

// Remove single filter
const removeFilter = (key: keyof JobOfferFilters) => {
  const newFilters = { ...props.filters }
  if (key === 'search') {
    newFilters.search = ''
  } else {
    newFilters[key] = null
  }
  emit('update:filters', newFilters)
}
</script>

<template>
  <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-5">
    <!-- Filters grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      <!-- Search -->
      <div class="lg:col-span-2">
        <label class="block text-xs font-medium font-brand text-repae-gray-600 dark:text-repae-gray-400 mb-1.5">
          Rechercher
        </label>
        <div class="relative">
          <font-awesome-icon
            icon="fa-solid fa-search"
            class="absolute left-3 top-1/2 -translate-y-1/2 text-repae-gray-400"
          />
          <input
            type="text"
            :value="filters.search"
            placeholder="Titre, entreprise, compétence..."
            class="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl text-sm text-repae-gray-900 dark:text-white placeholder-repae-gray-400 focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors"
            @input="updateFilter('search', ($event.target as HTMLInputElement).value)"
          />
        </div>
      </div>

      <!-- Type de contrat -->
      <div>
        <label class="block text-xs font-medium font-brand text-repae-gray-600 dark:text-repae-gray-400 mb-1.5">
          Type de contrat
        </label>
        <select
          :value="filters.contractType || ''"
          class="w-full px-3 py-2.5 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors cursor-pointer appearance-none"
          @change="updateFilter('contractType', ($event.target as HTMLSelectElement).value as JobContractType || null)"
        >
          <option value="">Tous les contrats</option>
          <option v-for="type in typesContrat" :key="type.value" :value="type.value">
            {{ type.label }}
          </option>
        </select>
      </div>

      <!-- Niveau d'expérience -->
      <div>
        <label class="block text-xs font-medium font-brand text-repae-gray-600 dark:text-repae-gray-400 mb-1.5">
          Expérience
        </label>
        <select
          :value="filters.experienceLevel || ''"
          class="w-full px-3 py-2.5 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors cursor-pointer appearance-none"
          @change="updateFilter('experienceLevel', ($event.target as HTMLSelectElement).value as ExperienceLevel || null)"
        >
          <option value="">Tous niveaux</option>
          <option v-for="niveau in niveauxExperience" :key="niveau.value" :value="niveau.value">
            {{ niveau.label }}
          </option>
        </select>
      </div>

      <!-- Ville -->
      <div>
        <label class="block text-xs font-medium font-brand text-repae-gray-600 dark:text-repae-gray-400 mb-1.5">
          Ville
        </label>
        <select
          :value="filters.city || ''"
          class="w-full px-3 py-2.5 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors cursor-pointer appearance-none"
          @change="updateFilter('city', ($event.target as HTMLSelectElement).value || null)"
        >
          <option value="">Toutes les villes</option>
          <option v-for="ville in villes" :key="ville" :value="ville">
            {{ ville }}
          </option>
        </select>
      </div>
    </div>

    <!-- Second row: Remote filter + Results count + Active filters -->
    <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-4">
        <!-- Mode Remote filter (compact) -->
        <div class="flex items-center gap-2">
          <span class="text-xs font-medium font-brand text-repae-gray-600 dark:text-repae-gray-400">
            Mode :
          </span>
          <div class="flex gap-1">
            <button
              :class="[
                'px-3 py-1.5 text-xs font-medium font-brand rounded-lg transition-colors cursor-pointer',
                !filters.workMode
                  ? 'bg-repae-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-600 dark:text-repae-gray-400 hover:bg-gray-200 dark:hover:bg-repae-gray-600'
              ]"
              @click="updateFilter('workMode', null)"
            >
              Tous
            </button>
            <button
              v-for="mode in modesRemote"
              :key="mode.value"
              :class="[
                'px-3 py-1.5 text-xs font-medium font-brand rounded-lg transition-colors cursor-pointer flex items-center gap-1.5',
                filters.workMode === mode.value
                  ? 'bg-repae-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-600 dark:text-repae-gray-400 hover:bg-gray-200 dark:hover:bg-repae-gray-600'
              ]"
              @click="updateFilter('workMode', mode.value)"
            >
              {{ mode.label }}
            </button>
          </div>
        </div>
      </div>

      <!-- Results count -->
      <div class="text-sm text-repae-gray-500 dark:text-repae-gray-400 font-brand">
        <span class="font-semibold text-repae-gray-900 dark:text-white">{{ totalResults }}</span>
        offre(s) trouvée(s)
      </div>
    </div>

    <!-- Active filters -->
    <div v-if="hasActiveFilters" class="mt-4 pt-4 border-t border-gray-100 dark:border-repae-gray-700">
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-xs text-repae-gray-500 dark:text-repae-gray-400 font-brand">
          Filtres actifs :
        </span>

        <!-- Search tag -->
        <span
          v-if="filters.search"
          class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-repae-blue-50 dark:bg-repae-blue-500/10 text-repae-blue-600 dark:text-repae-blue-400 rounded-lg text-xs font-brand"
        >
          <font-awesome-icon icon="fa-solid fa-search" class="text-xs" />
          "{{ filters.search }}"
          <button
            class="hover:text-repae-blue-800 dark:hover:text-repae-blue-300 cursor-pointer"
            @click="removeFilter('search')"
          >
            <font-awesome-icon icon="fa-solid fa-xmark" />
          </button>
        </span>

        <!-- Type contrat tag -->
        <span
          v-if="filters.contractType"
          class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-repae-blue-50 dark:bg-repae-blue-500/10 text-repae-blue-600 dark:text-repae-blue-400 rounded-lg text-xs font-brand"
        >
          <font-awesome-icon icon="fa-solid fa-file-contract" class="text-xs" />
          {{ contractTypeConfig[filters.contractType].label }}
          <button
            class="hover:text-repae-blue-800 dark:hover:text-repae-blue-300 cursor-pointer"
            @click="removeFilter('contractType')"
          >
            <font-awesome-icon icon="fa-solid fa-xmark" />
          </button>
        </span>

        <!-- Expérience tag -->
        <span
          v-if="filters.experienceLevel"
          class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-repae-blue-50 dark:bg-repae-blue-500/10 text-repae-blue-600 dark:text-repae-blue-400 rounded-lg text-xs font-brand"
        >
          <font-awesome-icon icon="fa-solid fa-chart-line" class="text-xs" />
          {{ experienceLevelConfig[filters.experienceLevel].label }}
          <button
            class="hover:text-repae-blue-800 dark:hover:text-repae-blue-300 cursor-pointer"
            @click="removeFilter('experienceLevel')"
          >
            <font-awesome-icon icon="fa-solid fa-xmark" />
          </button>
        </span>

        <!-- Mode remote tag -->
        <span
          v-if="filters.workMode"
          class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-repae-blue-50 dark:bg-repae-blue-500/10 text-repae-blue-600 dark:text-repae-blue-400 rounded-lg text-xs font-brand"
        >
          <font-awesome-icon :icon="workModeConfig[filters.workMode].icon" class="text-xs" />
          {{ workModeConfig[filters.workMode].label }}
          <button
            class="hover:text-repae-blue-800 dark:hover:text-repae-blue-300 cursor-pointer"
            @click="removeFilter('workMode')"
          >
            <font-awesome-icon icon="fa-solid fa-xmark" />
          </button>
        </span>

        <!-- Ville tag -->
        <span
          v-if="filters.city"
          class="inline-flex items-center gap-1.5 px-2.5 py-1 bg-repae-blue-50 dark:bg-repae-blue-500/10 text-repae-blue-600 dark:text-repae-blue-400 rounded-lg text-xs font-brand"
        >
          <font-awesome-icon icon="fa-solid fa-location-dot" class="text-xs" />
          {{ filters.city }}
          <button
            class="hover:text-repae-blue-800 dark:hover:text-repae-blue-300 cursor-pointer"
            @click="removeFilter('city')"
          >
            <font-awesome-icon icon="fa-solid fa-xmark" />
          </button>
        </span>

        <!-- Reset all -->
        <button
          class="text-xs text-repae-gray-500 dark:text-repae-gray-400 hover:text-repae-blue-500 dark:hover:text-repae-blue-400 font-brand cursor-pointer underline"
          @click="emit('reset')"
        >
          Tout effacer
        </button>
      </div>
    </div>
  </div>
</template>
