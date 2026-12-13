<script setup lang="ts">
import { getItProfileById } from '~/data/espace-entreprises/profils-it'

definePageMeta({
  layout: 'espace-entreprises',
  middleware: ['auth-entreprise']
})

const route = useRoute()
const profileId = route.params.id as string

// Équivalent de GET /alumnis/:id (+ parcours) — mock
const profile = computed(() => getItProfileById(profileId))

// 404 handling
if (!profile.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Profil non trouvé'
  })
}

useHead({
  title: `${profile.value.firstName} ${profile.value.lastName} - Profil IT | REPAE`
})

// Coordonnées affichées seulement si l'alumni l'accepte (préférences hors AlumniDto)
const visibleEmail = computed(() => (profile.value?.isEmailVisible ? profile.value.email : undefined))
const visiblePhone = computed(() => (profile.value?.isPhoneVisible ? profile.value.phoneNumber : undefined))

// Actions handlers
const handleContact = () => {
  if (visibleEmail.value) {
    window.location.href = `mailto:${visibleEmail.value}`
  }
}

const handleDownloadCV = () => {
  // In real app, this would trigger CV PDF generation/download
  alert('Fonctionnalité de téléchargement du CV - à implémenter')
}
</script>

<template>
  <div v-if="profile" class="max-w-6xl mx-auto">
    <!-- Back button -->
    <NuxtLink
      to="/espace-entreprises/consulter-it"
      class="inline-flex items-center gap-2 text-repae-gray-500 dark:text-repae-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 mb-6 transition-colors"
    >
      <font-awesome-icon icon="fa-solid fa-arrow-left" />
      Retour aux profils IT
    </NuxtLink>

    <!-- Profile Header -->
    <EspaceEntreprisesConsulterItProfileHeader
      :profile="profile"
      @contact="handleContact"
      @download-cv="handleDownloadCV"
    />

    <!-- Main content -->
    <div class="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Left column - Main content -->
      <div class="lg:col-span-2 space-y-6">
        <!-- About -->
        <EspaceEntreprisesConsulterItProfileAbout :profile="profile" />

        <!-- Experiences -->
        <EspaceEntreprisesConsulterItProfileExperiences
          :experiences="profile.experiences"
        />

        <!-- Formations & Certifications -->
        <EspaceEntreprisesConsulterItProfileFormations
          :educations="profile.educations"
          :certifications="profile.certifications"
        />
      </div>

      <!-- Right column - Sidebar -->
      <div class="space-y-6">
        <!-- Contact -->
        <EspaceEntreprisesConsulterItProfileContact
          :email="visibleEmail"
          :phone-number="visiblePhone"
          :linkedin-url="profile.linkedinUrl"
          :github-url="profile.githubUrl"
          :x-url="profile.xUrl"
          :portfolio-url="profile.portfolioUrl"
        />

        <!-- Competences -->
        <EspaceEntreprisesConsulterItProfileCompetences
          :skills="profile.skills ?? []"
        />

        <!-- Projets section (if available) -->
        <div
          v-if="profile.projects.length > 0"
          class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6"
        >
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-rocket" class="text-emerald-500" />
            Projets
          </h2>

          <div class="space-y-4">
            <div
              v-for="project in profile.projects"
              :key="project.id"
              class="p-4 bg-gray-50 dark:bg-repae-gray-900 rounded-xl"
            >
              <div class="flex items-start justify-between gap-2 mb-2">
                <h3 class="font-medium text-repae-gray-900 dark:text-white text-sm">
                  {{ project.title }}
                </h3>
                <a
                  v-if="project.projectUrl"
                  :href="project.projectUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-emerald-500 hover:text-emerald-600 transition-colors"
                >
                  <font-awesome-icon icon="fa-solid fa-external-link-alt" class="text-xs" />
                </a>
              </div>
              <p class="text-xs text-repae-gray-500 dark:text-repae-gray-400 mb-3">
                {{ project.description }}
              </p>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="skill in project.skills ?? []"
                  :key="skill.id"
                  class="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 rounded text-xs"
                >
                  {{ skill.name }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Localisation -->
        <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-map-marker-alt" class="text-emerald-500" />
            Localisation
          </h2>
          <div class="space-y-2">
            <p class="font-medium text-repae-gray-900 dark:text-white">
              {{ profile.city }}
            </p>
            <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
              {{ profile.country }}
            </p>
          </div>
        </div>

        <!-- Actions rapides -->
        <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-bolt" class="text-emerald-500" />
            Actions rapides
          </h2>
          <div class="space-y-2">
            <a
              v-if="visibleEmail"
              :href="`mailto:${visibleEmail}`"
              class="flex items-center gap-2 w-full px-4 py-2.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium text-sm rounded-xl hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors"
            >
              <font-awesome-icon icon="fa-solid fa-envelope" />
              Envoyer un email
            </a>
            <a
              v-if="visiblePhone"
              :href="`tel:${visiblePhone}`"
              class="flex items-center gap-2 w-full px-4 py-2.5 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium text-sm rounded-xl hover:bg-blue-100 dark:hover:bg-blue-500/20 transition-colors"
            >
              <font-awesome-icon icon="fa-solid fa-phone" />
              Appeler
            </a>
            <button
              type="button"
              class="flex items-center gap-2 w-full px-4 py-2.5 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-700 dark:text-repae-gray-300 font-medium text-sm rounded-xl hover:bg-gray-200 dark:hover:bg-repae-gray-600 transition-colors cursor-pointer"
              @click="handleDownloadCV"
            >
              <font-awesome-icon icon="fa-solid fa-file-pdf" />
              Télécharger le CV
            </button>
            <button
              type="button"
              class="flex items-center gap-2 w-full px-4 py-2.5 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-700 dark:text-repae-gray-300 font-medium text-sm rounded-xl hover:bg-gray-200 dark:hover:bg-repae-gray-600 transition-colors cursor-pointer"
            >
              <font-awesome-icon icon="fa-solid fa-share" />
              Partager le profil
            </button>
          </div>
        </div>

        <!-- Profile stats -->
        <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-chart-line" class="text-emerald-500" />
            Statistiques
          </h2>

          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
                Vues du profil
              </span>
              <span class="font-semibold text-repae-gray-900 dark:text-white">
                {{ profile.viewCount }}
              </span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
                Dernière mise à jour
              </span>
              <span class="font-medium text-repae-gray-900 dark:text-white text-sm">
                {{ new Date(profile.updatedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
