<script setup lang="ts">
import type { AlumniItem, WorkExperienceItem, EducationItem, ProjectItem } from '~/composables/useIdentityApi'
import { getCurrentJob } from '~/utils/profile'

const props = defineProps<{
  alumni: AlumniItem
  experiences: WorkExperienceItem[]
  educations: EducationItem[]
  projects: ProjectItem[]
}>()

const skills = computed(() => props.alumni.skills ?? [])
const currentJob = computed(() => getCurrentJob(props.experiences))
</script>

<template>
  <div class="space-y-6">
    <!-- Profile Header -->
    <EspaceItProfilProfileHeader :alumni="alumni" :current-job="currentJob" :editable="false" />

    <!-- Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Main Content -->
      <div class="lg:col-span-2 space-y-6">
        <!-- À propos -->
        <EspaceItProfilProfileAbout
          v-if="alumni.bio"
          :bio="alumni.bio"
        />

        <!-- Formations -->
        <EspaceItProfilProfileFormation
          v-if="educations.length > 0"
          :educations="educations"
        />

        <!-- Expériences professionnelles -->
        <EspaceItProfilProfileExperience
          v-if="experiences.length > 0"
          :experiences="experiences"
        />

        <!-- Portfolio -->
        <EspaceItProfilProfilePortfolio
          v-if="projects.length > 0"
          :projects="projects"
        />

        <!-- Message si aucun contenu détaillé -->
        <div
          v-if="!alumni.bio && educations.length === 0 && experiences.length === 0 && projects.length === 0"
          class="bg-white dark:bg-repae-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-repae-gray-700 text-center"
        >
          <font-awesome-icon icon="fa-solid fa-info-circle" class="text-2xl text-repae-gray-300 dark:text-repae-gray-600 mb-3" />
          <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400 font-brand">
            Cet alumni n'a pas encore complété son profil détaillé.
          </p>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <!-- Contact Info -->
        <EspaceItProfilProfileContact :alumni="alumni" />

        <!-- Compétences -->
        <EspaceItProfilProfileCompetences
          v-if="skills.length > 0"
          :skills="skills"
        />
      </div>
    </div>
  </div>
</template>
