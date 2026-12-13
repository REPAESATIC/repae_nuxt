<script setup lang="ts">
import type { JobOffer } from '~/types/job'
import { contractTypeConfig } from '~/utils/labels'
import { experienceLevelConfig, workModeConfig, formatSalary, timeAgo } from '~/utils/job-labels'

const props = defineProps<{
  offre: JobOffer
}>()

const contrat = computed(() => contractTypeConfig[props.offre.contractType])
const experience = computed(() => props.offre.experienceLevel ? experienceLevelConfig[props.offre.experienceLevel] : null)
const remote = computed(() => workModeConfig[props.offre.workMode])
const salaire = computed(() => formatSalary(props.offre) ?? 'Non communiqué')
const tempsPublication = computed(() => timeAgo(props.offre.publishedAt ?? props.offre.createdAt))
</script>

<template>
  <NuxtLink
    :to="`/espace-it/offres/${offre.id}`"
    class="block bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 hover:border-repae-blue-300 dark:hover:border-repae-blue-500/50 hover:shadow-lg transition-all duration-300 overflow-hidden group"
  >
    <!-- Header avec entreprise -->
    <div class="p-5 pb-4">
      <div class="flex items-start gap-4">
        <!-- Logo entreprise -->
        <div class="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-repae-gray-700">
          <img
            :src="offre.company.logoUrl ?? undefined"
            :alt="offre.company.name"
            class="w-full h-full object-cover"
          />
        </div>

        <!-- Titre et entreprise -->
        <div class="flex-1 min-w-0">
          <h3 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white group-hover:text-repae-blue-500 dark:group-hover:text-repae-blue-400 transition-colors line-clamp-1">
            {{ offre.title }}
          </h3>
          <p class="text-sm text-repae-gray-600 dark:text-repae-gray-400 mt-0.5">
            {{ offre.company.name }}
          </p>
          <div class="flex items-center gap-1.5 mt-1 text-xs text-repae-gray-500 dark:text-repae-gray-500">
            <font-awesome-icon icon="fa-solid fa-location-dot" class="text-repae-gray-400" />
            <span>{{ offre.city }}, {{ offre.country }}</span>
          </div>
        </div>

        <!-- Badge type contrat -->
        <span
          :class="[
            'px-2.5 py-1 rounded-lg text-xs font-medium font-brand flex-shrink-0',
            contrat.color
          ]"
        >
          {{ contrat.label }}
        </span>
      </div>
    </div>

    <!-- Description -->
    <div class="px-5 pb-4">
      <p class="text-sm text-repae-gray-600 dark:text-repae-gray-400 line-clamp-2">
        {{ offre.summary || offre.description }}
      </p>
    </div>

    <!-- Compétences requises (aperçu) -->
    <div class="px-5 pb-4">
      <div class="flex flex-wrap gap-1.5">
        <span
          v-for="competence in offre.requiredSkills.slice(0, 4)"
          :key="competence.id"
          class="px-2 py-0.5 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-600 dark:text-repae-gray-400 text-xs rounded-md font-brand"
        >
          {{ competence.name }}
        </span>
        <span
          v-if="offre.requiredSkills.length > 4"
          class="px-2 py-0.5 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-500 dark:text-repae-gray-500 text-xs rounded-md font-brand"
        >
          +{{ offre.requiredSkills.length - 4 }}
        </span>
      </div>
    </div>

    <!-- Infos pratiques -->
    <div class="px-5 pb-4 flex flex-wrap items-center gap-3 text-xs text-repae-gray-500 dark:text-repae-gray-400">
      <!-- Expérience -->
      <div v-if="experience" class="flex items-center gap-1.5">
        <font-awesome-icon icon="fa-solid fa-chart-line" class="text-repae-gray-400" />
        <span>{{ experience.label }}</span>
      </div>

      <!-- Mode remote -->
      <div class="flex items-center gap-1.5">
        <font-awesome-icon :icon="remote.icon" class="text-repae-gray-400" />
        <span>{{ remote.label }}</span>
      </div>

      <!-- Salaire -->
      <div v-if="offre.salaryMin || offre.salaryMax" class="flex items-center gap-1.5">
        <font-awesome-icon icon="fa-solid fa-money-bill-wave" class="text-repae-gray-400" />
        <span>{{ salaire }}</span>
      </div>
    </div>

    <!-- Footer -->
    <div class="px-5 py-3 bg-gray-50 dark:bg-repae-gray-900/50 border-t border-gray-100 dark:border-repae-gray-700/50 flex items-center justify-between">
      <!-- Temps depuis publication -->
      <div class="flex items-center gap-1.5 text-xs text-repae-gray-500 dark:text-repae-gray-500">
        <font-awesome-icon icon="fa-regular fa-clock" />
        <span>{{ tempsPublication }}</span>
      </div>

      <!-- Nombre de candidatures -->
      <div class="flex items-center gap-1.5 text-xs text-repae-gray-500 dark:text-repae-gray-500">
        <font-awesome-icon icon="fa-solid fa-users" class="text-repae-gray-400" />
        <span>{{ offre.applicationCount }} candidature(s)</span>
      </div>

      <!-- Flèche -->
      <div class="text-repae-blue-500 group-hover:translate-x-1 transition-transform">
        <font-awesome-icon icon="fa-solid fa-arrow-right" class="text-sm" />
      </div>
    </div>
  </NuxtLink>
</template>
