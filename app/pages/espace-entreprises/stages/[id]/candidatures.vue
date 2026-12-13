<script setup lang="ts">
import type { Application, ApplicationStatus } from '~/types/job'
import { computeApplicationStats, getApplicationsByJobOffer } from '~/data/jobs/applications'
import { getJobOfferById } from '~/data/jobs/job-offers'
import {
  candidateFullName,
  educationLevelConfig,
  formatSalary,
  isFinalApplicationStatus,
  isInternshipOffer
} from '~/utils/job-labels'

definePageMeta({
  layout: 'espace-entreprises',
  middleware: ['auth-entreprise']
})

const route = useRoute()
const router = useRouter()
const stageId = route.params.id as string

// Stage (offre de type INTERNSHIP)
const stage = computed(() => {
  const offer = getJobOfferById(stageId)
  return offer && isInternshipOffer(offer) ? offer : undefined
})

// Redirect if stage not found
if (!stage.value) {
  router.push('/espace-entreprises/stages')
}

useHead({
  title: computed(() => stage.value ? `Candidatures - ${stage.value.title} | REPAE` : 'Candidatures | REPAE')
})

// Get candidatures for this stage
const candidatures = ref<Application[]>(getApplicationsByJobOffer(stageId))
const stats = computed(() => computeApplicationStats(candidatures.value))

// Modal for candidature detail
const showDetail = ref(false)
const selectedCandidature = ref<Application | null>(null)

const handleView = (candidature: Application) => {
  selectedCandidature.value = candidature
  showDetail.value = true

  // Simulate marking as viewed
  if (candidature.status === 'SUBMITTED') {
    handleUpdateStatus(candidature.id, 'VIEWED')
  }
}

const handleUpdateStatus = (id: string, status: ApplicationStatus) => {
  const current = candidatures.value.find(c => c.id === id)
  if (!current) return
  const now = new Date().toISOString()
  const updated: Application = {
    ...current,
    status,
    updatedAt: now,
    statusHistory: [...(current.statusHistory ?? []), { status, changedAt: now }]
  }
  candidatures.value = candidatures.value.map(c => (c.id === id ? updated : c))
}

const closeDetail = () => {
  showDetail.value = false
  selectedCandidature.value = null
}

const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

const gratification = computed(() => stage.value ? formatSalary(stage.value) : null)
</script>

<template>
  <div class="max-w-6xl mx-auto">
    <!-- Header -->
    <div class="mb-8">
      <NuxtLink
        to="/espace-entreprises/stages"
        class="inline-flex items-center gap-2 text-sm text-repae-gray-500 dark:text-repae-gray-400 hover:text-purple-500 dark:hover:text-purple-400 transition-colors mb-4"
      >
        <font-awesome-icon icon="fa-solid fa-arrow-left" />
        Retour aux stages
      </NuxtLink>

      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 class="text-2xl md:text-3xl font-bold font-brand text-repae-gray-900 dark:text-white">
            Candidatures
          </h1>
          <p v-if="stage" class="text-repae-gray-500 dark:text-repae-gray-400 mt-1">
            {{ stage.title }}
          </p>
        </div>

        <!-- Quick stats -->
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-500/10 rounded-xl">
            <font-awesome-icon icon="fa-solid fa-envelope" class="text-blue-500" />
            <span class="text-sm font-medium text-blue-700 dark:text-blue-400">
              {{ stats.byStatus.SUBMITTED }} nouvelle{{ stats.byStatus.SUBMITTED > 1 ? 's' : '' }}
            </span>
          </div>
          <div class="flex items-center gap-2 px-4 py-2 bg-orange-50 dark:bg-orange-500/10 rounded-xl">
            <font-awesome-icon icon="fa-solid fa-clock" class="text-orange-500" />
            <span class="text-sm font-medium text-orange-700 dark:text-orange-400">
              {{ stats.byStatus.IN_REVIEW }} en cours
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Stage summary card -->
    <div
      v-if="stage"
      class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-4 mb-6"
    >
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 bg-purple-100 dark:bg-purple-500/20 rounded-xl flex items-center justify-center">
          <font-awesome-icon icon="fa-solid fa-graduation-cap" class="text-purple-500 text-xl" />
        </div>
        <div class="flex-1">
          <div class="flex items-center gap-3 flex-wrap">
            <span v-if="stage.durationMonths" class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
              <font-awesome-icon icon="fa-solid fa-clock" class="mr-1" />
              {{ stage.durationMonths }} mois
            </span>
            <span v-if="stage.requiredEducationLevel" class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
              <font-awesome-icon icon="fa-solid fa-graduation-cap" class="mr-1" />
              {{ educationLevelConfig[stage.requiredEducationLevel].shortLabel }}
            </span>
            <span class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
              <font-awesome-icon icon="fa-solid fa-map-marker-alt" class="mr-1" />
              {{ stage.city }}
            </span>
            <span v-if="gratification" class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
              <font-awesome-icon icon="fa-solid fa-money-bill-wave" class="mr-1" />
              {{ gratification }}/mois
            </span>
            <span
              v-if="stage.isHiringPossible"
              class="px-2 py-0.5 bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400 rounded-full text-xs font-medium"
            >
              Embauche possible
            </span>
          </div>
        </div>
        <NuxtLink
          :to="`/espace-entreprises/stages`"
          class="px-4 py-2 text-sm text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-500/10 rounded-lg transition-colors"
        >
          Voir le stage
        </NuxtLink>
      </div>
    </div>

    <!-- Candidatures list -->
    <EspaceEntreprisesCandidaturesList
      :candidatures="candidatures"
      :stats="stats"
      @view="handleView"
      @update-status="handleUpdateStatus"
    />

    <!-- Candidature Detail Modal -->
    <Teleport to="body">
      <div
        v-if="showDetail && selectedCandidature"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <!-- Overlay -->
        <div
          class="absolute inset-0 bg-black/50 backdrop-blur-sm"
          @click="closeDetail"
        />

        <!-- Modal content -->
        <div class="relative bg-white dark:bg-repae-gray-800 rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <!-- Header -->
          <div class="sticky top-0 bg-white dark:bg-repae-gray-800 border-b border-gray-200 dark:border-repae-gray-700 p-6 flex items-center justify-between">
            <h2 class="text-xl font-bold font-brand text-repae-gray-900 dark:text-white">
              Détail candidature
            </h2>
            <button
              type="button"
              class="p-2 text-repae-gray-400 hover:text-repae-gray-600 dark:hover:text-repae-gray-300 hover:bg-gray-100 dark:hover:bg-repae-gray-700 rounded-lg transition-colors cursor-pointer"
              @click="closeDetail"
            >
              <font-awesome-icon icon="fa-solid fa-times" />
            </button>
          </div>

          <!-- Content -->
          <div class="p-6 space-y-6">
            <!-- Candidate info -->
            <div class="flex items-start gap-4">
              <img
                :src="selectedCandidature.candidate.photoUrl || undefined"
                :alt="candidateFullName(selectedCandidature.candidate)"
                class="w-20 h-20 rounded-full object-cover border-2 border-gray-100 dark:border-repae-gray-700"
              />
              <div class="flex-1">
                <div class="flex items-start justify-between">
                  <div>
                    <h3 class="text-xl font-semibold font-brand text-repae-gray-900 dark:text-white">
                      {{ candidateFullName(selectedCandidature.candidate) }}
                    </h3>
                    <p v-if="selectedCandidature.candidate.currentPosition" class="text-repae-gray-500 dark:text-repae-gray-400">
                      {{ selectedCandidature.candidate.currentPosition }}
                    </p>
                  </div>
                  <EspaceEntreprisesCandidaturesStatusBadge :status="selectedCandidature.status" />
                </div>
                <div class="flex items-center gap-4 mt-2 text-sm text-repae-gray-400">
                  <span v-if="selectedCandidature.candidate.promotion">
                    <font-awesome-icon icon="fa-solid fa-graduation-cap" class="mr-1" />
                    Promo {{ selectedCandidature.candidate.promotion }}
                  </span>
                  <span v-if="selectedCandidature.candidate.city">
                    <font-awesome-icon icon="fa-solid fa-map-marker-alt" class="mr-1" />
                    {{ selectedCandidature.candidate.city }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Compétences -->
            <div v-if="selectedCandidature.candidate.skills?.length">
              <h4 class="text-sm font-medium text-repae-gray-500 dark:text-repae-gray-400 mb-2">
                Compétences
              </h4>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="skill in selectedCandidature.candidate.skills"
                  :key="skill.id"
                  class="px-3 py-1 bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400 rounded-full text-sm"
                >
                  {{ skill.name }}
                </span>
              </div>
            </div>

            <!-- Lettre de motivation -->
            <div v-if="selectedCandidature.coverLetter">
              <h4 class="text-sm font-medium text-repae-gray-500 dark:text-repae-gray-400 mb-2">
                Lettre de motivation
              </h4>
              <div class="p-4 bg-gray-50 dark:bg-repae-gray-900 rounded-xl">
                <p class="text-sm text-repae-gray-700 dark:text-repae-gray-300 leading-relaxed">
                  {{ selectedCandidature.coverLetter }}
                </p>
              </div>
            </div>

            <!-- Note recruteur -->
            <div v-if="selectedCandidature.recruiterNote">
              <h4 class="text-sm font-medium text-repae-gray-500 dark:text-repae-gray-400 mb-2">
                Note recruteur
              </h4>
              <div class="p-4 bg-amber-50 dark:bg-amber-500/10 rounded-xl border border-amber-200 dark:border-amber-500/20">
                <p class="text-sm text-amber-800 dark:text-amber-300">
                  {{ selectedCandidature.recruiterNote }}
                </p>
              </div>
            </div>

            <!-- Date info -->
            <div class="text-sm text-repae-gray-400">
              Candidature reçue le {{ formatDate(selectedCandidature.createdAt) }}
              <span v-if="selectedCandidature.updatedAt !== selectedCandidature.createdAt">
                - Dernière action le {{ formatDate(selectedCandidature.updatedAt) }}
              </span>
            </div>
          </div>

          <!-- Footer actions -->
          <div class="sticky bottom-0 bg-white dark:bg-repae-gray-800 border-t border-gray-200 dark:border-repae-gray-700 p-6 flex flex-wrap gap-3">
            <a
              v-if="selectedCandidature.cvUrl"
              :href="selectedCandidature.cvUrl"
              target="_blank"
              class="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-700 dark:text-repae-gray-300 hover:bg-gray-200 dark:hover:bg-repae-gray-600 rounded-xl font-medium font-brand text-sm transition-colors flex items-center justify-center gap-2"
            >
              <font-awesome-icon icon="fa-solid fa-file-pdf" class="text-red-500" />
              Télécharger CV
            </a>
            <button
              v-if="selectedCandidature.status !== 'IN_REVIEW' && !isFinalApplicationStatus(selectedCandidature.status)"
              type="button"
              class="flex-1 px-4 py-2.5 bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-400 hover:bg-orange-200 dark:hover:bg-orange-500/30 rounded-xl font-medium font-brand text-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
              @click="handleUpdateStatus(selectedCandidature.id, 'IN_REVIEW'); closeDetail()"
            >
              <font-awesome-icon icon="fa-solid fa-clock" />
              En cours
            </button>
            <button
              v-if="selectedCandidature.status !== 'ACCEPTED'"
              type="button"
              class="flex-1 px-4 py-2.5 bg-purple-500 hover:bg-purple-600 text-white rounded-xl font-medium font-brand text-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
              @click="handleUpdateStatus(selectedCandidature.id, 'ACCEPTED'); closeDetail()"
            >
              <font-awesome-icon icon="fa-solid fa-check" />
              Accepter
            </button>
            <button
              v-if="selectedCandidature.status !== 'REJECTED'"
              type="button"
              class="px-4 py-2.5 border border-red-300 dark:border-red-500/30 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl font-medium font-brand text-sm transition-colors cursor-pointer flex items-center justify-center gap-2"
              @click="handleUpdateStatus(selectedCandidature.id, 'REJECTED'); closeDetail()"
            >
              <font-awesome-icon icon="fa-solid fa-times" />
              Refuser
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
