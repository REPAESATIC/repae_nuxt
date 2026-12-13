<script setup lang="ts">
import type { Application, ApplicationStatus } from '~/types/job'
import { computeApplicationStats, getCompanyApplications } from '~/data/jobs/applications'
import { getJobOfferById } from '~/data/jobs/job-offers'
import { currentCompany } from '~/data/espace-entreprises/current-entreprise'
import {
  RECRUITER_APPLICATION_STATUSES,
  candidateFullName,
  getJobOfferKind,
  jobOfferKindConfig,
  recruiterApplicationStatusConfig
} from '~/utils/job-labels'

type JobOfferKind = keyof typeof jobOfferKindConfig

definePageMeta({
  layout: 'espace-entreprises',
  middleware: ['auth-entreprise']
})

useHead({
  title: 'Toutes les candidatures | REPAE'
})

const companyApplications = getCompanyApplications(currentCompany.id)

// Filters
const searchQuery = ref('')
const selectedStatus = ref<ApplicationStatus | 'all'>('all')
const selectedKind = ref<JobOfferKind | 'all'>('all')
const sortBy = ref<'date' | 'status'>('date')
const sortOrder = ref<'asc' | 'desc'>('desc')

/** Libellés (pluriel) du filtre par type d'offre. */
const kindFilterLabels: Record<JobOfferKind, string> = {
  JOB: 'Offres d\'emploi',
  INTERNSHIP: 'Stages'
}

const kindOptions = (Object.keys(jobOfferKindConfig) as JobOfferKind[]).map(value => ({
  value,
  label: kindFilterLabels[value]
}))

// Offre (ou stage) liée à la candidature
const offerOf = (candidature: Application) =>
  candidature.jobOffer ?? getJobOfferById(candidature.jobOfferId) ?? null

const getOfferTitle = (candidature: Application): string =>
  offerOf(candidature)?.title || 'Offre inconnue'

const kindOf = (candidature: Application): JobOfferKind => {
  const offer = offerOf(candidature)
  return offer ? getJobOfferKind(offer) : 'JOB'
}

// Filtered and sorted candidatures
const filteredCandidatures = computed(() => {
  let result = [...companyApplications]

  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(c =>
      c.candidate.firstName.toLowerCase().includes(query) ||
      c.candidate.lastName.toLowerCase().includes(query) ||
      (c.candidate.skills ?? []).some(skill => skill.name.toLowerCase().includes(query)) ||
      getOfferTitle(c).toLowerCase().includes(query)
    )
  }

  // Status filter
  if (selectedStatus.value !== 'all') {
    result = result.filter(c => c.status === selectedStatus.value)
  }

  // Kind filter (emploi / stage)
  if (selectedKind.value !== 'all') {
    result = result.filter(c => kindOf(c) === selectedKind.value)
  }

  // Sort
  result.sort((a, b) => {
    let comparison = 0
    if (sortBy.value === 'date') {
      comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    } else {
      comparison = RECRUITER_APPLICATION_STATUSES.indexOf(a.status) - RECRUITER_APPLICATION_STATUSES.indexOf(b.status)
    }
    return sortOrder.value === 'asc' ? comparison : -comparison
  })

  return result
})

// Stats
const stats = computed(() => computeApplicationStats(companyApplications))

const hasActiveFilters = computed(() =>
  !!searchQuery.value || selectedStatus.value !== 'all' || selectedKind.value !== 'all'
)

const resetFilters = () => {
  searchQuery.value = ''
  selectedStatus.value = 'all'
  selectedKind.value = 'all'
}

const toggleSortOrder = () => {
  sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
}
</script>

<template>
  <div class="max-w-7xl mx-auto">
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-2xl md:text-3xl font-bold font-brand text-repae-gray-900 dark:text-white mb-2">
        Toutes les candidatures
      </h1>
      <p class="text-repae-gray-500 dark:text-repae-gray-400">
        Gérez l'ensemble des candidatures reçues pour vos offres d'emploi et de stage
      </p>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
      <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-gray-100 dark:bg-repae-gray-700 rounded-lg flex items-center justify-center">
            <font-awesome-icon icon="fa-solid fa-inbox" class="text-repae-gray-500" />
          </div>
          <div>
            <p class="text-2xl font-bold text-repae-gray-900 dark:text-white">{{ stats.total }}</p>
            <p class="text-xs text-repae-gray-500 dark:text-repae-gray-400">Total</p>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-blue-100 dark:bg-blue-500/20 rounded-lg flex items-center justify-center">
            <font-awesome-icon icon="fa-solid fa-envelope" class="text-blue-500" />
          </div>
          <div>
            <p class="text-2xl font-bold text-repae-gray-900 dark:text-white">{{ stats.byStatus.SUBMITTED }}</p>
            <p class="text-xs text-repae-gray-500 dark:text-repae-gray-400">Nouvelles</p>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-orange-100 dark:bg-orange-500/20 rounded-lg flex items-center justify-center">
            <font-awesome-icon icon="fa-solid fa-clock" class="text-orange-500" />
          </div>
          <div>
            <p class="text-2xl font-bold text-repae-gray-900 dark:text-white">{{ stats.byStatus.IN_REVIEW }}</p>
            <p class="text-xs text-repae-gray-500 dark:text-repae-gray-400">En cours</p>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-emerald-100 dark:bg-emerald-500/20 rounded-lg flex items-center justify-center">
            <font-awesome-icon icon="fa-solid fa-check-circle" class="text-emerald-500" />
          </div>
          <div>
            <p class="text-2xl font-bold text-repae-gray-900 dark:text-white">{{ stats.byStatus.ACCEPTED }}</p>
            <p class="text-xs text-repae-gray-500 dark:text-repae-gray-400">Acceptées</p>
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-4">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-red-100 dark:bg-red-500/20 rounded-lg flex items-center justify-center">
            <font-awesome-icon icon="fa-solid fa-times-circle" class="text-red-500" />
          </div>
          <div>
            <p class="text-2xl font-bold text-repae-gray-900 dark:text-white">{{ stats.byStatus.REJECTED }}</p>
            <p class="text-xs text-repae-gray-500 dark:text-repae-gray-400">Refusées</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-4 mb-6">
      <div class="flex flex-col md:flex-row gap-4">
        <!-- Search -->
        <div class="flex-1 relative">
          <font-awesome-icon
            icon="fa-solid fa-search"
            class="absolute left-3 top-1/2 -translate-y-1/2 text-repae-gray-400"
          />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Rechercher par nom, compétence ou offre..."
            class="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors"
          />
        </div>

        <!-- Status Filter -->
        <select
          v-model="selectedStatus"
          class="px-4 py-2.5 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 text-repae-gray-900 dark:text-white cursor-pointer"
        >
          <option value="all">Tous les statuts</option>
          <option v-for="status in RECRUITER_APPLICATION_STATUSES" :key="status" :value="status">
            {{ recruiterApplicationStatusConfig[status].pluralLabel }}
          </option>
        </select>

        <!-- Type Filter -->
        <select
          v-model="selectedKind"
          class="px-4 py-2.5 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 text-repae-gray-900 dark:text-white cursor-pointer"
        >
          <option value="all">Tous les types</option>
          <option v-for="kind in kindOptions" :key="kind.value" :value="kind.value">
            {{ kind.label }}
          </option>
        </select>

        <!-- Sort -->
        <div class="flex gap-2">
          <select
            v-model="sortBy"
            class="px-4 py-2.5 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 text-repae-gray-900 dark:text-white cursor-pointer"
          >
            <option value="date">Par date</option>
            <option value="status">Par statut</option>
          </select>
          <button
            type="button"
            class="px-3 py-2.5 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl hover:bg-gray-100 dark:hover:bg-repae-gray-700 transition-colors cursor-pointer"
            @click="toggleSortOrder"
          >
            <font-awesome-icon
              :icon="sortOrder === 'desc' ? 'fa-solid fa-sort-amount-down' : 'fa-solid fa-sort-amount-up'"
              class="text-repae-gray-500"
            />
          </button>
        </div>
      </div>
    </div>

    <!-- Results count -->
    <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400 mb-4">
      {{ filteredCandidatures.length }} candidature{{ filteredCandidatures.length > 1 ? 's' : '' }} trouvée{{ filteredCandidatures.length > 1 ? 's' : '' }}
    </p>

    <!-- Candidatures List -->
    <div v-if="filteredCandidatures.length > 0" class="space-y-4">
      <NuxtLink
        v-for="candidature in filteredCandidatures"
        :key="candidature.id"
        :to="`/espace-entreprises/candidatures/${candidature.id}`"
        class="block bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-4 hover:border-emerald-300 dark:hover:border-emerald-500/50 hover:shadow-lg transition-all group"
      >
        <div class="flex flex-col md:flex-row md:items-center gap-4">
          <!-- Avatar & Info -->
          <div class="flex items-center gap-4 flex-1">
            <img
              :src="candidature.candidate.photoUrl || undefined"
              :alt="candidateFullName(candidature.candidate)"
              class="w-14 h-14 rounded-xl object-cover"
            />
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1">
                <h3 class="font-semibold text-repae-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {{ candidateFullName(candidature.candidate) }}
                </h3>
                <span
                  :class="[
                    'px-2 py-0.5 rounded-full text-xs font-medium',
                    recruiterApplicationStatusConfig[candidature.status].color
                  ]"
                >
                  {{ recruiterApplicationStatusConfig[candidature.status].label }}
                </span>
              </div>
              <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400 truncate">
                {{ [candidature.candidate.currentPosition, candidature.candidate.promotion ? `Promo ${candidature.candidate.promotion}` : null].filter(Boolean).join(' - ') }}
              </p>
              <div v-if="candidature.candidate.skills?.length" class="flex flex-wrap gap-1.5 mt-2">
                <span
                  v-for="skill in candidature.candidate.skills.slice(0, 3)"
                  :key="skill.id"
                  class="px-2 py-0.5 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-600 dark:text-repae-gray-400 rounded text-xs"
                >
                  {{ skill.name }}
                </span>
                <span
                  v-if="candidature.candidate.skills.length > 3"
                  class="px-2 py-0.5 text-repae-gray-400 text-xs"
                >
                  +{{ candidature.candidate.skills.length - 3 }}
                </span>
              </div>
            </div>
          </div>

          <!-- Offre Info -->
          <div class="flex items-center gap-4 md:text-right">
            <div class="flex-1">
              <div class="flex items-center gap-2 md:justify-end mb-1">
                <span
                  :class="[
                    'px-2 py-0.5 rounded-full text-xs font-medium',
                    jobOfferKindConfig[kindOf(candidature)].color
                  ]"
                >
                  {{ jobOfferKindConfig[kindOf(candidature)].label }}
                </span>
              </div>
              <p class="text-sm font-medium text-repae-gray-900 dark:text-white truncate max-w-[200px]">
                {{ getOfferTitle(candidature) }}
              </p>
              <p class="text-xs text-repae-gray-400 mt-1">
                {{ new Date(candidature.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }) }}
              </p>
            </div>
            <font-awesome-icon
              icon="fa-solid fa-chevron-right"
              class="text-repae-gray-300 dark:text-repae-gray-600 group-hover:text-emerald-500 transition-colors"
            />
          </div>
        </div>

        <!-- Note recruteur -->
        <div
          v-if="candidature.recruiterNote"
          class="mt-3 pt-3 border-t border-gray-100 dark:border-repae-gray-700"
        >
          <p class="text-xs text-repae-gray-500 dark:text-repae-gray-400 flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-sticky-note" class="text-yellow-500" />
            {{ candidature.recruiterNote }}
          </p>
        </div>
      </NuxtLink>
    </div>

    <!-- Empty State -->
    <div v-else class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-12 text-center">
      <div class="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-repae-gray-700 rounded-full flex items-center justify-center">
        <font-awesome-icon icon="fa-solid fa-inbox" class="text-2xl text-repae-gray-400" />
      </div>
      <h3 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-2">
        Aucune candidature trouvée
      </h3>
      <p class="text-repae-gray-500 dark:text-repae-gray-400 mb-6">
        <template v-if="hasActiveFilters">
          Aucune candidature ne correspond à vos critères de recherche.
        </template>
        <template v-else>
          Vous n'avez pas encore reçu de candidatures.
        </template>
      </p>
      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          v-if="hasActiveFilters"
          type="button"
          class="px-6 py-3 bg-gray-100 dark:bg-repae-gray-700 hover:bg-gray-200 dark:hover:bg-repae-gray-600 text-repae-gray-700 dark:text-repae-gray-300 rounded-xl font-medium transition-colors cursor-pointer"
          @click="resetFilters"
        >
          Réinitialiser les filtres
        </button>
        <NuxtLink
          to="/espace-entreprises/offres/publier"
          class="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium transition-colors"
        >
          Publier une offre
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
