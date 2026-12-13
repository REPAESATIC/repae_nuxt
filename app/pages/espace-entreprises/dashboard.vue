<script setup lang="ts">
import {
  currentLoyaltyAccount,
  getLoyaltyTier,
  getLoyaltyTierProgress,
  getNextLoyaltyTier,
  getPointsToNextTier,
} from '~/data/espace-entreprises/fidelite'
import { loyaltyTierConfig } from '~/utils/loyalty-labels'

definePageMeta({
  layout: 'espace-entreprises',
  middleware: ['auth-entreprise']
})

useHead({
  title: 'Tableau de bord - Espace Entreprises | REPAE'
})

// Fidélité : palier déduit du solde de points
const points = currentLoyaltyAccount.pointsBalance
const tier = computed(() => getLoyaltyTier(points))
const tierDisplay = computed(() => loyaltyTierConfig[tier.value])
const nextTier = computed(() => getNextLoyaltyTier(tier.value))
const progressToNextTier = computed(() => getLoyaltyTierProgress(points))
const pointsToNextTier = computed(() => getPointsToNextTier(points))
</script>

<template>
  <div class="space-y-6">
    <!-- Welcome Section (Sprint 3) -->
    <EspaceEntreprisesDashboardHeader />

    <!-- Stats Cards (Sprint 3) -->
    <EspaceEntreprisesDashboardStatsCards />

    <!-- Main Content Grid - Row 1 -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Quick Actions -->
      <div class="lg:col-span-2">
        <EspaceEntreprisesDashboardQuickActions />
      </div>

      <!-- Fidelite Widget -->
      <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white">
            Programme fidélité
          </h2>
          <NuxtLink
            to="/espace-entreprises/fidelite"
            class="text-sm text-emerald-500 hover:text-emerald-600 font-medium"
          >
            Voir tout
          </NuxtLink>
        </div>

        <!-- Current Badge -->
        <div class="flex items-center gap-4 mb-6">
          <div :class="['w-16 h-16 rounded-xl flex items-center justify-center', tierDisplay.bgColor]">
            <font-awesome-icon
              icon="fa-solid fa-award"
              :class="['text-3xl', tierDisplay.iconColor]"
            />
          </div>
          <div>
            <p class="font-bold font-brand text-lg text-repae-gray-900 dark:text-white">
              Badge {{ tierDisplay.label }}
            </p>
            <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
              {{ points }} points cumulés
            </p>
          </div>
        </div>

        <!-- Progress to next badge -->
        <div v-if="nextTier" class="space-y-2">
          <div class="flex justify-between text-sm">
            <span class="text-repae-gray-500 dark:text-repae-gray-400">
              Prochain niveau : {{ loyaltyTierConfig[nextTier.tier].label }}
            </span>
            <span class="font-medium text-repae-gray-900 dark:text-white">
              {{ points }}/{{ nextTier.minPoints }}
            </span>
          </div>
          <div class="h-2 bg-gray-200 dark:bg-repae-gray-700 rounded-full overflow-hidden">
            <div
              class="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500"
              :style="{ width: `${progressToNextTier}%` }"
            />
          </div>
          <p class="text-xs text-repae-gray-400 dark:text-repae-gray-500">
            Plus que {{ pointsToNextTier }} points pour le badge {{ loyaltyTierConfig[nextTier.tier].label }}
          </p>
        </div>

        <div v-else class="text-center py-4">
          <font-awesome-icon icon="fa-solid fa-crown" class="text-4xl text-purple-500 mb-2" />
          <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
            Niveau maximum atteint !
          </p>
        </div>
      </div>
    </div>

    <!-- Main Content Grid - Row 2 -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Recent Candidatures -->
      <div class="lg:col-span-2">
        <EspaceEntreprisesDashboardRecentCandidatures />
      </div>

      <!-- Active Offers -->
      <EspaceEntreprisesDashboardActiveOffers />
    </div>

    <!-- Recruitment Chart -->
    <EspaceEntreprisesDashboardRecruitmentChart />
  </div>
</template>
