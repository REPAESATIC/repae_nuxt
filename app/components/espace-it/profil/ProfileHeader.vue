<script setup lang="ts">
import type { AlumniItem, WorkExperienceItem } from '~/composables/useIdentityApi'

const props = withDefaults(defineProps<{
  alumni: AlumniItem
  /** Expérience en cours (dérivée des expériences, voir `getCurrentJob`). */
  currentJob?: WorkExperienceItem | null
  editable?: boolean
}>(), {
  currentJob: null,
  editable: true,
})

const fullName = computed(() => `${props.alumni.firstName} ${props.alumni.lastName}`)
const initials = computed(() => `${props.alumni.firstName.charAt(0)}${props.alumni.lastName.charAt(0)}`.toUpperCase())
const location = computed(() => [props.alumni.city, props.alumni.country].filter(Boolean).join(', '))
</script>

<template>
  <div class="bg-white dark:bg-repae-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-repae-gray-700">
    <!-- Cover Image -->
    <div class="relative h-32 sm:h-48 bg-gradient-to-r from-repae-blue-500 to-repae-blue-600">
      <img
        v-if="alumni.coverPicUrl"
        :src="alumni.coverPicUrl"
        alt="Cover"
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
    </div>

    <!-- Profile Info -->
    <div class="relative px-4 sm:px-6 pb-6">
      <!-- Avatar -->
      <div class="relative -mt-16 sm:-mt-20 mb-4">
        <div class="relative inline-block">
          <img
            v-if="alumni.photoUrl"
            :src="alumni.photoUrl"
            :alt="fullName"
            class="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-4 border-white dark:border-repae-gray-800 shadow-lg"
          />
          <div
            v-else
            class="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-repae-blue-500 flex items-center justify-center border-4 border-white dark:border-repae-gray-800 shadow-lg"
          >
            <span class="text-3xl sm:text-4xl font-bold font-brand text-white">{{ initials }}</span>
          </div>
          <!-- Indicateur « Ouvert au mentorat » -->
          <div
            v-if="alumni.isOpenToMentoring"
            class="absolute bottom-2 right-2 w-5 h-5 rounded-full border-2 border-white dark:border-repae-gray-800 bg-emerald-500"
            title="Ouvert au mentorat"
          />
        </div>
      </div>

      <!-- Name and Position -->
      <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 class="text-2xl sm:text-3xl font-bold font-brand text-repae-gray-900 dark:text-white">
            {{ fullName }}
          </h1>
          <p v-if="currentJob" class="text-lg text-repae-gray-600 dark:text-repae-gray-400 font-brand mt-1">
            {{ currentJob.position }}
          </p>
          <p v-if="currentJob" class="text-repae-gray-500 dark:text-repae-gray-500 font-brand">
            {{ currentJob.companyName }}
          </p>

          <!-- Meta Info -->
          <div class="flex flex-wrap items-center gap-4 mt-3">
            <div v-if="location" class="flex items-center gap-1.5 text-sm text-repae-gray-500 dark:text-repae-gray-400">
              <font-awesome-icon icon="fa-solid fa-map-marker-alt" class="text-repae-blue-500" />
              <span>{{ location }}</span>
            </div>
            <div v-if="alumni.promotion" class="flex items-center gap-1.5 text-sm text-repae-gray-500 dark:text-repae-gray-400">
              <font-awesome-icon icon="fa-solid fa-graduation-cap" class="text-repae-blue-500" />
              <span>Promotion {{ alumni.promotion }}</span>
            </div>
            <span
              v-if="alumni.isOpenToMentoring"
              class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400"
            >
              <font-awesome-icon icon="fa-solid fa-hands-helping" />
              Ouvert au mentorat
            </span>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex flex-wrap gap-2">
          <NuxtLink
            v-if="props.editable"
            to="/espace-it/profil/edit"
            class="inline-flex items-center gap-2 px-4 py-2.5 bg-repae-blue-500 hover:bg-repae-blue-600 text-white font-medium font-brand text-sm rounded-xl transition-colors"
          >
            <font-awesome-icon icon="fa-solid fa-pencil-alt" />
            <span>Modifier le profil</span>
          </NuxtLink>
        </div>
      </div>

      <!-- Social Links -->
      <div class="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-repae-gray-700">
        <a
          v-if="alumni.linkedinUrl"
          :href="alumni.linkedinUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="w-10 h-10 flex items-center justify-center rounded-xl bg-[#0A66C2]/10 text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-colors"
          title="LinkedIn"
        >
          <font-awesome-icon icon="fa-brands fa-linkedin" class="text-lg" />
        </a>
        <a
          v-if="alumni.xUrl"
          :href="alumni.xUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="w-10 h-10 flex items-center justify-center rounded-xl bg-[#1DA1F2]/10 text-[#1DA1F2] hover:bg-[#1DA1F2] hover:text-white transition-colors"
          title="Twitter"
        >
          <font-awesome-icon icon="fa-brands fa-twitter" class="text-lg" />
        </a>
        <a
          v-if="alumni.githubUrl"
          :href="alumni.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-700 dark:text-repae-gray-300 hover:bg-repae-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-repae-gray-900 transition-colors"
          title="GitHub"
        >
          <font-awesome-icon icon="fa-brands fa-github" class="text-lg" />
        </a>
        <a
          v-if="alumni.portfolioUrl"
          :href="alumni.portfolioUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="w-10 h-10 flex items-center justify-center rounded-xl bg-repae-blue-100 dark:bg-repae-blue-500/20 text-repae-blue-500 hover:bg-repae-blue-500 hover:text-white transition-colors"
          title="Site web"
        >
          <font-awesome-icon icon="fa-solid fa-globe" class="text-lg" />
        </a>
      </div>
    </div>
  </div>
</template>
