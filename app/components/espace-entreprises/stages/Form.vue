<script setup lang="ts">
import type { EducationLevel, WorkMode } from '~/types/job'
import { educationLevelConfig, internshipDurationOptions, workModeConfig } from '~/utils/job-labels'

const emit = defineEmits<{
  (e: 'submit', data: InternshipFormData): void
  (e: 'preview', data: InternshipFormData): void
  (e: 'saveDraft', data: InternshipFormData): void
}>()

// Données du formulaire (noms alignés sur `JobOffer` avec contractType INTERNSHIP, types/job.ts)
export interface InternshipFormData {
  // Section 1 - Stage
  title: string
  description: string
  /** Missions du stagiaire (`JobOffer.responsibilities`). */
  responsibilities: string[]
  candidateProfile: string

  // Section 2 - Conditions
  durationMonths: number | null
  requiredEducationLevel: EducationLevel | null
  workMode: WorkMode | null
  city: string
  country: string
  /** Gratification mensuelle (`JobOffer.salaryMin`/`salaryMax`, période MONTH). */
  stipendAmount: number | null
  /** Code ISO 4217 ('XOF' affiché « FCFA »). */
  currency: string
  /** Dates au format YYYY-MM-DD (champs date). */
  startDate: string
  applicationDeadline: string

  // Section 3 - Compétences & Tuteur
  /** Noms saisis librement — à rapprocher du catalogue `Skill` côté backend. */
  requiredSkillNames: string[]
  tutorName: string
  tutorPosition: string
  isHiringPossible: boolean
}

// Form state
const currentStep = ref(1)
const totalSteps = 3
const isSubmitting = ref(false)

const form = reactive<InternshipFormData>({
  // Section 1
  title: '',
  description: '',
  responsibilities: [''],
  candidateProfile: '',

  // Section 2
  durationMonths: null,
  requiredEducationLevel: null,
  workMode: null,
  city: '',
  country: 'Côte d\'Ivoire',
  stipendAmount: null,
  currency: 'XOF',
  startDate: '',
  applicationDeadline: '',

  // Section 3
  requiredSkillNames: [''],
  tutorName: '',
  tutorPosition: '',
  isHiringPossible: false
})

// Validation errors
const errors = reactive<Record<string, string>>({})

// Options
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

const workModes = Object.keys(workModeConfig) as WorkMode[]

// Array field management
const addMission = () => {
  form.responsibilities.push('')
}

const removeMission = (index: number) => {
  if (form.responsibilities.length > 1) {
    form.responsibilities.splice(index, 1)
  }
}

const updateMission = (index: number, value: string) => {
  form.responsibilities[index] = value
}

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
    newErrors.title = 'Le titre du stage est requis'
  } else if (form.title.length < 5) {
    newErrors.title = 'Le titre doit contenir au moins 5 caractères'
  }

  if (!form.description.trim()) {
    newErrors.description = 'La description est requise'
  } else if (form.description.length < 100) {
    newErrors.description = 'La description doit contenir au moins 100 caractères'
  }

  const cleanedMissions = cleanArray(form.responsibilities)
  if (cleanedMissions.length < 2) {
    newErrors.responsibilities = 'Ajoutez au moins 2 missions'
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

  if (!form.durationMonths) {
    newErrors.durationMonths = 'La durée du stage est requise'
  }

  if (!form.requiredEducationLevel) {
    newErrors.requiredEducationLevel = 'Le niveau d\'études est requis'
  }

  if (!form.workMode) {
    newErrors.workMode = 'Le mode de travail est requis'
  }

  if (!form.city.trim()) {
    newErrors.city = 'La ville est requise'
  }

  if (!form.stipendAmount || form.stipendAmount <= 0) {
    newErrors.stipendAmount = 'La gratification est requise'
  }

  if (!form.startDate) {
    newErrors.startDate = 'La date de début est requise'
  } else {
    const startDate = new Date(form.startDate)
    const today = new Date()
    if (startDate <= today) {
      newErrors.startDate = 'La date de début doit être dans le futur'
    }
  }

  if (!form.applicationDeadline) {
    newErrors.applicationDeadline = 'La date limite de candidature est requise'
  } else {
    const deadlineDate = new Date(form.applicationDeadline)
    const startDate = new Date(form.startDate)
    if (form.startDate && deadlineDate >= startDate) {
      newErrors.applicationDeadline = 'La date limite doit être avant la date de début'
    }
  }

  Object.keys(errors).forEach(key => delete errors[key])
  Object.assign(errors, newErrors)
  return Object.keys(newErrors).length === 0
}

const validateStep3 = () => {
  const newErrors: Record<string, string> = {}

  const cleanedCompetences = cleanArray(form.requiredSkillNames)
  if (cleanedCompetences.length < 2) {
    newErrors.requiredSkillNames = 'Ajoutez au moins 2 compétences'
  }

  if (!form.tutorName.trim()) {
    newErrors.tutorName = 'Le nom du tuteur est requis'
  }

  if (!form.tutorPosition.trim()) {
    newErrors.tutorPosition = 'Le poste du tuteur est requis'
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

// Get cleaned form data
const getCleanedFormData = (): InternshipFormData => {
  return {
    ...form,
    responsibilities: cleanArray(form.responsibilities),
    requiredSkillNames: cleanArray(form.requiredSkillNames)
  }
}

// Submit
const handleSubmit = async () => {
  if (!validateStep3()) {
    return
  }

  isSubmitting.value = true
  await new Promise(resolve => setTimeout(resolve, 1500))
  isSubmitting.value = false
  emit('submit', getCleanedFormData())
}

// Preview
const handlePreview = () => {
  emit('preview', getCleanedFormData())
}

// Save draft
const handleSaveDraft = () => {
  emit('saveDraft', getCleanedFormData())
}

// Min dates
const minStartDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split('T')[0]
})

const minDeadlineDate = computed(() => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return tomorrow.toISOString().split('T')[0]
})
</script>

<template>
  <div class="w-full">
    <!-- Steps indicator -->
    <div class="mb-8">
      <!-- Mobile: Simple progress -->
      <div class="sm:hidden mb-6">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300">
            Étape {{ currentStep }} sur {{ totalSteps }}
          </span>
        </div>
        <div class="h-2 bg-gray-200 dark:bg-repae-gray-700 rounded-full overflow-hidden">
          <div
            class="h-full bg-purple-500 rounded-full transition-all duration-500"
            :style="{ width: `${(currentStep / totalSteps) * 100}%` }"
          />
        </div>
      </div>

      <!-- Desktop: Full stepper -->
      <div class="hidden sm:block">
        <div class="flex items-start justify-center">
          <template v-for="(step, index) in [
            { id: 1, label: 'Stage', icon: 'fa-solid fa-graduation-cap' },
            { id: 2, label: 'Conditions', icon: 'fa-solid fa-sliders-h' },
            { id: 3, label: 'Tuteur', icon: 'fa-solid fa-user-tie' }
          ]" :key="step.id">
            <div class="flex flex-col items-center">
              <div
                :class="[
                  'w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 relative z-10',
                  currentStep > step.id
                    ? 'bg-purple-500 border-purple-500 text-white'
                    : currentStep === step.id
                      ? 'bg-white dark:bg-repae-gray-800 border-purple-500 text-purple-500'
                      : 'bg-white dark:bg-repae-gray-800 border-gray-300 dark:border-repae-gray-600 text-repae-gray-400'
                ]"
              >
                <font-awesome-icon
                  v-if="currentStep > step.id"
                  icon="fa-solid fa-check"
                  class="text-lg"
                />
                <font-awesome-icon
                  v-else
                  :icon="step.icon"
                  class="text-lg"
                />
              </div>
              <span
                :class="[
                  'mt-3 text-sm font-medium font-brand transition-colors text-center',
                  currentStep >= step.id
                    ? 'text-purple-600 dark:text-purple-400'
                    : 'text-repae-gray-500 dark:text-repae-gray-400'
                ]"
              >
                {{ step.label }}
              </span>
            </div>
            <div
              v-if="index < 2"
              class="flex-1 flex items-center px-2 mt-6"
            >
              <div
                :class="[
                  'h-1 w-full rounded-full transition-all duration-500',
                  currentStep > step.id
                    ? 'bg-purple-500'
                    : 'bg-gray-200 dark:bg-repae-gray-700'
                ]"
              />
            </div>
          </template>
        </div>
      </div>
    </div>

    <!-- Form -->
    <form @submit.prevent="currentStep === totalSteps ? handleSubmit() : nextStep()">
      <!-- Section 1: Stage -->
      <div v-show="currentStep === 1" class="space-y-6">
        <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-graduation-cap" class="text-purple-500" />
            Informations du stage
          </h2>

          <div class="space-y-6">
            <!-- Titre -->
            <div>
              <label for="title" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Titre du stage <span class="text-red-500">*</span>
              </label>
              <input
                id="title"
                v-model="form.title"
                type="text"
                placeholder="Ex : Stage Développeur Mobile React Native"
                :class="[
                  'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors focus:outline-none focus:ring-2',
                  errors.title
                    ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-gray-200 dark:border-repae-gray-700 focus:ring-purple-500/20 focus:border-purple-500'
                ]"
              />
              <p v-if="errors.title" class="mt-1 text-sm text-red-500">{{ errors.title }}</p>
            </div>

            <!-- Description -->
            <div>
              <label for="description" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Description du stage <span class="text-red-500">*</span>
              </label>
              <textarea
                id="description"
                v-model="form.description"
                rows="5"
                placeholder="Décrivez le contexte du stage, l'équipe d'accueil, les objectifs pédagogiques..."
                :class="[
                  'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors resize-none focus:outline-none focus:ring-2',
                  errors.description
                    ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-gray-200 dark:border-repae-gray-700 focus:ring-purple-500/20 focus:border-purple-500'
                ]"
              />
              <div class="flex justify-between mt-1">
                <p v-if="errors.description" class="text-sm text-red-500">{{ errors.description }}</p>
                <p class="text-xs text-repae-gray-400 ml-auto">{{ form.description.length }} / 100 min</p>
              </div>
            </div>

            <!-- Missions -->
            <div>
              <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Missions du stagiaire <span class="text-red-500">*</span>
              </label>
              <div class="space-y-3">
                <div
                  v-for="(mission, index) in form.responsibilities"
                  :key="index"
                  class="flex items-center gap-3"
                >
                  <input
                    :value="mission"
                    type="text"
                    placeholder="Ex : Développer des fonctionnalités mobiles"
                    class="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-repae-gray-700 bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                    @input="updateMission(index, ($event.target as HTMLInputElement).value)"
                  />
                  <button
                    v-if="form.responsibilities.length > 1"
                    type="button"
                    class="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
                    @click="removeMission(index)"
                  >
                    <font-awesome-icon icon="fa-solid fa-trash" />
                  </button>
                </div>
                <button
                  type="button"
                  class="flex items-center gap-2 px-4 py-2 text-purple-500 hover:bg-purple-50 dark:hover:bg-purple-500/10 rounded-xl transition-colors cursor-pointer text-sm font-medium font-brand"
                  @click="addMission"
                >
                  <font-awesome-icon icon="fa-solid fa-plus" />
                  Ajouter une mission
                </button>
                <p v-if="errors.responsibilities" class="text-sm text-red-500">{{ errors.responsibilities }}</p>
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
                placeholder="Décrivez le profil idéal du stagiaire : qualités, motivation, intérêts..."
                :class="[
                  'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors resize-none focus:outline-none focus:ring-2',
                  errors.candidateProfile
                    ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-gray-200 dark:border-repae-gray-700 focus:ring-purple-500/20 focus:border-purple-500'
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
            <font-awesome-icon icon="fa-solid fa-sliders-h" class="text-purple-500" />
            Conditions du stage
          </h2>

          <div class="space-y-6">
            <!-- Durée et Niveau -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                  Durée du stage <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="form.durationMonths"
                  :class="[
                    'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2',
                    errors.durationMonths
                      ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                      : 'border-gray-200 dark:border-repae-gray-700 focus:ring-purple-500/20 focus:border-purple-500'
                  ]"
                >
                  <option :value="null">Sélectionnez une durée</option>
                  <option v-for="duree in internshipDurationOptions" :key="duree.value" :value="duree.value">
                    {{ duree.label }}
                  </option>
                </select>
                <p v-if="errors.durationMonths" class="mt-1 text-sm text-red-500">{{ errors.durationMonths }}</p>
              </div>

              <div>
                <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                  Niveau d'études cible <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="form.requiredEducationLevel"
                  :class="[
                    'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2',
                    errors.requiredEducationLevel
                      ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                      : 'border-gray-200 dark:border-repae-gray-700 focus:ring-purple-500/20 focus:border-purple-500'
                  ]"
                >
                  <option :value="null">Sélectionnez un niveau</option>
                  <option v-for="(config, key) in educationLevelConfig" :key="key" :value="key">
                    {{ config.label }}
                  </option>
                </select>
                <p v-if="errors.requiredEducationLevel" class="mt-1 text-sm text-red-500">{{ errors.requiredEducationLevel }}</p>
              </div>
            </div>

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
                      : 'border-gray-200 dark:border-repae-gray-700 focus:ring-purple-500/20 focus:border-purple-500'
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
                  class="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-repae-gray-700 bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                >
                  <option v-for="p in paysOptions" :key="p" :value="p">{{ p }}</option>
                </select>
              </div>
            </div>

            <!-- Mode de travail -->
            <div>
              <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Mode de travail <span class="text-red-500">*</span>
              </label>
              <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <label
                  v-for="key in workModes"
                  :key="key"
                  :class="[
                    'flex items-center justify-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all',
                    form.workMode === key
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400'
                      : 'border-gray-200 dark:border-repae-gray-700 hover:border-purple-300 dark:hover:border-purple-700 text-repae-gray-700 dark:text-repae-gray-300'
                  ]"
                >
                  <input
                    v-model="form.workMode"
                    type="radio"
                    :value="key"
                    class="sr-only"
                  />
                  <font-awesome-icon :icon="workModeConfig[key].icon" />
                  <span class="font-medium font-brand text-sm">{{ workModeConfig[key].label }}</span>
                </label>
              </div>
              <p v-if="errors.workMode" class="mt-1 text-sm text-red-500">{{ errors.workMode }}</p>
            </div>

            <!-- Gratification -->
            <div>
              <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Gratification mensuelle <span class="text-red-500">*</span>
              </label>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <input
                    v-model.number="form.stipendAmount"
                    type="number"
                    min="0"
                    placeholder="Ex: 150000"
                    :class="[
                      'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors focus:outline-none focus:ring-2',
                      errors.stipendAmount
                        ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                        : 'border-gray-200 dark:border-repae-gray-700 focus:ring-purple-500/20 focus:border-purple-500'
                    ]"
                  />
                  <p v-if="errors.stipendAmount" class="mt-1 text-sm text-red-500">{{ errors.stipendAmount }}</p>
                </div>
                <div>
                  <select
                    v-model="form.currency"
                    class="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-repae-gray-700 bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                  >
                    <option value="XOF">FCFA / mois</option>
                    <option value="EUR">EUR / mois</option>
                    <option value="USD">USD / mois</option>
                  </select>
                </div>
              </div>
            </div>

            <!-- Dates -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label for="startDate" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                  Date de début du stage <span class="text-red-500">*</span>
                </label>
                <input
                  id="startDate"
                  v-model="form.startDate"
                  type="date"
                  :min="minStartDate"
                  :class="[
                    'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2',
                    errors.startDate
                      ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                      : 'border-gray-200 dark:border-repae-gray-700 focus:ring-purple-500/20 focus:border-purple-500'
                  ]"
                />
                <p v-if="errors.startDate" class="mt-1 text-sm text-red-500">{{ errors.startDate }}</p>
              </div>

              <div>
                <label for="applicationDeadline" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                  Date limite de candidature <span class="text-red-500">*</span>
                </label>
                <input
                  id="applicationDeadline"
                  v-model="form.applicationDeadline"
                  type="date"
                  :min="minDeadlineDate"
                  :class="[
                    'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white transition-colors cursor-pointer focus:outline-none focus:ring-2',
                    errors.applicationDeadline
                      ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                      : 'border-gray-200 dark:border-repae-gray-700 focus:ring-purple-500/20 focus:border-purple-500'
                  ]"
                />
                <p v-if="errors.applicationDeadline" class="mt-1 text-sm text-red-500">{{ errors.applicationDeadline }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Section 3: Compétences & Tuteur -->
      <div v-show="currentStep === 3" class="space-y-6">
        <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-code" class="text-purple-500" />
            Compétences à développer
          </h2>

          <div class="space-y-3">
            <div
              v-for="(comp, index) in form.requiredSkillNames"
              :key="index"
              class="flex items-center gap-3"
            >
              <input
                :value="comp"
                type="text"
                placeholder="Ex: React Native, Git, API REST..."
                class="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-repae-gray-700 bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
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
              class="flex items-center gap-2 px-4 py-2 text-purple-500 hover:bg-purple-50 dark:hover:bg-purple-500/10 rounded-xl transition-colors cursor-pointer text-sm font-medium font-brand"
              @click="addCompetence"
            >
              <font-awesome-icon icon="fa-solid fa-plus" />
              Ajouter une compétence
            </button>
            <p v-if="errors.requiredSkillNames" class="text-sm text-red-500">{{ errors.requiredSkillNames }}</p>
          </div>
        </div>

        <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <font-awesome-icon icon="fa-solid fa-user-tie" class="text-purple-500" />
            Tuteur de stage
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label for="tutorName" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Nom du tuteur <span class="text-red-500">*</span>
              </label>
              <input
                id="tutorName"
                v-model="form.tutorName"
                type="text"
                placeholder="Ex: Jean Dupont"
                :class="[
                  'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors focus:outline-none focus:ring-2',
                  errors.tutorName
                    ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-gray-200 dark:border-repae-gray-700 focus:ring-purple-500/20 focus:border-purple-500'
                ]"
              />
              <p v-if="errors.tutorName" class="mt-1 text-sm text-red-500">{{ errors.tutorName }}</p>
            </div>

            <div>
              <label for="tutorPosition" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
                Poste du tuteur <span class="text-red-500">*</span>
              </label>
              <input
                id="tutorPosition"
                v-model="form.tutorPosition"
                type="text"
                placeholder="Ex: Lead Developer Mobile"
                :class="[
                  'w-full px-4 py-3 rounded-xl border bg-gray-50 dark:bg-repae-gray-900 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors focus:outline-none focus:ring-2',
                  errors.tutorPosition
                    ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                    : 'border-gray-200 dark:border-repae-gray-700 focus:ring-purple-500/20 focus:border-purple-500'
                ]"
              />
              <p v-if="errors.tutorPosition" class="mt-1 text-sm text-red-500">{{ errors.tutorPosition }}</p>
            </div>
          </div>
        </div>

        <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-4">
            Embauche possible à l'issue du stage ?
          </h2>
          <label
            :class="[
              'flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all',
              form.isHiringPossible
                ? 'border-purple-500 bg-purple-50 dark:bg-purple-500/10'
                : 'border-gray-200 dark:border-repae-gray-700 hover:border-purple-300 dark:hover:border-purple-700'
            ]"
          >
            <input
              v-model="form.isHiringPossible"
              type="checkbox"
              class="sr-only"
            />
            <div
              :class="[
                'w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors',
                form.isHiringPossible
                  ? 'border-purple-500 bg-purple-500'
                  : 'border-gray-300 dark:border-repae-gray-600'
              ]"
            >
              <font-awesome-icon
                v-if="form.isHiringPossible"
                icon="fa-solid fa-check"
                class="text-white text-sm"
              />
            </div>
            <div>
              <p class="font-medium font-brand text-repae-gray-900 dark:text-white">
                Oui, une embauche est envisageable
              </p>
              <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
                Un badge "Embauche possible" sera affiché sur l'offre
              </p>
            </div>
          </label>
        </div>

        <!-- Actions finales -->
        <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-4">
            Prêt à publier ?
          </h2>
          <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400 mb-6">
            Vérifiez les informations de votre offre de stage avant de la publier.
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
            <button
              type="button"
              class="w-full sm:w-auto px-6 py-3 border border-purple-500 text-purple-500 hover:bg-purple-50 dark:hover:bg-purple-500/10 font-medium font-brand rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
              @click="handleSaveDraft"
            >
              <font-awesome-icon icon="fa-solid fa-save" />
              Sauvegarder brouillon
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
          class="flex items-center gap-2 px-8 py-3 bg-purple-500 hover:bg-purple-600 disabled:bg-purple-300 text-white rounded-xl font-medium font-brand transition-colors cursor-pointer disabled:cursor-not-allowed"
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
            Publier le stage
          </template>
        </button>
      </div>
    </form>
  </div>
</template>
