<script setup lang="ts">
import type { LoyaltyRedemption, LoyaltyReward } from '~/types/loyalty'
import {
  computeRedemptionExpiry,
  getRewardById,
  loyaltyRedemptionsMock,
} from '~/data/espace-entreprises/avantages-fidelite'
import { currentLoyaltyAccount, getLoyaltyTier } from '~/data/espace-entreprises/fidelite'
import { loyaltyTierConfig, redemptionStatusConfig } from '~/utils/loyalty-labels'

definePageMeta({
  layout: 'espace-entreprises',
  middleware: ['auth-entreprise']
})

useHead({
  title: 'Avantages Fidélité - Espace Entreprises | REPAE'
})

// Mock data
const account = ref({ ...currentLoyaltyAccount })
const redemptions = ref<LoyaltyRedemption[]>([...loyaltyRedemptionsMock])

// Palier déduit du solde de points
const tier = computed(() => getLoyaltyTier(account.value.pointsBalance))
const tierDisplay = computed(() => loyaltyTierConfig[tier.value])
const activeRedemptions = computed(() => redemptions.value.filter(r => r.status === 'ACTIVE'))

// Modal state
const isModalOpen = ref(false)
const selectedReward = ref<LoyaltyReward | null>(null)
const showSuccessMessage = ref(false)

const handleRedeem = (reward: LoyaltyReward) => {
  selectedReward.value = reward
  isModalOpen.value = true
}

const handleConfirmRedeem = (reward: LoyaltyReward) => {
  // Deduct points
  account.value.pointsBalance -= reward.pointsCost
  account.value.totalPointsSpent += reward.pointsCost

  // Add to history — expiration calculée à partir de la durée de l'avantage
  const redeemedAt = new Date()
  const now = redeemedAt.toISOString()
  redemptions.value.unshift({
    id: crypto.randomUUID(),
    loyaltyAccountId: account.value.id,
    rewardId: reward.id,
    pointsSpent: reward.pointsCost,
    redeemedAt: now,
    expiresAt: computeRedemptionExpiry(reward, redeemedAt),
    status: 'ACTIVE',
    createdAt: now,
    updatedAt: now,
  })

  // Close modal and show success
  isModalOpen.value = false
  showSuccessMessage.value = true

  setTimeout(() => {
    showSuccessMessage.value = false
  }, 5000)
}

const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}
</script>

<template>
  <div class="max-w-6xl mx-auto">
    <!-- Success message -->
    <Transition name="slide-down">
      <div
        v-if="showSuccessMessage"
        class="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-3 animate__animated animate__fadeInDown"
      >
        <font-awesome-icon icon="fa-solid fa-check-circle" class="text-xl" />
        <span class="font-medium">Avantage activé avec succès !</span>
      </div>
    </Transition>

    <!-- Header -->
    <div class="mb-8">
      <NuxtLink
        to="/espace-entreprises/fidelite"
        class="inline-flex items-center gap-2 text-repae-gray-500 dark:text-repae-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 mb-4 transition-colors"
      >
        <font-awesome-icon icon="fa-solid fa-arrow-left" />
        Retour au programme fidélité
      </NuxtLink>

      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl md:text-3xl font-bold font-brand text-repae-gray-900 dark:text-white">
            Catalogue des avantages
          </h1>
          <p class="text-repae-gray-500 dark:text-repae-gray-400 mt-2">
            Utilisez vos points pour débloquer des avantages exclusifs
          </p>
        </div>

        <!-- Points balance card -->
        <div class="flex items-center gap-4 px-6 py-4 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl text-white">
          <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <font-awesome-icon icon="fa-solid fa-coins" class="text-xl text-yellow-300" />
          </div>
          <div>
            <p class="text-sm text-white/80">Vos points</p>
            <p class="text-2xl font-bold">{{ account.pointsBalance.toLocaleString() }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Main content -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Catalogue - Left column -->
      <div class="lg:col-span-2">
        <EspaceEntreprisesFideliteAvantagesCatalogue
          :tier="tier"
          :points-balance="account.pointsBalance"
          @redeem="handleRedeem"
        />
      </div>

      <!-- Sidebar - Right column -->
      <div class="space-y-6">
        <!-- My active advantages -->
        <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-gift" class="text-emerald-500" />
            Mes avantages actifs
          </h2>

          <div v-if="activeRedemptions.length > 0" class="space-y-3">
            <div
              v-for="redemption in activeRedemptions"
              :key="redemption.id"
              class="p-3 bg-emerald-50 dark:bg-emerald-500/10 rounded-lg border border-emerald-200 dark:border-emerald-500/30"
            >
              <div class="flex items-start justify-between gap-2">
                <div>
                  <p class="font-medium text-repae-gray-900 dark:text-white text-sm">
                    {{ getRewardById(redemption.rewardId)?.title }}
                  </p>
                  <p v-if="redemption.expiresAt" class="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                    Expire le {{ formatDate(redemption.expiresAt) }}
                  </p>
                </div>
                <span class="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 rounded text-xs font-medium">
                  {{ redemptionStatusConfig.ACTIVE.label }}
                </span>
              </div>
            </div>
          </div>

          <div v-else class="text-center py-6">
            <font-awesome-icon icon="fa-solid fa-gift" class="text-3xl text-repae-gray-300 dark:text-repae-gray-600 mb-2" />
            <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
              Aucun avantage actif
            </p>
          </div>
        </div>

        <!-- Recent history -->
        <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-clock" class="text-emerald-500" />
            Historique récent
          </h2>

          <div v-if="redemptions.length > 0" class="space-y-3">
            <div
              v-for="redemption in redemptions.slice(0, 5)"
              :key="redemption.id"
              class="flex items-center justify-between gap-2 py-2 border-b border-gray-100 dark:border-repae-gray-700 last:border-0"
            >
              <div class="min-w-0">
                <p class="font-medium text-repae-gray-900 dark:text-white text-sm truncate">
                  {{ getRewardById(redemption.rewardId)?.title }}
                </p>
                <p class="text-xs text-repae-gray-400">
                  {{ formatDate(redemption.redeemedAt) }}
                </p>
              </div>
              <span
                :class="[
                  'px-2 py-0.5 rounded text-xs font-medium flex-shrink-0',
                  redemptionStatusConfig[redemption.status].color
                ]"
              >
                {{ redemptionStatusConfig[redemption.status].label }}
              </span>
            </div>
          </div>

          <div v-else class="text-center py-6">
            <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
              Aucun historique
            </p>
          </div>
        </div>

        <!-- Badge info -->
        <div class="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-500/10 dark:to-blue-500/10 rounded-xl border border-purple-200 dark:border-purple-500/30 p-6">
          <div class="flex items-center gap-3 mb-4">
            <div
              :class="[
                'w-12 h-12 rounded-full flex items-center justify-center',
                tierDisplay.bgColor
              ]"
            >
              <font-awesome-icon
                :icon="tierDisplay.icon"
                :class="['text-xl', tierDisplay.textColor]"
              />
            </div>
            <div>
              <p class="text-xs text-repae-gray-500 dark:text-repae-gray-400">Votre badge</p>
              <p class="font-semibold text-repae-gray-900 dark:text-white">
                {{ tierDisplay.label }}
              </p>
            </div>
          </div>
          <p class="text-xs text-repae-gray-600 dark:text-repae-gray-400">
            Certains avantages nécessitent un badge supérieur pour être débloqués. Gagnez des points pour progresser !
          </p>
        </div>
      </div>
    </div>

    <!-- Redeem Modal -->
    <EspaceEntreprisesFideliteRedeemModal
      :reward="selectedReward"
      :points-balance="account.pointsBalance"
      :is-open="isModalOpen"
      @close="isModalOpen = false"
      @confirm="handleConfirmRedeem"
    />
  </div>
</template>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-20px);
}
</style>
