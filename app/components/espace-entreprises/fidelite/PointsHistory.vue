<script setup lang="ts">
import type { LoyaltyTransaction, LoyaltyTransactionType } from '~/types/loyalty'
import { loyaltyTransactionSourceConfig, loyaltyTransactionTypeConfig } from '~/utils/loyalty-labels'

const props = defineProps<{
  transactions: LoyaltyTransaction[]
}>()

// Filter state
const filterType = ref<'all' | LoyaltyTransactionType>('all')

const filteredTransactions = computed(() => {
  if (filterType.value === 'all') return props.transactions
  return props.transactions.filter(t => t.type === filterType.value)
})

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}
</script>

<template>
  <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white flex items-center gap-2">
        <font-awesome-icon icon="fa-solid fa-clock" class="text-emerald-500" />
        Historique des points
      </h2>

      <!-- Filter -->
      <div class="flex items-center gap-1 bg-gray-100 dark:bg-repae-gray-700 rounded-lg p-1">
        <button
          type="button"
          :class="[
            'px-3 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer',
            filterType === 'all'
              ? 'bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white shadow-sm'
              : 'text-repae-gray-500 dark:text-repae-gray-400 hover:text-repae-gray-700'
          ]"
          @click="filterType = 'all'"
        >
          Tous
        </button>
        <button
          type="button"
          :class="[
            'px-3 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer',
            filterType === 'EARN'
              ? 'bg-white dark:bg-repae-gray-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
              : 'text-repae-gray-500 dark:text-repae-gray-400 hover:text-repae-gray-700'
          ]"
          @click="filterType = 'EARN'"
        >
          {{ loyaltyTransactionTypeConfig.EARN.label }}
        </button>
        <button
          type="button"
          :class="[
            'px-3 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer',
            filterType === 'REDEEM'
              ? 'bg-white dark:bg-repae-gray-800 text-purple-600 dark:text-purple-400 shadow-sm'
              : 'text-repae-gray-500 dark:text-repae-gray-400 hover:text-repae-gray-700'
          ]"
          @click="filterType = 'REDEEM'"
        >
          {{ loyaltyTransactionTypeConfig.REDEEM.label }}
        </button>
      </div>
    </div>

    <!-- History list -->
    <div class="space-y-3 max-h-96 overflow-y-auto">
      <div
        v-for="transaction in filteredTransactions"
        :key="transaction.id"
        class="flex items-center gap-4 p-4 bg-gray-50 dark:bg-repae-gray-900 rounded-xl"
      >
        <!-- Icon -->
        <div
          :class="[
            'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
            loyaltyTransactionSourceConfig[transaction.source].color
          ]"
        >
          <font-awesome-icon :icon="loyaltyTransactionSourceConfig[transaction.source].icon" class="text-sm" />
        </div>

        <!-- Info -->
        <div class="flex-1 min-w-0">
          <p class="font-medium text-repae-gray-900 dark:text-white text-sm truncate">
            {{ transaction.description }}
          </p>
          <p class="text-xs text-repae-gray-400">
            {{ formatDate(transaction.createdAt) }}
          </p>
        </div>

        <!-- Points -->
        <div
          :class="[
            'font-bold text-lg flex-shrink-0',
            loyaltyTransactionTypeConfig[transaction.type].color
          ]"
        >
          {{ loyaltyTransactionTypeConfig[transaction.type].sign }}{{ transaction.points }}
        </div>
      </div>

      <!-- Empty state -->
      <div
        v-if="filteredTransactions.length === 0"
        class="text-center py-8"
      >
        <font-awesome-icon
          icon="fa-solid fa-inbox"
          class="text-4xl text-repae-gray-300 dark:text-repae-gray-600 mb-3"
        />
        <p class="text-repae-gray-500 dark:text-repae-gray-400">
          Aucune transaction trouvée
        </p>
      </div>
    </div>
  </div>
</template>
