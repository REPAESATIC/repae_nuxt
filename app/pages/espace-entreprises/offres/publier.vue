<script setup lang="ts">
import type { JobOfferFormData } from '~/components/espace-entreprises/offres/Form.vue'
import { contractTypeConfig } from '~/utils/labels'
import { educationLevelConfig, experienceLevelConfig, formatSalary, workModeConfig } from '~/utils/job-labels'

definePageMeta({
  layout: 'espace-entreprises',
  middleware: ['auth-entreprise']
})

useHead({
  title: 'Publier une offre - Espace Entreprises | REPAE'
})

const router = useRouter()
const isSuccess = ref(false)
const showPreview = ref(false)
const previewData = ref<JobOfferFormData | null>(null)

const previewSalary = computed(() =>
  previewData.value
    ? formatSalary({
        salaryMin: previewData.value.salaryMin,
        salaryMax: previewData.value.salaryMax,
        currency: previewData.value.currency,
        salaryPeriod: 'MONTH'
      })
    : null
)

const handleSubmit = (data: JobOfferFormData) => {
  console.log('Offre publiée :', data)
  isSuccess.value = true
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const handlePreview = (data: JobOfferFormData) => {
  previewData.value = data
  showPreview.value = true
}

const closePreview = () => {
  showPreview.value = false
  previewData.value = null
}

const goToDashboard = () => {
  router.push('/espace-entreprises/dashboard')
}

const publishNewOffer = () => {
  isSuccess.value = false
}
</script>

<template>
  <div class="max-w-4xl mx-auto">
    <!-- Header -->
    <div class="mb-8">
      <NuxtLink
        to="/espace-entreprises/dashboard"
        class="inline-flex items-center gap-2 text-sm text-repae-gray-500 dark:text-repae-gray-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors mb-4"
      >
        <font-awesome-icon icon="fa-solid fa-arrow-left" />
        Retour au tableau de bord
      </NuxtLink>
      <h1 class="text-2xl md:text-3xl font-bold font-brand text-repae-gray-900 dark:text-white">
        Publier une offre d'emploi
      </h1>
      <p class="text-repae-gray-500 dark:text-repae-gray-400 mt-2">
        Trouvez les meilleurs talents IT pour votre entreprise
      </p>
    </div>

    <!-- Success State -->
    <div v-if="isSuccess" class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-8 text-center">
      <div class="w-20 h-20 mx-auto mb-6 bg-emerald-100 dark:bg-emerald-500/20 rounded-full flex items-center justify-center">
        <font-awesome-icon icon="fa-solid fa-check" class="text-4xl text-emerald-500" />
      </div>
      <h2 class="text-2xl font-bold font-brand text-repae-gray-900 dark:text-white mb-2">
        Offre publiée avec succès !
      </h2>
      <p class="text-repae-gray-500 dark:text-repae-gray-400 mb-8 max-w-md mx-auto">
        Votre offre d'emploi est maintenant visible par les professionnels IT de notre réseau. Vous recevrez une notification pour chaque nouvelle candidature.
      </p>
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button
          type="button"
          class="w-full sm:w-auto px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium font-brand transition-colors cursor-pointer flex items-center justify-center gap-2"
          @click="goToDashboard"
        >
          <font-awesome-icon icon="fa-solid fa-home" />
          Retour au tableau de bord
        </button>
        <button
          type="button"
          class="w-full sm:w-auto px-6 py-3 border-2 border-emerald-500 text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 rounded-xl font-medium font-brand transition-colors cursor-pointer flex items-center justify-center gap-2"
          @click="publishNewOffer"
        >
          <font-awesome-icon icon="fa-solid fa-plus" />
          Publier une autre offre
        </button>
      </div>
    </div>

    <!-- Form -->
    <EspaceEntreprisesOffresForm
      v-else
      @submit="handleSubmit"
      @preview="handlePreview"
    />

    <!-- Preview Modal -->
    <Teleport to="body">
      <div
        v-if="showPreview && previewData"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <!-- Overlay -->
        <div
          class="absolute inset-0 bg-black/50 backdrop-blur-sm"
          @click="closePreview"
        />

        <!-- Modal content -->
        <div class="relative bg-white dark:bg-repae-gray-800 rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <!-- Modal header -->
          <div class="sticky top-0 bg-white dark:bg-repae-gray-800 border-b border-gray-200 dark:border-repae-gray-700 p-4 flex items-center justify-between">
            <h3 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white">
              Aperçu de l'offre
            </h3>
            <button
              type="button"
              class="p-2 text-repae-gray-400 hover:text-repae-gray-600 dark:hover:text-repae-gray-300 transition-colors cursor-pointer"
              @click="closePreview"
            >
              <font-awesome-icon icon="fa-solid fa-times" class="text-xl" />
            </button>
          </div>

          <!-- Modal body -->
          <div class="p-6 space-y-6">
            <!-- Titre et type -->
            <div>
              <h4 class="text-xl font-bold font-brand text-repae-gray-900 dark:text-white mb-2">
                {{ previewData.title || 'Titre du poste' }}
              </h4>
              <div class="flex flex-wrap items-center gap-2">
                <span
                  v-if="previewData.contractType"
                  class="px-3 py-1 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 rounded-full text-sm font-medium"
                >
                  {{ contractTypeConfig[previewData.contractType].label }}
                </span>
                <span
                  v-if="previewData.workMode"
                  class="px-3 py-1 bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 rounded-full text-sm font-medium"
                >
                  {{ workModeConfig[previewData.workMode].label }}
                </span>
                <span
                  v-if="previewData.experienceLevel"
                  class="px-3 py-1 bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-400 rounded-full text-sm font-medium"
                >
                  {{ experienceLevelConfig[previewData.experienceLevel].label }}
                </span>
              </div>
            </div>

            <!-- Localisation -->
            <div v-if="previewData.city" class="flex items-center gap-2 text-repae-gray-500 dark:text-repae-gray-400">
              <font-awesome-icon icon="fa-solid fa-map-marker-alt" />
              <span>{{ previewData.city }}, {{ previewData.country }}</span>
            </div>

            <!-- Salaire -->
            <div v-if="previewSalary" class="flex items-center gap-2 text-repae-gray-500 dark:text-repae-gray-400">
              <font-awesome-icon icon="fa-solid fa-money-bill-wave" />
              <span>{{ previewSalary }}</span>
            </div>

            <!-- Description -->
            <div v-if="previewData.description">
              <h5 class="font-semibold font-brand text-repae-gray-900 dark:text-white mb-2">
                Description du poste
              </h5>
              <p class="text-repae-gray-600 dark:text-repae-gray-400 whitespace-pre-line">
                {{ previewData.description }}
              </p>
            </div>

            <!-- Profil recherché -->
            <div v-if="previewData.candidateProfile">
              <h5 class="font-semibold font-brand text-repae-gray-900 dark:text-white mb-2">
                Profil recherché
              </h5>
              <p class="text-repae-gray-600 dark:text-repae-gray-400 whitespace-pre-line">
                {{ previewData.candidateProfile }}
              </p>
            </div>

            <!-- Compétences -->
            <div v-if="previewData.requiredSkillNames.length > 0 && previewData.requiredSkillNames[0]">
              <h5 class="font-semibold font-brand text-repae-gray-900 dark:text-white mb-2">
                Compétences requises
              </h5>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="comp in previewData.requiredSkillNames.filter(c => c)"
                  :key="comp"
                  class="px-3 py-1 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-700 dark:text-repae-gray-300 rounded-full text-sm"
                >
                  {{ comp }}
                </span>
              </div>
            </div>

            <!-- Niveau d'études -->
            <div v-if="previewData.requiredEducationLevel">
              <h5 class="font-semibold font-brand text-repae-gray-900 dark:text-white mb-2">
                Niveau d'études requis
              </h5>
              <p class="text-repae-gray-600 dark:text-repae-gray-400">
                {{ educationLevelConfig[previewData.requiredEducationLevel].label }}
              </p>
            </div>

            <!-- Date limite -->
            <div v-if="previewData.applicationDeadline" class="flex items-center gap-2 text-repae-gray-500 dark:text-repae-gray-400">
              <font-awesome-icon icon="fa-solid fa-calendar" />
              <span>Date limite : {{ new Date(previewData.applicationDeadline).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) }}</span>
            </div>
          </div>

          <!-- Modal footer -->
          <div class="sticky bottom-0 bg-white dark:bg-repae-gray-800 border-t border-gray-200 dark:border-repae-gray-700 p-4">
            <button
              type="button"
              class="w-full px-6 py-3 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-600 dark:text-repae-gray-300 hover:bg-gray-200 dark:hover:bg-repae-gray-600 font-medium font-brand rounded-xl transition-colors cursor-pointer"
              @click="closePreview"
            >
              Fermer l'aperçu
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
