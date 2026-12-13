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

const formatDate = (iso: string) => {
  return new Date(iso).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}
</script>

<template>
  <NuxtLink
    :to="`/espace-entreprises/consulter-it/${profile.id}`"
    class="block bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-5 hover:shadow-lg hover:border-emerald-300 dark:hover:border-emerald-500/50 transition-all group"
  >
    <!-- Header with photo -->
    <div class="flex items-start gap-4 mb-4">
      <img
        :src="profile.photoUrl"
        :alt="fullName"
        class="w-16 h-16 rounded-full object-cover border-2 border-gray-100 dark:border-repae-gray-700 group-hover:border-emerald-300 dark:group-hover:border-emerald-500/50 transition-colors"
      />
      <div class="flex-1 min-w-0">
        <h3 class="font-semibold font-brand text-repae-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          {{ fullName }}
        </h3>
        <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400 truncate">
          {{ title }}
        </p>
        <span
          :class="[
            'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium mt-2',
            availability.color
          ]"
        >
          <font-awesome-icon :icon="availability.icon" class="text-[10px]" />
          {{ availability.label }}
        </span>
      </div>
    </div>

    <!-- Info row -->
    <div class="flex items-center gap-3 text-xs text-repae-gray-400 mb-4">
      <span class="flex items-center gap-1">
        <font-awesome-icon icon="fa-solid fa-map-marker-alt" />
        {{ profile.city }}
      </span>
      <span class="flex items-center gap-1">
        <font-awesome-icon icon="fa-solid fa-graduation-cap" />
        {{ profile.promotion }}
      </span>
      <span class="flex items-center gap-1">
        <font-awesome-icon icon="fa-solid fa-briefcase" />
        {{ years }} ans
      </span>
    </div>

    <!-- Resume -->
    <p class="text-sm text-repae-gray-600 dark:text-repae-gray-300 line-clamp-2 mb-4">
      {{ profile.bio }}
    </p>

    <!-- Competences -->
    <div class="flex flex-wrap gap-1.5 mb-4">
      <span
        v-for="skill in skillNames.slice(0, 4)"
        :key="skill"
        class="px-2 py-0.5 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-600 dark:text-repae-gray-300 rounded text-xs"
      >
        {{ skill }}
      </span>
      <span
        v-if="skillNames.length > 4"
        class="px-2 py-0.5 text-repae-gray-400 text-xs"
      >
        +{{ skillNames.length - 4 }}
      </span>
    </div>

    <!-- Footer -->
    <div class="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-repae-gray-700">
      <span class="text-xs text-repae-gray-400">
        Mis à jour le {{ formatDate(profile.updatedAt) }}
      </span>
      <span class="text-xs text-repae-gray-400 flex items-center gap-1">
        <font-awesome-icon icon="fa-solid fa-eye" />
        {{ profile.viewCount }} vues
      </span>
    </div>
  </NuxtLink>
</template>
