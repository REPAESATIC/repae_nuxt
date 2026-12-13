<script setup lang="ts">
import type { Application, ApplicationStatus } from '~/types/job'
import { applicationsList, getApplicationById } from '~/data/jobs/applications'
import { getJobOfferById } from '~/data/jobs/job-offers'
import { candidateFullName, getJobOfferKind, jobOfferKindConfig } from '~/utils/job-labels'

type JobOfferKind = keyof typeof jobOfferKindConfig

definePageMeta({
  layout: 'espace-entreprises',
  middleware: ['auth-entreprise']
})

const route = useRoute()
const router = useRouter()
const candidatureId = route.params.id as string

// Get candidature data (reactive to allow updates)
const candidature = ref<Application | undefined>(getApplicationById(candidatureId))

// Redirect if not found
if (!candidature.value) {
  router.push('/espace-entreprises/dashboard')
}

/** Présentation propre à chaque type d'offre (bannière et lien retour). */
const kindDisplay: Record<JobOfferKind, {
  backSegment: string
  backLabel: string
  banner: string
  iconBg: string
  link: string
}> = {
  JOB: {
    backSegment: 'offres',
    backLabel: 'Retour aux candidatures de l\'offre',
    banner: 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20',
    iconBg: 'bg-emerald-100 dark:bg-emerald-500/20',
    link: 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-500/20'
  },
  INTERNSHIP: {
    backSegment: 'stages',
    backLabel: 'Retour aux candidatures du stage',
    banner: 'bg-purple-50 dark:bg-purple-500/10 border-purple-200 dark:border-purple-500/20',
    iconBg: 'bg-purple-100 dark:bg-purple-500/20',
    link: 'text-purple-600 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-500/20'
  }
}

// Offre (ou stage) liée
const relatedOffer = computed(() => {
  if (!candidature.value) return null
  const offer = getJobOfferById(candidature.value.jobOfferId) ?? candidature.value.jobOffer ?? null
  if (!offer) return null
  const kind = getJobOfferKind(offer)
  return {
    offer,
    kind: jobOfferKindConfig[kind],
    display: kindDisplay[kind],
    backUrl: `/espace-entreprises/${kindDisplay[kind].backSegment}/${offer.id}/candidatures`
  }
})

useHead({
  title: computed(() => candidature.value
    ? `${candidateFullName(candidature.value.candidate)} - Candidature | REPAE`
    : 'Candidature | REPAE'
  )
})

/** Remplace la candidature dans la liste mock (persistance le temps de la session). */
const persist = (updated: Application) => {
  candidature.value = updated
  const index = applicationsList.findIndex(c => c.id === candidatureId)
  if (index !== -1) {
    applicationsList[index] = updated
  }
}

const handleStatusUpdate = (status: ApplicationStatus) => {
  if (!candidature.value) return
  const now = new Date().toISOString()

  persist({
    ...candidature.value,
    status,
    updatedAt: now,
    statusHistory: [...(candidature.value.statusHistory ?? []), { status, changedAt: now }]
  })
}

const handleNoteUpdate = (note: string) => {
  if (!candidature.value) return

  persist({
    ...candidature.value,
    recruiterNote: note,
    updatedAt: new Date().toISOString()
  })
}
</script>

<template>
  <div v-if="candidature" class="max-w-6xl mx-auto">
    <!-- Header -->
    <div class="mb-8">
      <NuxtLink
        v-if="relatedOffer"
        :to="relatedOffer.backUrl"
        class="inline-flex items-center gap-2 text-sm text-repae-gray-500 dark:text-repae-gray-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors mb-4"
      >
        <font-awesome-icon icon="fa-solid fa-arrow-left" />
        {{ relatedOffer.display.backLabel }}
      </NuxtLink>

      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 class="text-2xl md:text-3xl font-bold font-brand text-repae-gray-900 dark:text-white">
            Candidature de {{ candidateFullName(candidature.candidate) }}
          </h1>
          <p v-if="relatedOffer" class="text-repae-gray-500 dark:text-repae-gray-400 mt-1">
            Pour : {{ relatedOffer.offer.title }}
          </p>
        </div>
      </div>
    </div>

    <!-- Offre/Stage summary banner -->
    <div
      v-if="relatedOffer"
      :class="[
        'rounded-xl border p-4 mb-6 flex items-center gap-4',
        relatedOffer.display.banner
      ]"
    >
      <div
        :class="[
          'w-12 h-12 rounded-xl flex items-center justify-center',
          relatedOffer.display.iconBg
        ]"
      >
        <font-awesome-icon
          :icon="relatedOffer.kind.icon"
          :class="relatedOffer.kind.iconColor"
          class="text-xl"
        />
      </div>
      <div class="flex-1">
        <p
          :class="[
            'text-xs font-medium uppercase tracking-wide mb-1',
            relatedOffer.kind.textColor
          ]"
        >
          {{ relatedOffer.kind.longLabel }}
        </p>
        <p class="font-semibold text-repae-gray-900 dark:text-white">
          {{ relatedOffer.offer.title }}
        </p>
      </div>
      <NuxtLink
        :to="relatedOffer.kind.listPath"
        :class="[
          'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
          relatedOffer.display.link
        ]"
      >
        {{ relatedOffer.kind.viewLabel }}
      </NuxtLink>
    </div>

    <!-- Detail component -->
    <EspaceEntreprisesCandidaturesDetail
      :candidature="candidature"
      @update-status="handleStatusUpdate"
      @update-note="handleNoteUpdate"
    />
  </div>

  <!-- Loading/Error state -->
  <div v-else class="max-w-6xl mx-auto text-center py-12">
    <div class="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-repae-gray-700 rounded-full flex items-center justify-center">
      <font-awesome-icon icon="fa-solid fa-inbox" class="text-2xl text-repae-gray-400" />
    </div>
    <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-2">
      Candidature introuvable
    </h2>
    <p class="text-repae-gray-500 dark:text-repae-gray-400 mb-6">
      Cette candidature n'existe pas ou a été supprimée.
    </p>
    <NuxtLink
      to="/espace-entreprises/dashboard"
      class="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium font-brand transition-colors"
    >
      <font-awesome-icon icon="fa-solid fa-home" />
      Retour au dashboard
    </NuxtLink>
  </div>
</template>
