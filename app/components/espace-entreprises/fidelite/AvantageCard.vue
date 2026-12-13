<script setup lang="ts">
import type { LoyaltyReward, LoyaltyTier } from '~/types/loyalty'
import { canRedeemReward } from '~/data/espace-entreprises/avantages-fidelite'
import { formatRewardDuration, loyaltyRewardCategoryConfig, loyaltyTierConfig } from '~/utils/loyalty-labels'

const props = defineProps<{
  reward: LoyaltyReward
  tier: LoyaltyTier
  pointsBalance: number
}>()

const emit = defineEmits<{
  (e: 'redeem', reward: LoyaltyReward): void
}>()

const redeemStatus = computed(() =>
  canRedeemReward(props.reward, props.tier, props.pointsBalance)
)

const categoryDisplay = computed(() => loyaltyRewardCategoryConfig[props.reward.category])
const minTierDisplay = computed(() => loyaltyTierConfig[props.reward.minTier])
</script>

<template>
  <div
    :class="[
      'bg-white dark:bg-repae-gray-800 rounded-xl border p-5 transition-all',
      redeemStatus.canRedeem
        ? 'border-gray-200 dark:border-repae-gray-700 hover:border-emerald-300 dark:hover:border-emerald-500/50 hover:shadow-lg'
        : 'border-gray-200 dark:border-repae-gray-700 opacity-60'
    ]"
  >
    <!-- Header -->
    <div class="flex items-start justify-between gap-3 mb-4">
      <div
        :class="[
          'w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0',
          categoryDisplay.bgColor
        ]"
      >
        <font-awesome-icon :icon="reward.icon" :class="['text-lg', categoryDisplay.color]" />
      </div>

      <!-- Badge minimum -->
      <div
        :class="[
          'flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
          minTierDisplay.bgColor, minTierDisplay.textColor
        ]"
      >
        <font-awesome-icon :icon="minTierDisplay.icon" class="text-xs" />
        {{ minTierDisplay.label }}+
      </div>
    </div>

    <!-- Content -->
    <h3 class="font-semibold font-brand text-repae-gray-900 dark:text-white mb-1">
      {{ reward.title }}
    </h3>
    <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400 mb-4">
      {{ reward.summary }}
    </p>

    <!-- Meta info -->
    <div class="flex items-center gap-3 mb-4 text-xs text-repae-gray-400">
      <span v-if="reward.durationDays" class="flex items-center gap-1">
        <font-awesome-icon icon="fa-solid fa-clock" />
        {{ formatRewardDuration(reward.durationDays) }}
      </span>
      <span v-if="reward.stock != null" class="flex items-center gap-1">
        <font-awesome-icon icon="fa-solid fa-layer-group" />
        {{ reward.stock }} restant{{ reward.stock > 1 ? 's' : '' }}
      </span>
      <span
        :class="[
          'px-2 py-0.5 rounded-full',
          categoryDisplay.bgColor, categoryDisplay.color
        ]"
      >
        {{ categoryDisplay.label }}
      </span>
    </div>

    <!-- Footer -->
    <div class="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-repae-gray-700">
      <!-- Cost -->
      <div class="flex items-center gap-2">
        <font-awesome-icon icon="fa-solid fa-coins" class="text-yellow-500" />
        <span class="font-bold text-lg text-repae-gray-900 dark:text-white">
          {{ reward.pointsCost }}
        </span>
        <span class="text-sm text-repae-gray-400">points</span>
      </div>

      <!-- Action button -->
      <button
        v-if="redeemStatus.canRedeem"
        type="button"
        class="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium text-sm transition-colors cursor-pointer flex items-center gap-2"
        @click="emit('redeem', reward)"
      >
        <font-awesome-icon icon="fa-solid fa-gift" />
        Utiliser
      </button>
      <div
        v-else
        class="flex items-center gap-1.5 px-3 py-2 bg-gray-100 dark:bg-repae-gray-700 rounded-lg text-xs text-repae-gray-500 dark:text-repae-gray-400"
      >
        <font-awesome-icon icon="fa-solid fa-lock" />
        {{ redeemStatus.reason }}
      </div>
    </div>
  </div>
</template>
