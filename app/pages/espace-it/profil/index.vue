<script setup lang="ts">
import type { AlumniItem, WorkExperienceItem, EducationItem, ProjectItem } from '@/composables/useIdentityApi'
import { getCurrentJob } from '~/utils/profile'

definePageMeta({
  layout: 'espace-it'
})

const {
  fetchMyAlumni,
  fetchWorkExperiences,
  fetchEducations,
  fetchProjects,
} = useIdentityApi()

const { handleAuthError } = useItAuth()

// État réactif (types de identity-service, sans conversion)
const isLoading = ref(true)
const error = ref<string | null>(null)
const alumni = ref<AlumniItem | null>(null)
const experiences = ref<WorkExperienceItem[]>([])
const educations = ref<EducationItem[]>([])
const projects = ref<ProjectItem[]>([])

const alumniId = computed(() => alumni.value?.id ?? '')
const skills = computed(() => alumni.value?.skills ?? [])
// Poste actuel : dérivé de l'expérience sans date de fin (pas stocké sur l'alumni)
const currentJob = computed(() => getCurrentJob(experiences.value))

// Modals
const showAboutModal = ref(false)
const showFormationModal = ref(false)
const showExperienceModal = ref(false)
const showPortfolioModal = ref(false)
const showCompetenceModal = ref(false)
const showContactModal = ref(false)

const onSectionSaved = async () => {
  showAboutModal.value = false
  showFormationModal.value = false
  showExperienceModal.value = false
  showPortfolioModal.value = false
  showCompetenceModal.value = false
  showContactModal.value = false
  await loadProfile()
}

const loadProfile = async () => {
  isLoading.value = true
  error.value = null

  try {
    // 1. Récupérer le profil alumni authentifié
    const me = await fetchMyAlumni()

    // 2. Récupérer les données liées en parallèle
    const [workExps, edus, projs] = await Promise.all([
      // Une section en échec ne doit pas vider tout le profil, mais l'erreur doit rester visible
      // en console : un 401 silencieux ici se manifestait par des listes vides sans explication.
      fetchWorkExperiences(me.id).catch((e) => { console.error('Erreur chargement expériences:', e); return [] }),
      fetchEducations(me.id).catch((e) => { console.error('Erreur chargement formations:', e); return [] }),
      fetchProjects(me.id).catch((e) => { console.error('Erreur chargement portfolio:', e); return [] }),
    ])

    alumni.value = me
    experiences.value = workExps
    educations.value = edus
    projects.value = projs
  } catch (e: any) {
    console.error('Erreur chargement profil:', e)

    // Session expirée ou invalide : on redirige vers la connexion sans afficher le message
    // brut de l'API (« Vous devez être authentifié pour accéder à cette ressource. »), qui
    // n'apprend rien à l'utilisateur et lui laisse croire à une panne.
    if (handleAuthError(e)) return

    error.value = e?.data?.message || 'Impossible de charger le profil.'
  } finally {
    isLoading.value = false
  }
}

onMounted(loadProfile)

// SEO meta dynamique
useSeoMeta({
  title: computed(() =>
    alumni.value
      ? `${alumni.value.firstName} ${alumni.value.lastName} - Mon Profil | Espace IT REPAE`
      : 'Mon Profil | Espace IT REPAE'
  ),
})
</script>

<template>
  <div class="space-y-6">
    <!-- Breadcrumb -->
    <nav class="flex items-center gap-2 text-sm font-brand">
      <NuxtLink
        to="/espace-it"
        class="text-repae-gray-500 dark:text-repae-gray-400 hover:text-repae-blue-500 transition-colors"
      >
        Tableau de bord
      </NuxtLink>
      <font-awesome-icon
        icon="fa-solid fa-chevron-right"
        class="text-xs text-repae-gray-400"
      />
      <span class="text-repae-gray-900 dark:text-white">Mon profil</span>
    </nav>

    <!-- État de chargement -->
    <div v-if="isLoading" class="flex flex-col items-center justify-center py-20">
      <font-awesome-icon icon="fa-solid fa-spinner" class="animate-spin text-3xl text-repae-blue-500 mb-3" />
      <span class="text-repae-gray-500 dark:text-repae-gray-400 font-brand">Chargement du profil...</span>
    </div>

    <!-- État d'erreur -->
    <div
      v-else-if="error"
      class="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 rounded-xl p-6 text-center"
    >
      <font-awesome-icon icon="fa-solid fa-exclamation-triangle" class="text-3xl text-red-500 mb-3" />
      <p class="text-red-700 dark:text-red-400 font-brand">{{ error }}</p>
      <button
        @click="loadProfile"
        class="mt-4 px-4 py-2 bg-repae-blue-500 hover:bg-repae-blue-600 text-white rounded-lg font-brand text-sm transition-colors cursor-pointer"
      >
        Réessayer
      </button>
    </div>

    <!-- Contenu du profil -->
    <template v-else-if="alumni">
      <!-- Profile Header -->
      <EspaceItProfilProfileHeader :alumni="alumni" :current-job="currentJob" />

      <!-- Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-6">
          <!-- About -->
          <EspaceItProfilProfileAbout :bio="alumni.bio" @edit="showAboutModal = true" />

          <!-- Formations -->
          <EspaceItProfilProfileFormation :educations="educations" @edit="showFormationModal = true" />

          <!-- Expériences professionnelles -->
          <EspaceItProfilProfileExperience :experiences="experiences" @edit="showExperienceModal = true" />

          <!-- Portfolio -->
          <EspaceItProfilProfilePortfolio :projects="projects" @edit="showPortfolioModal = true" />
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
          <!-- Contact Info -->
          <EspaceItProfilProfileContact :alumni="alumni" @edit="showContactModal = true" />

          <!-- Compétences -->
          <EspaceItProfilProfileCompetences :skills="skills" @edit="showCompetenceModal = true" />
        </div>
      </div>

      <!-- Modals CRUD -->
      <EspaceItProfilProfileSectionModal
        :show="showAboutModal"
        title="À propos"
        icon="fa-solid fa-user"
        @close="showAboutModal = false"
      >
        <EspaceItProfilProfileAboutManager @saved="onSectionSaved" />
      </EspaceItProfilProfileSectionModal>

      <EspaceItProfilProfileSectionModal
        :show="showContactModal"
        title="Coordonnées"
        icon="fa-solid fa-address-book"
        @close="showContactModal = false"
      >
        <EspaceItProfilProfileContactManager
          :alumni="alumni"
          @saved="onSectionSaved"
        />
      </EspaceItProfilProfileSectionModal>

      <EspaceItProfilProfileSectionModal
        :show="showFormationModal"
        title="Formations"
        icon="fa-solid fa-graduation-cap"
        @close="showFormationModal = false"
      >
        <EspaceItProfilProfileFormationManager
          :educations="educations"
          :alumni-id="alumniId"
          @saved="onSectionSaved"
        />
      </EspaceItProfilProfileSectionModal>

      <EspaceItProfilProfileSectionModal
        :show="showExperienceModal"
        title="Expériences professionnelles"
        icon="fa-solid fa-briefcase"
        @close="showExperienceModal = false"
      >
        <EspaceItProfilProfileExperienceManager
          :experiences="experiences"
          :alumni-id="alumniId"
          @saved="onSectionSaved"
        />
      </EspaceItProfilProfileSectionModal>

      <EspaceItProfilProfileSectionModal
        :show="showPortfolioModal"
        title="Portfolio"
        icon="fa-solid fa-layer-group"
        @close="showPortfolioModal = false"
      >
        <EspaceItProfilProfilePortfolioManager
          :projects="projects"
          :alumni-id="alumniId"
          @saved="onSectionSaved"
        />
      </EspaceItProfilProfileSectionModal>

      <EspaceItProfilProfileSectionModal
        :show="showCompetenceModal"
        title="Compétences"
        icon="fa-solid fa-star"
        @close="showCompetenceModal = false"
      >
        <EspaceItProfilProfileCompetenceManager
          :skills="skills"
          :alumni-id="alumniId"
          @saved="onSectionSaved"
        />
      </EspaceItProfilProfileSectionModal>
    </template>
  </div>
</template>
