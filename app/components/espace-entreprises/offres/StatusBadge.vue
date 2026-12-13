<script setup lang="ts">
import type { JobOfferStatus } from '~/types/job'
import { jobOfferStatusConfig } from '~/utils/job-labels'

const props = defineProps<{
  status: JobOfferStatus
  showIcon?: boolean
}>()

const config = computed(() => jobOfferStatusConfig[props.status])
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium font-brand',
      config.color
    ]"
  >
    <font-awesome-icon
      v-if="showIcon"
      :icon="config.icon"
      class="text-[10px]"
    />
    {{ config.label }}
  </span>
</template>
