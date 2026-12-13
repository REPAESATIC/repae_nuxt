<script setup lang="ts">
import type { AlumniCompany } from '~/types/company'
import { getPrimaryFounder } from '~/data/espace-it/entreprises-alumni'
import { companySectorConfig } from '~/utils/company-labels'

const props = defineProps<{
  company: AlumniCompany
}>()

const sector = computed(() => companySectorConfig[props.company.sector])
const founder = computed(() => getPrimaryFounder(props.company))
</script>

<template>
  <NuxtLink
    :to="`/espace-it/entreprises/${company.id}`"
    class="group bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 overflow-hidden hover:shadow-lg hover:border-repae-blue-300 dark:hover:border-repae-blue-500 transition-all duration-300"
  >
    <!-- Header with logo and secteur badge -->
    <div class="p-5">
      <div class="flex items-start gap-4">
        <!-- Logo -->
        <img
          :src="company.logoUrl ?? undefined"
          :alt="company.name"
          class="w-16 h-16 rounded-xl object-cover border border-gray-200 dark:border-repae-gray-700 group-hover:scale-105 transition-transform"
        />

        <div class="flex-1 min-w-0">
          <!-- Nom -->
          <h3 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white group-hover:text-repae-blue-500 transition-colors truncate">
            {{ company.name }}
          </h3>

          <!-- Secteur badge -->
          <span
            :class="[
              'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium mt-1',
              sector.color
            ]"
          >
            <font-awesome-icon :icon="sector.icon" class="text-[10px]" />
            {{ sector.label }}
          </span>
        </div>
      </div>

      <!-- Description -->
      <p class="mt-3 text-sm text-repae-gray-600 dark:text-repae-gray-400 line-clamp-2">
        {{ company.summary }}
      </p>

      <!-- Meta info -->
      <div class="flex flex-wrap items-center gap-3 mt-4 text-xs text-repae-gray-500 dark:text-repae-gray-400">
        <div class="flex items-center gap-1">
          <font-awesome-icon icon="fa-solid fa-map-marker-alt" class="text-repae-blue-500" />
          <span>{{ company.city }}</span>
        </div>
        <div v-if="company.employeeCountRange" class="flex items-center gap-1">
          <font-awesome-icon icon="fa-solid fa-users" class="text-repae-blue-500" />
          <span>{{ company.employeeCountRange }} employés</span>
        </div>
      </div>

      <!-- Technologies -->
      <div class="flex flex-wrap gap-1.5 mt-3">
        <span
          v-for="tech in company.technologies.slice(0, 4)"
          :key="tech"
          class="px-2 py-0.5 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-600 dark:text-repae-gray-300 text-xs rounded-md"
        >
          {{ tech }}
        </span>
        <span
          v-if="company.technologies.length > 4"
          class="px-2 py-0.5 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-500 dark:text-repae-gray-400 text-xs rounded-md"
        >
          +{{ company.technologies.length - 4 }}
        </span>
      </div>
    </div>

    <!-- Footer with founder -->
    <div v-if="founder" class="px-5 py-3 bg-gray-50 dark:bg-repae-gray-700/50 border-t border-gray-200 dark:border-repae-gray-700">
      <div class="flex items-center gap-3">
        <img
          :src="founder.photoUrl ?? undefined"
          :alt="`${founder.firstName} ${founder.lastName}`"
          class="w-8 h-8 rounded-full object-cover border border-gray-200 dark:border-repae-gray-600"
        />
        <div class="flex-1 min-w-0">
          <p class="text-xs font-medium text-repae-gray-900 dark:text-white truncate">
            {{ founder.firstName }} {{ founder.lastName }}
          </p>
          <p v-if="founder.promotion" class="text-xs text-repae-gray-500 dark:text-repae-gray-400">
            Promotion {{ founder.promotion }}
          </p>
        </div>
        <font-awesome-icon
          icon="fa-solid fa-chevron-right"
          class="text-repae-gray-400 group-hover:text-repae-blue-500 group-hover:translate-x-1 transition-all"
        />
      </div>
    </div>
  </NuxtLink>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
