<script setup lang="ts">
import type { ApplicationStatus } from '~/types/job'
import { recruiterApplicationStatusConfig } from '~/utils/job-labels'

const props = defineProps<{
  status: ApplicationStatus
  size?: 'sm' | 'md'
}>()

const sizeClasses = computed(() => {
  return props.size === 'sm'
    ? 'px-2 py-0.5 text-xs'
    : 'px-2.5 py-1 text-xs'
})
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 rounded-full font-medium font-brand',
      recruiterApplicationStatusConfig[status].color,
      sizeClasses
    ]"
  >
    <font-awesome-icon :icon="recruiterApplicationStatusConfig[status].icon" class="text-[10px]" />
    {{ recruiterApplicationStatusConfig[status].label }}
  </span>
</template>
