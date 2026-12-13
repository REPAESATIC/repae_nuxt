<script setup lang="ts">
import type { ItWorkExperience } from '~/data/espace-entreprises/profils-it-details'
import { contractTypeConfig } from '~/utils/labels'
import { formatDuration, formatMonthYear } from '~/utils/profile'

const props = defineProps<{
  experiences: ItWorkExperience[]
}>()

// La plus récente en premier (comme GET /work-experiences/alumni/:id)
const sortedExperiences = computed(() =>
  [...props.experiences].sort((a, b) => b.startDate.localeCompare(a.startDate))
)
</script>

<template>
  <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6">
    <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
      <font-awesome-icon icon="fa-solid fa-briefcase" class="text-emerald-500" />
      Expériences professionnelles
    </h2>

    <div class="relative">
      <!-- Timeline line -->
      <div class="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-repae-gray-700" />

      <!-- Experiences -->
      <div class="space-y-8">
        <div
          v-for="(exp, index) in sortedExperiences"
          :key="exp.id"
          class="relative pl-10"
        >
          <!-- Timeline dot -->
          <div
            :class="[
              'absolute left-2 w-5 h-5 rounded-full border-2 border-white dark:border-repae-gray-800 shadow',
              index === 0 ? 'bg-emerald-500' : 'bg-gray-300 dark:bg-repae-gray-600'
            ]"
          />

          <!-- Content -->
          <div class="bg-gray-50 dark:bg-repae-gray-900 rounded-xl p-5">
            <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
              <div>
                <h3 class="font-semibold font-brand text-repae-gray-900 dark:text-white">
                  {{ exp.position }}
                </h3>
                <p class="text-emerald-600 dark:text-emerald-400 font-medium">
                  {{ exp.companyName }}
                  <span class="ml-1 text-xs font-normal text-repae-gray-500 dark:text-repae-gray-400">· {{ contractTypeConfig[exp.contractType].label }}</span>
                </p>
              </div>
              <div class="text-right">
                <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
                  {{ formatMonthYear(exp.startDate) }} - {{ exp.endDate ? formatMonthYear(exp.endDate) : 'Présent' }}
                </p>
                <p class="text-xs text-repae-gray-400">
                  {{ formatDuration(exp.startDate, exp.endDate) }}
                </p>
              </div>
            </div>

            <p v-if="exp.location" class="text-sm text-repae-gray-500 dark:text-repae-gray-400 mb-2">
              <font-awesome-icon icon="fa-solid fa-map-marker-alt" class="mr-1" />
              {{ exp.location }}
            </p>

            <p v-if="exp.description" class="text-sm text-repae-gray-600 dark:text-repae-gray-300 mb-4">
              {{ exp.description }}
            </p>

            <!-- Réalisations (hors backend) -->
            <div v-if="exp.achievements?.length">
              <p class="text-xs font-medium text-repae-gray-500 dark:text-repae-gray-400 mb-2">
                Réalisations clés :
              </p>
              <ul class="space-y-1.5">
                <li
                  v-for="(achievement, i) in exp.achievements"
                  :key="i"
                  class="flex items-start gap-2 text-sm text-repae-gray-600 dark:text-repae-gray-300"
                >
                  <font-awesome-icon icon="fa-solid fa-check" class="text-emerald-500 mt-1 text-xs" />
                  {{ achievement }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
