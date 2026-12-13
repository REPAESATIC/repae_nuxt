<script setup lang="ts">
import type { ItProfile } from '~/data/espace-entreprises/profils-it'
import { getItProfileTitle, getItProfileYears } from '~/data/espace-entreprises/profils-it'
import { availabilityConfig } from '~/utils/labels'

const props = defineProps<{
  profile: ItProfile
}>()

const fullName = computed(() => `${props.profile.firstName} ${props.profile.lastName}`)
const title = computed(() => getItProfileTitle(props.profile))
const years = computed(() => getItProfileYears(props.profile))
const availability = computed(() => availabilityConfig[props.profile.availability])
const skillNames = computed(() => (props.profile.skills ?? []).map(s => s.name))
</script>

<template>
  <NuxtLink
    :to="`/espace-entreprises/consulter-it/${profile.id}`"
    class="flex items-center gap-4 bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-4 hover:shadow-md hover:border-emerald-300 dark:hover:border-emerald-500/50 transition-all group"
  >
    <!-- Photo -->
    <img
      :src="profile.photoUrl"
      :alt="fullName"
      class="w-12 h-12 rounded-full object-cover border-2 border-gray-100 dark:border-repae-gray-700 flex-shrink-0"
    />

    <!-- Main info -->
    <div class="flex-1 min-w-0">
      <div class="flex items-center gap-2 flex-wrap">
        <h3 class="font-semibold font-brand text-repae-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          {{ fullName }}
        </h3>
        <span
          :class="[
            'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium',
            availability.color
          ]"
        >
          {{ availability.label }}
        </span>
      </div>
      <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
        {{ title }}
      </p>
    </div>

    <!-- Meta info -->
    <div class="hidden md:flex items-center gap-6 text-sm text-repae-gray-500 dark:text-repae-gray-400">
      <span class="flex items-center gap-1.5">
        <font-awesome-icon icon="fa-solid fa-map-marker-alt" class="text-xs" />
        {{ profile.city }}
      </span>
      <span class="flex items-center gap-1.5">
        <font-awesome-icon icon="fa-solid fa-graduation-cap" class="text-xs" />
        {{ profile.promotion }}
      </span>
      <span class="flex items-center gap-1.5">
        <font-awesome-icon icon="fa-solid fa-briefcase" class="text-xs" />
        {{ years }} ans
      </span>
    </div>

    <!-- Competences (desktop) -->
    <div class="hidden lg:flex items-center gap-1.5 flex-shrink-0 max-w-xs">
      <span
        v-for="skill in skillNames.slice(0, 3)"
        :key="skill"
        class="px-2 py-0.5 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-600 dark:text-repae-gray-300 rounded text-xs whitespace-nowrap"
      >
        {{ skill }}
      </span>
      <span
        v-if="skillNames.length > 3"
        class="text-repae-gray-400 text-xs"
      >
        +{{ skillNames.length - 3 }}
      </span>
    </div>

    <!-- Arrow -->
    <div class="flex-shrink-0 text-repae-gray-300 dark:text-repae-gray-600 group-hover:text-emerald-500 transition-colors">
      <font-awesome-icon icon="fa-solid fa-chevron-right" />
    </div>
  </NuxtLink>
</template>
