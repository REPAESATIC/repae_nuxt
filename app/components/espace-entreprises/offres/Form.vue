<script setup lang="ts">
import type { EducationLevel, ExperienceLevel, JobContractType, WorkMode } from '~/types/job'
import { contractTypeConfig } from '~/utils/labels'
import { educationLevelConfig, experienceLevelConfig, workModeConfig } from '~/utils/job-labels'

const emit = defineEmits<{
  (e: 'submit', data: JobOfferFormData): void
  (e: 'preview', data: JobOfferFormData): void
}>()

// Données du formulaire (noms alignés sur `JobOffer`, types/job.ts)
export interface JobOfferFormData {
  // Section 1 - Poste
  title: string
  contractType: JobContractType | null
  description: string
  candidateProfile: string

  // Section 2 - Conditions
  city: string
  country: string
  workMode: WorkMode | null
  salaryMin: number | null
  salaryMax: number | null
  /** Code ISO 4217 ('XOF' affiché « FCFA »). */
  currency: string
  /** Date limite (YYYY-MM-DD, champ date). */
  applicationDeadline: string

  // Section 3 - Compétences
  /** Noms saisis librement — à rapprocher du catalogue `Skill` côté backend. */
  requiredSkillNames: string[]
  experienceLevel: ExperienceLevel | null
  /** `null` = sans diplôme requis. */
  requiredEducationLevel: EducationLevel | null
}

// Form state
const currentStep = ref(1)
const totalSteps = 3
const isSubmitting = ref(false)

const form = reactive<JobOfferFormData>({
  // Section 1
  title: '',
  contractType: null,
  description: '',
  candidateProfile: '',

  // Section 2
  city: '',
  country: 'Côte d\'Ivoire',
  workMode: null,
  salaryMin: null,
  salaryMax: null,
  currency: 'XOF',
  applicationDeadline: '',

  // Section 3
  requiredSkillNames: [''],
  experienceLevel: null,
  requiredEducationLevel: null
})

// Choix du niveau d'études : '' = non renseigné, 'NONE' = sans diplôme requis
const educationChoice = ref<EducationLevel | 'NONE' | ''>('')
watch(educationChoice, (value) => {
  form.requiredEducationLevel = value === '' || value === 'NONE' ? null : value
})

// Validation errors
const errors = reactive<Record<string, string>>({})

// Options — les stages sont gérés séparément (INTERNSHIP exclu)
const OFFER_CONTRACT_TYPES: JobContractType[] = ['CDI', 'CDD', 'FREELANCE', 'CONSULTANT']
const typesContrat = OFFER_CONTRACT_TYPES.map(value => ({
  value,
  label: contractTypeConfig[value].label
}))

const niveauxExperience = (Object.keys(experienceLevelConfig) as ExperienceLevel[]).map(value => ({
  value,
  label: `${experienceLevelConfig[value].label} (${experienceLevelConfig[value].years})`
}))

const modesRemote = (Object.keys(workModeConfig) as WorkMode[]).map(value => ({
  value,
  label: workModeConfig[value].label
}))

const paysOptions = [
  'Côte d\'Ivoire',
  'Sénégal',
  'Cameroun',
  'Burkina Faso',
  'Mali',
  'Bénin',
  'Togo',
  'Niger',
  'Guinée',
  'Gabon',
  'France',
  'Canada',
  'Autre'
]

const niveauxEtudes = (Object.keys(educationLevelConfig) as EducationLevel[]).map(value => ({
  value,
  label: educationLevelConfig[value].label
}))

// Array field management
const addCompetence = () => {
  form.requiredSkillNames.push('')
}

const removeCompetence = (index: number) => {
  if (form.requiredSkillNames.length > 1) {
    form.requiredSkillNames.splice(index, 1)
  }
}

const updateCompetence = (index: number, value: string) => {
  form.requiredSkillNames[index] = value
}

// Clean array (remove empty items)
const cleanArray = (arr: string[]): string[] => {
  return arr.filter(item => item.trim() !== '')
}

// Validation functions
const validateStep1 = () => {
  const newErrors: Record<string, string> = {}

  if (!form.title.trim()) {
    newErrors.title = 'Le titre du poste est requis'
  } else if (form.title.length < 5) {
    newErrors.title = 'Le titre doit contenir au moins 5 caractères'
  }

  if (!form.contractType) {
    newErrors.contractType = 'Le type de contrat est requis'
  }

  if (!form.description.trim()) {
    newErrors.description = 'La description du poste est requise'
  } else if (form.description.length < 100) {
    newErrors.description = 'La description doit contenir au moins 100 caractères'
  }

  if (!form.candidateProfile.trim()) {
    newErrors.candidateProfile = 'Le profil recherché est requis'
  } else if (form.candidateProfile.length < 50) {
    newErrors.candidateProfile = 'Le profil recherché doit contenir au moins 50 caractères'
  }

  Object.keys(errors).forEach(key => delete errors[key])
  Object.assign(errors, newErrors)
  return Object.keys(newErrors).length === 0
}

const validateStep2 = () => {
  const newErrors: Record<string, string> = {}

  if (!form.city.trim()) {
    newErrors.city = 'La ville est requise'
  }

  if (!form.country) {
    newErrors.country = 'Le pays est requis'
  }

  if (!form.workMode) {
    newErrors.workMode = 'Le mode de travail est requis'
  }

  if (!form.applicationDeadline) {
    newErrors.applicationDeadline = 'La date limite est requise'
  } else {
    const expDate = new Date(form.applicationDeadline)
    const today = new Date()
    if (expDate <= today) {
      newErrors.applicationDeadline = 'La date limite doit être dans le futur'
    }
  }

  if (form.salaryMin && form.salaryMax && form.salaryMin > form.salaryMax) {
    newErrors.salaryMax = 'Le salaire maximum doit être supérieur au minimum'
  }

  Object.keys(errors).forEach(key => delete errors[key])
  Object.assign(errors, newErrors)
  return Object.keys(newErrors).length === 0
}

const validateStep3 = () => {
  const newErrors: Record<string, string> = {}

  const cleanedCompetences = cleanArray(form.requiredSkillNames)
  if (cleanedCompetences.length < 2) {
    newErrors.requiredSkillNames = 'Ajoutez au moins 2 compétences requises'
  }

  if (!form.experienceLevel) {
    newErrors.experienceLevel = 'Le niveau d\'expérience est requis'
  }

  if (!educationChoice.value) {
    newErrors.requiredEducationLevel = 'Le niveau d\'études est requis'
  }

  Object.keys(errors).forEach(key => delete errors[key])
  Object.assign(errors, newErrors)
  return Object.keys(newErrors).length === 0
}

// Navigation
const nextStep = () => {
  let isValid = false

  if (currentStep.value === 1) {
    isValid = validateStep1()
  } else if (currentStep.value === 2) {
    isValid = validateStep2()
  }

  if (isValid && currentStep.value < totalSteps) {
    currentStep.value++
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const prevStep = () => {
  Object.keys(errors).forEach(key => delete errors[key])
  if (currentStep.value > 1) {
    currentStep.value--
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

const goToStep = (step: number) => {
  if (step < currentStep.value) {
    currentStep.value = step
    Object.keys(errors).forEach(key => delete errors[key])
  }
}

// Get cleaned form data
const getCleanedFormData = (): JobOfferFormData => {
  return {
    ...form,
    requiredSkillNames: cleanArray(form.requiredSkillNames)
  }
}

// Submit
const handleSubmit = async () => {
  if (!validateStep3()) {
    return
  }

  isSubmitting.value = true

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500))

  isSubmitting.value = false
  emit('submit', getCleanedFormData())
}

// Preview
const handlePreview = () => {
  emit('preview', getCleanedFormData())
}

// Min date for expiration (tomorrow)
const minExpirationDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split('T')[0]
})
</script>

<template>
  <div class="w-full">
    <!-- Steps indicator -->
    <EspaceEntreprisesOffresFormSteps
      :current-step="currentStep"
      :total-steps="totalSteps"
      class="mb-8"
    />

    <!-- Form -->
    <form @submit.prevent="currentStep === totalSteps ? handleSubmit() : nextStep()">
      <!-- Section 1: Poste -->
      <div v-show="currentStep === 1" class="space-y-6">
        <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-briefcase" class="text-emerald-500" />
            Informations du poste
          </h2>

          <div class="space-y-6">
            <!-- Titre -->
            <div>
              <label for="title" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Titre du poste <span class="text-red-500">*</span>
              </label>
              <input
                id="title"
                v-model="form.title"
                type="text"
                placeholder="Ex : Développeur Full Stack Senior"
                :class="[
                  'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors focus:outline-none focus:ring-2',
                  errors.title
                    ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/20 focus:border-emerald-500'
                ]"
              />
              <p v-if="errors.title" class="mt-1 text-sm text-red-500">{{ errors.title }}</p>
            </div>

            <!-- Type de contrat -->
            <div>
              <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Type de contrat <span class="text-red-500">*</span>
              </label>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                <label
                  v-for="type in typesContrat"
                  :key="type.value"
                  :class="[
                    'flex items-center justify-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all text-center',
                    form.contractType === type.value
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : 'border-gray-200 dark:border-repae-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700 text-repae-gray-700 dark:text-repae-gray-300'
                  ]"
                >
                  <input
                    v-model="form.contractType"
                    type="radio"
                    :value="type.value"
                    class="sr-only"
                  />
                  <span class="font-medium font-brand text-sm">{{ type.label }}</span>
                </label>
              </div>
              <p v-if="errors.contractType" class="mt-1 text-sm text-red-500">{{ errors.contractType }}</p>
            </div>

            <!-- Description du poste -->
            <div>
              <label for="description" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Description du poste <span class="text-red-500">*</span>
              </label>
              <textarea
                id="description"
                v-model="form.description"
                rows="6"
                placeholder="Décrivez les missions principales du poste, le contexte de travail, les objectifs..."
                :class="[
                  'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors resize-none focus:outline-none focus:ring-2',
                  errors.description
                    ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/20 focus:border-emerald-500'
                ]"
              />
              <div class="flex justify-between mt-1">
                <p v-if="errors.description" class="text-sm text-red-500">{{ errors.description }}</p>
                <p class="text-xs text-repae-gray-400 ml-auto">{{ form.description.length }} / 100 min</p>
              </div>
            </div>

            <!-- Profil recherché -->
            <div>
              <label for="profil" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Profil recherché <span class="text-red-500">*</span>
              </label>
              <textarea
                id="profil"
                v-model="form.candidateProfile"
                rows="4"
                placeholder="Décrivez le profil idéal du candidat : qualités, soft skills, type de personnalité..."
                :class="[
                  'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors resize-none focus:outline-none focus:ring-2',
                  errors.candidateProfile
                    ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/20 focus:border-emerald-500'
                ]"
              />
              <div class="flex justify-between mt-1">
                <p v-if="errors.candidateProfile" class="text-sm text-red-500">{{ errors.candidateProfile }}</p>
                <p class="text-xs text-repae-gray-400 ml-auto">{{ form.candidateProfile.length }} / 50 min</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Section 2: Conditions -->
      <div v-show="currentStep === 2" class="space-y-6">
        <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-sliders-h" class="text-emerald-500" />
            Conditions de travail
          </h2>

          <div class="space-y-6">
            <!-- Lieu de travail -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label for="city" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                  Ville <span class="text-red-500">*</span>
                </label>
                <input
                  id="city"
                  v-model="form.city"
                  type="text"
                  placeholder="Ex: Abidjan"
                  :class="[
                    'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors focus:outline-none focus:ring-2',
                    errors.city
                      ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                      : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/20 focus:border-emerald-500'
                  ]"
                />
                <p v-if="errors.city" class="mt-1 text-sm text-red-500">{{ errors.city }}</p>
              </div>

              <div>
                <label for="country" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                  Pays <span class="text-red-500">*</span>
                </label>
                <select
                  id="country"
                  v-model="form.country"
                  :class="[
                    'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2',
                    errors.country
                      ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                      : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/20 focus:border-emerald-500'
                  ]"
                >
                  <option v-for="p in paysOptions" :key="p" :value="p">{{ p }}</option>
                </select>
                <p v-if="errors.country" class="mt-1 text-sm text-red-500">{{ errors.country }}</p>
              </div>
            </div>

            <!-- Mode de travail -->
            <div>
              <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Télétravail <span class="text-red-500">*</span>
              </label>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <label
                  v-for="mode in modesRemote"
                  :key="mode.value"
                  :class="[
                    'flex items-center justify-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all',
                    form.workMode === mode.value
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : 'border-gray-200 dark:border-repae-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700 text-repae-gray-700 dark:text-repae-gray-300'
                  ]"
                >
                  <input
                    v-model="form.workMode"
                    type="radio"
                    :value="mode.value"
                    class="sr-only"
                  />
                  <span class="font-medium font-brand text-sm">{{ mode.label }}</span>
                </label>
              </div>
              <p v-if="errors.workMode" class="mt-1 text-sm text-red-500">{{ errors.workMode }}</p>
            </div>

            <!-- Salaire -->
            <div>
              <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Fourchette salariale <span class="text-repae-gray-400">(optionnel)</span>
              </label>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <input
                    v-model.number="form.salaryMin"
                    type="number"
                    min="0"
                    placeholder="Minimum"
                    class="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-repae-gray-700 bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
                <div>
                  <input
                    v-model.number="form.salaryMax"
                    type="number"
                    min="0"
                    placeholder="Maximum"
                    :class="[
                      'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors focus:outline-none focus:ring-2',
                      errors.salaryMax
                        ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                        : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/20 focus:border-emerald-500'
                    ]"
                  />
                  <p v-if="errors.salaryMax" class="mt-1 text-sm text-red-500">{{ errors.salaryMax }}</p>
                </div>
                <div>
                  <select
                    v-model="form.currency"
                    class="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-repae-gray-700 bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  >
                    <option value="XOF">FCFA / mois</option>
                    <option value="EUR">EUR / mois</option>
                    <option value="USD">USD / mois</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Date limite -->
            <div>
              <label for="applicationDeadline" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Date limite de candidature <span class="text-red-500">*</span>
              </label>
              <input
                id="applicationDeadline"
                v-model="form.applicationDeadline"
                type="date"
                :min="minExpirationDate"
                :class="[
                  'w-full md:w-auto px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2',
                  errors.applicationDeadline
                    ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/20 focus:border-emerald-500'
                ]"
              />
              <p v-if="errors.applicationDeadline" class="mt-1 text-sm text-red-500">{{ errors.applicationDeadline }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Section 3: Compétences -->
      <div v-show="currentStep === 3" class="space-y-6">
        <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-code" class="text-emerald-500" />
            Compétences et qualifications
          </h2>

          <div class="space-y-6">
            <!-- Compétences requises -->
            <div>
              <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Compétences requises <span class="text-red-500">*</span>
              </label>
              <div class="space-y-3">
                <div
                  v-for="(comp, index) in form.requiredSkillNames"
                  :key="index"
                  class="flex items-center gap-3"
                >
                  <input
                    :value="comp"
                    type="text"
                    placeholder="Ex: Vue.js, Python, SQL..."
                    class="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-repae-gray-700 bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                    @input="updateCompetence(index, ($event.target as HTMLInputElement).value)"
                  />
                  <button
                    v-if="form.requiredSkillNames.length > 1"
                    type="button"
                    class="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
                    @click="removeCompetence(index)"
                  >
                    <font-awesome-icon icon="fa-solid fa-trash" />
                  </button>
                </div>
                <button
                  type="button"
                  class="flex items-center gap-2 px-4 py-2 text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 rounded-xl transition-colors cursor-pointer text-sm font-medium font-brand"
                  @click="addCompetence"
                >
                  <font-awesome-icon icon="fa-solid fa-plus" />
                  Ajouter une compétence
                </button>
                <p v-if="errors.requiredSkillNames" class="text-sm text-red-500">{{ errors.requiredSkillNames }}</p>
              </div>
            </div>

            <!-- Niveau d'expérience -->
            <div>
              <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Expérience minimale <span class="text-red-500">*</span>
              </label>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                <label
                  v-for="niveau in niveauxExperience"
                  :key="niveau.value"
                  :class="[
                    'flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all text-center',
                    form.experienceLevel === niveau.value
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : 'border-gray-200 dark:border-repae-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700 text-repae-gray-700 dark:text-repae-gray-300'
                  ]"
                >
                  <input
                    v-model="form.experienceLevel"
                    type="radio"
                    :value="niveau.value"
                    class="sr-only"
                  />
                  <span class="font-medium font-brand text-sm">{{ niveau.label }}</span>
                </label>
              </div>
              <p v-if="errors.experienceLevel" class="mt-1 text-sm text-red-500">{{ errors.experienceLevel }}</p>
            </div>

            <!-- Niveau d'études -->
            <div>
              <label for="requiredEducationLevel" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Niveau d'études requis <span class="text-red-500">*</span>
              </label>
              <select
                id="requiredEducationLevel"
                v-model="educationChoice"
                :class="[
                  'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2',
                  errors.requiredEducationLevel
                    ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/20 focus:border-emerald-500'
                ]"
              >
                <option value="">Sélectionnez un niveau</option>
                <option v-for="niveau in niveauxEtudes" :key="niveau.value" :value="niveau.value">
                  {{ niveau.label }}
                </option>
                <option value="NONE">Sans diplôme requis</option>
              </select>
              <p v-if="errors.requiredEducationLevel" class="mt-1 text-sm text-red-500">{{ errors.requiredEducationLevel }}</p>
            </div>
          </div>
        </div>

        <!-- Actions finales -->
        <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-4">
            Prêt à publier ?
          </h2>
          <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400 mb-6">
            Vérifiez les informations de votre offre avant de la publier. Vous pourrez la modifier à tout moment depuis votre espace.
          </p>
          <div class="flex flex-col sm:flex-row items-center gap-4">
            <button
              type="button"
              class="w-full sm:w-auto px-6 py-3 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-600 dark:text-repae-gray-300 hover:bg-gray-200 dark:hover:bg-repae-gray-600 font-medium font-brand rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
              @click="handlePreview"
            >
              <font-awesome-icon icon="fa-solid fa-eye" />
              Aperçu
            </button>
          </div>
        </div>
      </div>

      <!-- Navigation buttons -->
      <div class="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 dark:border-repae-gray-700">
        <button
          v-if="currentStep > 1"
          type="button"
          class="flex items-center gap-2 px-6 py-3 text-repae-gray-600 dark:text-repae-gray-400 hover:text-repae-gray-900 dark:hover:text-white font-medium font-brand transition-colors cursor-pointer"
          @click="prevStep"
        >
          <font-awesome-icon icon="fa-solid fa-arrow-left" />
          Précédent
        </button>
        <div v-else />

        <button
          type="submit"
          :disabled="isSubmitting"
          class="flex items-center gap-2 px-8 py-3 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 text-white rounded-xl font-medium font-brand transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <template v-if="isSubmitting">
            <font-awesome-icon icon="fa-solid fa-spinner" class="animate-spin" />
            Publication en cours...
          </template>
          <template v-else-if="currentStep < totalSteps">
            Suivant
            <font-awesome-icon icon="fa-solid fa-arrow-right" />
          </template>
          <template v-else>
            <font-awesome-icon icon="fa-solid fa-paper-plane" />
            Publier l'offre
          </template>
        </button>
      </div>
    </form>
  </div>
</template>
