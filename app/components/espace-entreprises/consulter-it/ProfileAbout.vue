<script setup lang="ts">
import type { ItProfile } from '~/data/espace-entreprises/profils-it'
import { getItProfileCurrentCompany, getItProfileYears } from '~/data/espace-entreprises/profils-it'
import { languageLevelConfig } from '~/data/espace-entreprises/profils-it-details'

const props = defineProps<{
  profile: ItProfile
}>()

const currentCompany = computed(() => getItProfileCurrentCompany(props.profile))
</script>

<template>
  <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6">
    <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-4 flex items-center gap-2">
      <font-awesome-icon icon="fa-solid fa-user" class="text-emerald-500" />
      À propos
    </h2>

    <p class="text-repae-gray-600 dark:text-repae-gray-300 leading-relaxed mb-6">
      {{ profile.bio }}
    </p>

    <!-- Key info -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div v-if="profile.sector" class="p-3 bg-gray-50 dark:bg-repae-gray-900 rounded-lg">
        <p class="text-xs text-repae-gray-400 mb-1">Secteur</p>
        <p class="text-sm font-medium text-repae-gray-900 dark:text-white">
          {{ profile.sector }}
        </p>
      </div>
      <div v-if="currentCompany" class="p-3 bg-gray-50 dark:bg-repae-gray-900 rounded-lg">
        <p class="text-xs text-repae-gray-400 mb-1">Entreprise actuelle</p>
        <p class="text-sm font-medium text-repae-gray-900 dark:text-white">
          {{ currentCompany }}
        </p>
      </div>
      <div class="p-3 bg-gray-50 dark:bg-repae-gray-900 rounded-lg">
        <p class="text-xs text-repae-gray-400 mb-1">Expérience</p>
        <p class="text-sm font-medium text-repae-gray-900 dark:text-white">
          {{ getItProfileYears(profile) }} ans
        </p>
      </div>
      <div class="p-3 bg-gray-50 dark:bg-repae-gray-900 rounded-lg">
        <p class="text-xs text-repae-gray-400 mb-1">Promotion REPAE</p>
        <p class="text-sm font-medium text-repae-gray-900 dark:text-white">
          {{ profile.promotion }}
        </p>
      </div>
    </div>

    <!-- Langues -->
    <div v-if="profile.languages.length > 0">
      <h3 class="text-sm font-medium text-repae-gray-700 dark:text-repae-gray-300 mb-3">
        Langues
      </h3>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="lang in profile.languages"
          :key="lang.id"
          class="px-3 py-1.5 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-700 dark:text-repae-gray-300 rounded-lg text-sm"
        >
          {{ lang.language }} - <span class="text-repae-gray-500">{{ languageLevelConfig[lang.level].label }}</span>
        </span>
      </div>
    </div>
  </div>
</template>
