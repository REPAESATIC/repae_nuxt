<script setup lang="ts">
import type { Application, ApplicationStatus } from '~/types/job'
import { candidateFullName, recruiterApplicationStatusConfig } from '~/utils/job-labels'

const props = defineProps<{
  candidature: Application
}>()

const emit = defineEmits<{
  (e: 'update-status', status: ApplicationStatus): void
  (e: 'update-note', note: string): void
}>()

// Local state for note
const noteContent = ref(props.candidature.recruiterNote || '')
const noteLastUpdated = ref<string | undefined>(props.candidature.recruiterNote ? props.candidature.updatedAt : undefined)

// Historique des statuts (le plus récent en premier)
const statusHistory = computed(() => {
  const history = props.candidature.statusHistory?.length
    ? props.candidature.statusHistory
    : [{ status: 'SUBMITTED' as ApplicationStatus, changedAt: props.candidature.createdAt }]

  return history
    .map((change, index) => ({
      status: change.status,
      date: change.changedAt,
      label: index === 0 && change.status === 'SUBMITTED'
        ? 'Candidature reçue'
        : `Statut changé en "${recruiterApplicationStatusConfig[change.status].label}"`
    }))
    .reverse()
})

const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

const handleStatusUpdate = (status: ApplicationStatus) => {
  emit('update-status', status)
}

const handleNoteSave = () => {
  emit('update-note', noteContent.value)
  noteLastUpdated.value = new Date().toISOString()
}

watch(() => props.candidature.recruiterNote, (newNote) => {
  noteContent.value = newNote || ''
})
</script>

<template>
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <!-- Main content -->
    <div class="lg:col-span-2 space-y-6">
      <!-- Header info card -->
      <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6">
        <div class="flex items-start justify-between mb-6">
          <div class="flex items-center gap-4">
            <img
              :src="candidature.candidate.photoUrl || undefined"
              :alt="candidateFullName(candidature.candidate)"
              class="w-16 h-16 rounded-full object-cover border-2 border-gray-100 dark:border-repae-gray-700"
            />
            <div>
              <h2 class="text-xl font-bold font-brand text-repae-gray-900 dark:text-white">
                {{ candidateFullName(candidature.candidate) }}
              </h2>
              <p v-if="candidature.candidate.currentPosition" class="text-repae-gray-500 dark:text-repae-gray-400">
                {{ candidature.candidate.currentPosition }}
              </p>
            </div>
          </div>
          <EspaceEntreprisesCandidaturesStatusBadge :status="candidature.status" />
        </div>

        <div class="flex items-center gap-6 text-sm text-repae-gray-500 dark:text-repae-gray-400">
          <span class="flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-calendar-alt" />
            Candidature du {{ formatDate(candidature.createdAt) }}
          </span>
          <span v-if="candidature.candidate.promotion" class="flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-graduation-cap" />
            Promo {{ candidature.candidate.promotion }}
          </span>
          <span v-if="candidature.candidate.city" class="flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-map-marker-alt" />
            {{ candidature.candidate.city }}
          </span>
        </div>
      </div>

      <!-- Lettre de motivation -->
      <div v-if="candidature.coverLetter || candidature.coverLetterUrl" class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6">
        <h3 class="text-sm font-medium text-repae-gray-500 dark:text-repae-gray-400 mb-4 flex items-center gap-2">
          <font-awesome-icon icon="fa-solid fa-envelope" class="text-emerald-500" />
          Lettre de motivation
        </h3>
        <div v-if="candidature.coverLetter" class="p-4 bg-gray-50 dark:bg-repae-gray-900 rounded-xl">
          <p class="text-sm text-repae-gray-700 dark:text-repae-gray-300 leading-relaxed whitespace-pre-wrap">
            {{ candidature.coverLetter }}
          </p>
        </div>
        <a
          v-if="candidature.coverLetterUrl"
          :href="candidature.coverLetterUrl"
          target="_blank"
          class="mt-3 inline-flex items-center gap-2 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
        >
          <font-awesome-icon icon="fa-solid fa-file-pdf" class="text-red-500" />
          Lettre jointe
        </a>
      </div>

      <!-- CV Section -->
      <div v-if="candidature.cvUrl" class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6">
        <h3 class="text-sm font-medium text-repae-gray-500 dark:text-repae-gray-400 mb-4 flex items-center gap-2">
          <font-awesome-icon icon="fa-solid fa-file-pdf" class="text-red-500" />
          Curriculum Vitae
        </h3>
        <div class="flex items-center justify-between p-4 bg-gray-50 dark:bg-repae-gray-900 rounded-xl">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 bg-red-100 dark:bg-red-500/20 rounded-xl flex items-center justify-center">
              <font-awesome-icon icon="fa-solid fa-file-pdf" class="text-red-500 text-xl" />
            </div>
            <div>
              <p class="text-sm font-medium text-repae-gray-900 dark:text-white">
                CV_{{ candidature.candidate.firstName }}_{{ candidature.candidate.lastName }}.pdf
              </p>
              <p class="text-xs text-repae-gray-400">
                Document PDF
              </p>
            </div>
          </div>
          <a
            :href="candidature.cvUrl"
            target="_blank"
            class="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
          >
            <font-awesome-icon icon="fa-solid fa-cloud-upload-alt" class="rotate-180" />
            Télécharger
          </a>
        </div>
      </div>

      <!-- Notes recruteur -->
      <EspaceEntreprisesCandidaturesRecruiterNotes
        v-model="noteContent"
        :last-updated="noteLastUpdated"
        @save="handleNoteSave"
      />

      <!-- Historique -->
      <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6">
        <h3 class="text-sm font-medium text-repae-gray-500 dark:text-repae-gray-400 mb-4 flex items-center gap-2">
          <font-awesome-icon icon="fa-solid fa-clock" class="text-blue-500" />
          Historique
        </h3>
        <div class="space-y-4">
          <div
            v-for="(event, index) in statusHistory"
            :key="index"
            class="flex items-start gap-3"
          >
            <div
              :class="[
                'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                recruiterApplicationStatusConfig[event.status].color.replace('text-', 'bg-').split(' ')[0]
              ]"
            >
              <font-awesome-icon
                :icon="recruiterApplicationStatusConfig[event.status].icon"
                class="text-xs"
                :class="recruiterApplicationStatusConfig[event.status].color.split(' ').find(c => c.startsWith('text-'))"
              />
            </div>
            <div>
              <p class="text-sm font-medium text-repae-gray-900 dark:text-white">
                {{ event.label }}
              </p>
              <p class="text-xs text-repae-gray-400">
                {{ formatDate(event.date) }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Sidebar -->
    <div class="space-y-6">
      <!-- Mini profile -->
      <EspaceEntreprisesCandidaturesCandidatMiniProfile :candidate="candidature.candidate" />

      <!-- Actions -->
      <EspaceEntreprisesCandidaturesActions
        :current-status="candidature.status"
        :cv-url="candidature.cvUrl"
        @update-status="handleStatusUpdate"
      />
    </div>
  </div>
</template>
