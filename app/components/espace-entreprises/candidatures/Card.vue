<script setup lang="ts">
import type { Application, ApplicationStatus } from '~/types/job'
import { availabilityConfig } from '~/utils/labels'
import { candidateFullName } from '~/utils/job-labels'

const props = defineProps<{
  candidature: Application
}>()

const emit = defineEmits<{
  (e: 'view', candidature: Application): void
  (e: 'update-status', id: string, status: ApplicationStatus): void
}>()

const showActions = ref(false)

const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

const daysSinceApplication = computed(() => {
  const appDate = new Date(props.candidature.createdAt)
  const today = new Date()
  const diffTime = today.getTime() - appDate.getTime()
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Aujourd\'hui'
  if (diffDays === 1) return 'Hier'
  return `Il y a ${diffDays} jours`
})

const neutralActionClass = 'text-repae-gray-700 dark:text-repae-gray-300 hover:bg-gray-50 dark:hover:bg-repae-gray-700'

const statusActions: { status: ApplicationStatus; label: string; icon: string; className: string }[] = [
  { status: 'VIEWED', label: 'Marquer comme vue', icon: 'fa-solid fa-eye', className: neutralActionClass },
  { status: 'IN_REVIEW', label: 'Mettre en cours', icon: 'fa-solid fa-clock', className: neutralActionClass },
  { status: 'ACCEPTED', label: 'Accepter', icon: 'fa-solid fa-check', className: 'text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-500/10' },
  { status: 'REJECTED', label: 'Refuser', icon: 'fa-solid fa-times', className: 'text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10' }
]

const availableActions = computed(() => {
  return statusActions.filter(a => a.status !== props.candidature.status)
})
</script>

<template>
  <div
    class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-5 hover:shadow-md transition-shadow"
    @mouseenter="showActions = true"
    @mouseleave="showActions = false"
  >
    <!-- Header with candidate info -->
    <div class="flex items-start gap-4">
      <!-- Photo -->
      <img
        :src="candidature.candidate.photoUrl || undefined"
        :alt="candidateFullName(candidature.candidate)"
        class="w-14 h-14 rounded-full object-cover border-2 border-gray-100 dark:border-repae-gray-700"
      />

      <!-- Info -->
      <div class="flex-1 min-w-0">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="font-semibold font-brand text-repae-gray-900 dark:text-white">
              {{ candidateFullName(candidature.candidate) }}
            </h3>
            <p v-if="candidature.candidate.currentPosition" class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
              {{ candidature.candidate.currentPosition }}
            </p>
          </div>

          <!-- Status badge -->
          <EspaceEntreprisesCandidaturesStatusBadge :status="candidature.status" />
        </div>

        <!-- Meta info -->
        <div class="flex items-center gap-3 mt-2 text-xs text-repae-gray-400 flex-wrap">
          <span v-if="candidature.candidate.promotion" class="flex items-center gap-1">
            <font-awesome-icon icon="fa-solid fa-graduation-cap" />
            Promo {{ candidature.candidate.promotion }}
          </span>
          <span v-if="candidature.candidate.city" class="flex items-center gap-1">
            <font-awesome-icon icon="fa-solid fa-map-marker-alt" />
            {{ candidature.candidate.city }}
          </span>
          <!-- Disponibilité : HORS BACKEND -->
          <span
            v-if="candidature.candidate.availability"
            :class="[
              'px-2 py-0.5 rounded-full',
              availabilityConfig[candidature.candidate.availability].color
            ]"
          >
            {{ availabilityConfig[candidature.candidate.availability].label }}
          </span>
        </div>
      </div>
    </div>

    <!-- Compétences -->
    <div v-if="candidature.candidate.skills?.length" class="mt-4 flex flex-wrap gap-1.5">
      <span
        v-for="skill in candidature.candidate.skills.slice(0, 4)"
        :key="skill.id"
        class="px-2 py-0.5 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-600 dark:text-repae-gray-300 rounded text-xs"
      >
        {{ skill.name }}
      </span>
      <span
        v-if="candidature.candidate.skills.length > 4"
        class="px-2 py-0.5 text-repae-gray-400 text-xs"
      >
        +{{ candidature.candidate.skills.length - 4 }}
      </span>
    </div>

    <!-- Note recruteur si présente -->
    <div
      v-if="candidature.recruiterNote"
      class="mt-4 p-3 bg-amber-50 dark:bg-amber-500/10 rounded-lg border border-amber-200 dark:border-amber-500/20"
    >
      <div class="flex items-start gap-2">
        <font-awesome-icon icon="fa-solid fa-sticky-note" class="text-amber-500 text-sm mt-0.5" />
        <p class="text-sm text-amber-800 dark:text-amber-300">
          {{ candidature.recruiterNote }}
        </p>
      </div>
    </div>

    <!-- Footer -->
    <div class="mt-4 pt-4 border-t border-gray-100 dark:border-repae-gray-700 flex items-center justify-between">
      <div class="text-xs text-repae-gray-400">
        <span>Candidature du {{ formatDate(candidature.createdAt) }}</span>
        <span class="mx-2">-</span>
        <span>{{ daysSinceApplication }}</span>
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-2">
        <NuxtLink
          :to="`/espace-entreprises/candidatures/${candidature.id}`"
          class="px-3 py-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 rounded-lg transition-colors flex items-center gap-1.5"
        >
          <font-awesome-icon icon="fa-solid fa-eye" />
          Voir le détail
        </NuxtLink>

        <!-- Dropdown actions -->
        <div class="relative">
          <button
            type="button"
            class="p-2 text-repae-gray-400 hover:text-repae-gray-600 dark:hover:text-repae-gray-300 hover:bg-gray-100 dark:hover:bg-repae-gray-700 rounded-lg transition-colors cursor-pointer"
            @click.stop="showActions = !showActions"
          >
            <font-awesome-icon icon="fa-solid fa-ellipsis-v" />
          </button>

          <Transition
            enter-active-class="transition ease-out duration-100"
            enter-from-class="transform opacity-0 scale-95"
            enter-to-class="transform opacity-100 scale-100"
            leave-active-class="transition ease-in duration-75"
            leave-from-class="transform opacity-100 scale-100"
            leave-to-class="transform opacity-0 scale-95"
          >
            <div
              v-if="showActions"
              class="absolute right-0 top-full mt-1 w-48 bg-white dark:bg-repae-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-repae-gray-700 py-1 z-10"
            >
              <button
                v-for="action in availableActions"
                :key="action.status"
                type="button"
                :class="[
                  'w-full px-4 py-2 text-left text-sm flex items-center gap-2 cursor-pointer',
                  action.className
                ]"
                @click="emit('update-status', candidature.id, action.status)"
              >
                <font-awesome-icon :icon="action.icon" class="w-4" />
                {{ action.label }}
              </button>
              <hr class="my-1 border-gray-200 dark:border-repae-gray-700" />
              <a
                v-if="candidature.cvUrl"
                :href="candidature.cvUrl"
                target="_blank"
                class="w-full px-4 py-2 text-left text-sm text-repae-gray-700 dark:text-repae-gray-300 hover:bg-gray-50 dark:hover:bg-repae-gray-700 flex items-center gap-2"
              >
                <font-awesome-icon icon="fa-solid fa-file-pdf" class="w-4 text-red-500" />
                Télécharger CV
              </a>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </div>
</template>
