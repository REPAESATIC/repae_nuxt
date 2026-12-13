<script setup lang="ts">
import type { AlumniItem, CountryItem } from '@/composables/useIdentityApi'
import { getCurrentJob } from '~/utils/profile'

definePageMeta({
  layout: 'espace-it'
})

useSeoMeta({
  title: 'Modifier mon profil | Espace IT REPAE'
})

const { fetchMyAlumni, updateMyAlumni, fetchCountries, fetchWorkExperiences } = useIdentityApi()

const isLoading = ref(true)
const error = ref<string | null>(null)
const alumniRaw = ref<AlumniItem | null>(null)

// Données de formulaire — initialisées après chargement
// (noms de champs de `AlumniItem`, voir ProfileEditForm.vue)
const formData = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  photoUrl: '',
  coverPicUrl: '',
  currentPosition: '',
  currentCompany: '',
  countryId: '',
  city: '',
  address: '',
  isOpenToMentoring: false,
  bio: '',
  degree: '',
  portfolioUrl: '',
  linkedinUrl: '',
  xUrl: '',
  githubUrl: '',
})

// Liste des pays depuis l'API (avec ID pour le mapping)
const countriesList = ref<{ id: string; name: string }[]>([])

const loadProfile = async () => {
  isLoading.value = true
  error.value = null

  try {
    // Charger le profil et les pays en parallèle
    const [alumni, countriesResult] = await Promise.all([
      fetchMyAlumni(),
      fetchCountries({ limit: 200 }).catch(() => ({ data: [] as CountryItem[] })),
    ])

    alumniRaw.value = alumni
    countriesList.value = countriesResult.data.map((c) => ({ id: c.id, name: c.name }))

    // Remplir le formulaire avec les données du profil
    formData.firstName = alumni.firstName
    formData.lastName = alumni.lastName
    formData.email = alumni.email || ''
    formData.phoneNumber = alumni.phoneNumber || ''
    formData.photoUrl = alumni.photoUrl || ''
    formData.coverPicUrl = alumni.coverPicUrl || ''
    formData.degree = alumni.degree || ''
    formData.city = alumni.city || ''
    formData.address = alumni.address || ''
    formData.isOpenToMentoring = alumni.isOpenToMentoring
    formData.bio = alumni.bio || ''
    formData.portfolioUrl = alumni.portfolioUrl || ''
    formData.linkedinUrl = alumni.linkedinUrl || ''
    formData.xUrl = alumni.xUrl || ''
    formData.githubUrl = alumni.githubUrl || ''

    // Résoudre le countryId depuis le nom du pays (`AlumniDto` n'expose que le nom)
    if (alumni.country) {
      const match = countriesList.value.find(c => c.name === alumni.country)
      formData.countryId = match?.id || ''
    }

    // Récupérer le poste actuel depuis les expériences
    try {
      const currentJob = getCurrentJob(await fetchWorkExperiences(alumni.id))
      if (currentJob) {
        formData.currentPosition = currentJob.position
        formData.currentCompany = currentJob.companyName
      }
    } catch {
      // Pas critique si les expériences échouent
    }
  } catch (e: any) {
    console.error('Erreur chargement profil:', e)
    error.value = e?.data?.message || 'Impossible de charger le profil.'

    if (e?.response?.status === 401 || e?.statusCode === 401) {
      if (import.meta.client) {
        localStorage.removeItem('it-auth')
        localStorage.removeItem('it-token')
        localStorage.removeItem('it-user')
      }
      navigateTo('/connexion-it')
    }
  } finally {
    isLoading.value = false
  }
}

onMounted(loadProfile)

const isSubmitting = ref(false)
const showSuccessMessage = ref(false)
const submitError = ref<string | null>(null)

// Fichiers d'images reçus du composant enfant
const photoFile = ref<File | null>(null)
const coverFile = ref<File | null>(null)

const onPhotoFileUpdate = (file: File | null) => {
  photoFile.value = file
}
const onCoverFileUpdate = (file: File | null) => {
  coverFile.value = file
}

const handleSubmit = async () => {
  isSubmitting.value = true
  submitError.value = null

  try {
    const hasFiles = photoFile.value || coverFile.value

    if (hasFiles) {
      // Envoi en multipart/form-data (avec fichiers)
      const fd = new FormData()
      fd.append('firstName', formData.firstName)
      fd.append('lastName', formData.lastName)
      if (formData.phoneNumber) fd.append('phoneNumber', formData.phoneNumber)
      if (formData.city) fd.append('city', formData.city)
      if (formData.address) fd.append('address', formData.address)
      if (formData.bio) fd.append('bio', formData.bio)
      if (formData.degree) fd.append('degree', formData.degree)
      if (formData.portfolioUrl) fd.append('portfolioUrl', formData.portfolioUrl)
      if (formData.githubUrl) fd.append('githubUrl', formData.githubUrl)
      if (formData.linkedinUrl) fd.append('linkedinUrl', formData.linkedinUrl)
      if (formData.xUrl) fd.append('xUrl', formData.xUrl)
      fd.append('isOpenToMentoring', String(formData.isOpenToMentoring))
      if (formData.countryId) fd.append('countryId', formData.countryId)

      // Fichiers images
      if (photoFile.value) fd.append('photoFile', photoFile.value)
      if (coverFile.value) fd.append('coverPicFile', coverFile.value)

      await updateMyAlumni(fd)
    } else {
      // Envoi JSON classique (sans fichiers)
      await updateMyAlumni({
        firstName: formData.firstName,
        lastName: formData.lastName,
        phoneNumber: formData.phoneNumber || undefined,
        city: formData.city || undefined,
        address: formData.address || undefined,
        bio: formData.bio || undefined,
        degree: formData.degree || undefined,
        photoUrl: formData.photoUrl || undefined,
        coverPicUrl: formData.coverPicUrl || undefined,
        portfolioUrl: formData.portfolioUrl || undefined,
        githubUrl: formData.githubUrl || undefined,
        linkedinUrl: formData.linkedinUrl || undefined,
        xUrl: formData.xUrl || undefined,
        isOpenToMentoring: formData.isOpenToMentoring,
        countryId: formData.countryId || undefined,
      })
    }

    showSuccessMessage.value = true
    setTimeout(() => {
      showSuccessMessage.value = false
    }, 3000)
  } catch (e: any) {
    console.error('Erreur sauvegarde profil:', e)
    const msg = e?.data?.message
    submitError.value = Array.isArray(msg) ? msg[0] : (msg || 'Erreur lors de la sauvegarde du profil.')
  } finally {
    isSubmitting.value = false
  }
}

const handleCancel = () => {
  navigateTo('/espace-it/profil')
}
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
      <font-awesome-icon icon="fa-solid fa-chevron-right" class="text-xs text-repae-gray-400" />
      <NuxtLink
        to="/espace-it/profil"
        class="text-repae-gray-500 dark:text-repae-gray-400 hover:text-repae-blue-500 transition-colors"
      >
        Mon profil
      </NuxtLink>
      <font-awesome-icon icon="fa-solid fa-chevron-right" class="text-xs text-repae-gray-400" />
      <span class="text-repae-gray-900 dark:text-white">Modifier</span>
    </nav>

    <!-- Page Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold font-brand text-repae-gray-900 dark:text-white">
          Modifier mon profil
        </h1>
        <p class="text-sm text-repae-gray-600 dark:text-repae-gray-400 mt-1">
          Mettez à jour vos informations personnelles et professionnelles
        </p>
      </div>
    </div>

    <!-- État de chargement -->
    <div v-if="isLoading" class="flex flex-col items-center justify-center py-20">
      <font-awesome-icon icon="fa-solid fa-spinner" class="animate-spin text-3xl text-repae-blue-500 mb-3" />
      <span class="text-repae-gray-500 dark:text-repae-gray-400 font-brand">Chargement du profil...</span>
    </div>

    <!-- État d'erreur chargement -->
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

    <template v-else>
      <!-- Success Message -->
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div
          v-if="showSuccessMessage"
          class="bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/30 rounded-xl p-4 flex items-center gap-3"
        >
          <font-awesome-icon icon="fa-solid fa-check-circle" class="text-green-500 text-lg" />
          <p class="text-green-700 dark:text-green-400 font-brand">
            Votre profil a été mis à jour avec succès !
          </p>
        </div>
      </Transition>

      <!-- Erreur de soumission -->
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div
          v-if="submitError"
          class="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 rounded-xl p-4 flex items-center gap-3"
        >
          <font-awesome-icon icon="fa-solid fa-exclamation-circle" class="text-red-500 text-lg" />
          <p class="text-red-700 dark:text-red-400 font-brand">{{ submitError }}</p>
        </div>
      </Transition>

      <!-- Edit Form -->
      <EspaceItProfilProfileEditForm
        :form-data="formData"
        :is-submitting="isSubmitting"
        :countries="countriesList"
        @submit="handleSubmit"
        @cancel="handleCancel"
        @update:photo-file="onPhotoFileUpdate"
        @update:cover-file="onCoverFileUpdate"
      />
    </template>
  </div>
</template>
