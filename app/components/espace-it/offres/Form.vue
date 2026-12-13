<script setup lang="ts">
import type { ExperienceLevel, JobContractType, WorkMode } from '~/types/job'
import { contractTypeConfig } from '~/utils/labels'
import { experienceLevelConfig, workModeConfig, formatCurrency } from '~/utils/job-labels'
import { alumniCompanies } from '~/data/espace-it/entreprises-alumni'

const emit = defineEmits<{
  (e: 'submit', data: AlumniJobOfferFormData): void
  (e: 'preview', data: AlumniJobOfferFormData): void
}>()

// Données du formulaire (compétences en saisie libre : rattachées au catalogue `Skill` côté backend)
export interface AlumniJobOfferFormData {
  title: string
  companyId: string
  contractType: JobContractType | null
  experienceLevel: ExperienceLevel | null
  workMode: WorkMode | null
  salaryMin: number | null
  salaryMax: number | null
  /** Code ISO 4217 ('XOF' = franc CFA). */
  currency: string
  summary: string
  description: string
  responsibilities: string[]
  requiredSkillNames: string[]
  preferredSkillNames: string[]
  benefits: string[]
  applicationDeadline: string
}

type ArrayField = 'responsibilities' | 'requiredSkillNames' | 'preferredSkillNames' | 'benefits'

// Form state
const form = reactive<AlumniJobOfferFormData>({
  title: '',
  companyId: '',
  contractType: null,
  experienceLevel: null,
  workMode: null,
  salaryMin: null,
  salaryMax: null,
  currency: 'XOF',
  summary: '',
  description: '',
  responsibilities: [''],
  requiredSkillNames: [''],
  preferredSkillNames: [''],
  benefits: [''],
  applicationDeadline: ''
})

// Validation errors
const errors = reactive<Record<string, string>>({})

// Options for selects
const FORM_CONTRACT_TYPES: JobContractType[] = ['CDI', 'CDD', 'INTERNSHIP', 'ALTERNATION', 'FREELANCE', 'CONSULTANT']
const typesContrat = FORM_CONTRACT_TYPES.map(value => ({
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

const currencyOptions = [
  { value: 'XOF', label: formatCurrency('XOF') },
  { value: 'EUR', label: 'EUR' },
  { value: 'USD', label: 'USD' }
]

// Array field management
const addArrayItem = (field: ArrayField) => {
  form[field].push('')
}

const removeArrayItem = (field: ArrayField, index: number) => {
  if (form[field].length > 1) {
    form[field].splice(index, 1)
  }
}

const updateArrayItem = (field: ArrayField, index: number, value: string) => {
  form[field][index] = value
}

// Clean array (remove empty items)
const cleanArray = (arr: string[]): string[] => {
  return arr.filter(item => item.trim() !== '')
}

// Validate form
const validateForm = (): boolean => {
  // Reset errors
  Object.keys(errors).forEach(key => delete errors[key])

  let isValid = true

  if (!form.title.trim()) {
    errors.title = 'Le titre est requis'
    isValid = false
  }

  if (!form.companyId) {
    errors.companyId = 'Veuillez sélectionner une entreprise'
    isValid = false
  }

  if (!form.contractType) {
    errors.contractType = 'Le type de contrat est requis'
    isValid = false
  }

  if (!form.experienceLevel) {
    errors.experienceLevel = 'Le niveau d\'expérience est requis'
    isValid = false
  }

  if (!form.workMode) {
    errors.workMode = 'Le mode de travail est requis'
    isValid = false
  }

  if (!form.summary.trim()) {
    errors.summary = 'La description courte est requise'
    isValid = false
  } else if (form.summary.trim().length < 50) {
    errors.summary = 'La description doit contenir au moins 50 caractères'
    isValid = false
  }

  if (!form.description.trim()) {
    errors.description = 'La description complète est requise'
    isValid = false
  } else if (form.description.trim().length < 100) {
    errors.description = 'La description complète doit contenir au moins 100 caractères'
    isValid = false
  }

  const cleanedResponsabilites = cleanArray(form.responsibilities)
  if (cleanedResponsabilites.length < 2) {
    errors.responsibilities = 'Ajoutez au moins 2 responsabilités'
    isValid = false
  }

  const cleanedCompetences = cleanArray(form.requiredSkillNames)
  if (cleanedCompetences.length < 2) {
    errors.requiredSkillNames = 'Ajoutez au moins 2 compétences requises'
    isValid = false
  }

  if (!form.applicationDeadline) {
    errors.applicationDeadline = 'La date d\'expiration est requise'
    isValid = false
  } else {
    const expDate = new Date(form.applicationDeadline)
    const today = new Date()
    if (expDate <= today) {
      errors.applicationDeadline = 'La date d\'expiration doit être dans le futur'
      isValid = false
    }
  }

  return isValid
}

// Get cleaned form data
const getCleanedFormData = (): AlumniJobOfferFormData => {
  return {
    ...form,
    responsibilities: cleanArray(form.responsibilities),
    requiredSkillNames: cleanArray(form.requiredSkillNames),
    preferredSkillNames: cleanArray(form.preferredSkillNames),
    benefits: cleanArray(form.benefits)
  }
}

// Submit form
const handleSubmit = () => {
  if (validateForm()) {
    emit('submit', getCleanedFormData())
  }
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
  <form class="space-y-8" @submit.prevent="handleSubmit">
    <!-- Section 1: Informations de base -->
    <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
      <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
        <font-awesome-icon icon="fa-solid fa-info-circle" class="text-repae-blue-500" />
        Informations de base
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Titre -->
        <div class="md:col-span-2">
          <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Titre du poste <span class="text-red-500">*</span>
          </label>
          <input
            v-model="form.title"
            type="text"
            placeholder="ex: Développeur Full Stack Senior"
            :class="[
              'w-full px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border rounded-xl text-sm text-repae-gray-900 dark:text-white placeholder-repae-gray-400 focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors',
              errors.title ? 'border-red-500' : 'border-gray-200 dark:border-repae-gray-700'
            ]"
          />
          <p v-if="errors.title" class="mt-1 text-sm text-red-500">{{ errors.title }}</p>
        </div>

        <!-- Entreprise -->
        <div>
          <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Entreprise <span class="text-red-500">*</span>
          </label>
          <select
            v-model="form.companyId"
            :class="[
              'w-full px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border rounded-xl text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors cursor-pointer appearance-none',
              errors.companyId ? 'border-red-500' : 'border-gray-200 dark:border-repae-gray-700'
            ]"
          >
            <option value="">Sélectionnez une entreprise</option>
            <option v-for="company in alumniCompanies" :key="company.id" :value="company.id">
              {{ company.name }}
            </option>
          </select>
          <p v-if="errors.companyId" class="mt-1 text-sm text-red-500">{{ errors.companyId }}</p>
        </div>

        <!-- Type de contrat -->
        <div>
          <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Type de contrat <span class="text-red-500">*</span>
          </label>
          <select
            v-model="form.contractType"
            :class="[
              'w-full px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border rounded-xl text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors cursor-pointer appearance-none',
              errors.contractType ? 'border-red-500' : 'border-gray-200 dark:border-repae-gray-700'
            ]"
          >
            <option :value="null">Sélectionnez un type</option>
            <option v-for="type in typesContrat" :key="type.value" :value="type.value">
              {{ type.label }}
            </option>
          </select>
          <p v-if="errors.contractType" class="mt-1 text-sm text-red-500">{{ errors.contractType }}</p>
        </div>

        <!-- Niveau d'expérience -->
        <div>
          <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Niveau d'expérience <span class="text-red-500">*</span>
          </label>
          <select
            v-model="form.experienceLevel"
            :class="[
              'w-full px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border rounded-xl text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors cursor-pointer appearance-none',
              errors.experienceLevel ? 'border-red-500' : 'border-gray-200 dark:border-repae-gray-700'
            ]"
          >
            <option :value="null">Sélectionnez un niveau</option>
            <option v-for="niveau in niveauxExperience" :key="niveau.value" :value="niveau.value">
              {{ niveau.label }}
            </option>
          </select>
          <p v-if="errors.experienceLevel" class="mt-1 text-sm text-red-500">{{ errors.experienceLevel }}</p>
        </div>

        <!-- Mode de travail -->
        <div>
          <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Mode de travail <span class="text-red-500">*</span>
          </label>
          <select
            v-model="form.workMode"
            :class="[
              'w-full px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border rounded-xl text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors cursor-pointer appearance-none',
              errors.workMode ? 'border-red-500' : 'border-gray-200 dark:border-repae-gray-700'
            ]"
          >
            <option :value="null">Sélectionnez un mode</option>
            <option v-for="mode in modesRemote" :key="mode.value" :value="mode.value">
              {{ mode.label }}
            </option>
          </select>
          <p v-if="errors.workMode" class="mt-1 text-sm text-red-500">{{ errors.workMode }}</p>
        </div>
      </div>
    </div>

    <!-- Section 2: Rémunération -->
    <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
      <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
        <font-awesome-icon icon="fa-solid fa-money-bill-wave" class="text-repae-blue-500" />
        Rémunération <span class="text-sm font-normal text-repae-gray-400">(optionnel)</span>
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Salaire min -->
        <div>
          <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Salaire minimum
          </label>
          <input
            v-model.number="form.salaryMin"
            type="number"
            min="0"
            placeholder="ex: 800000"
            class="w-full px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl text-sm text-repae-gray-900 dark:text-white placeholder-repae-gray-400 focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors"
          />
        </div>

        <!-- Salaire max -->
        <div>
          <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Salaire maximum
          </label>
          <input
            v-model.number="form.salaryMax"
            type="number"
            min="0"
            placeholder="ex: 1500000"
            class="w-full px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl text-sm text-repae-gray-900 dark:text-white placeholder-repae-gray-400 focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors"
          />
        </div>

        <!-- Devise -->
        <div>
          <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Devise
          </label>
          <select
            v-model="form.currency"
            class="w-full px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors cursor-pointer appearance-none"
          >
            <option v-for="option in currencyOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <!-- Section 3: Description -->
    <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
      <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
        <font-awesome-icon icon="fa-solid fa-file-alt" class="text-repae-blue-500" />
        Description
      </h2>

      <div class="space-y-6">
        <!-- Description courte -->
        <div>
          <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Description courte <span class="text-red-500">*</span>
            <span class="text-repae-gray-400 font-normal">(affichée dans la liste)</span>
          </label>
          <textarea
            v-model="form.summary"
            rows="3"
            placeholder="Résumé attractif du poste en quelques lignes..."
            :class="[
              'w-full px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border rounded-xl text-sm text-repae-gray-900 dark:text-white placeholder-repae-gray-400 focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors resize-none',
              errors.summary ? 'border-red-500' : 'border-gray-200 dark:border-repae-gray-700'
            ]"
          />
          <div class="flex justify-between mt-1">
            <p v-if="errors.summary" class="text-sm text-red-500">{{ errors.summary }}</p>
            <p class="text-xs text-repae-gray-400 ml-auto">{{ form.summary.length }} / 50 min</p>
          </div>
        </div>

        <!-- Description complète -->
        <div>
          <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Description complète <span class="text-red-500">*</span>
            <span class="text-repae-gray-400 font-normal">(affichée dans le détail)</span>
          </label>
          <textarea
            v-model="form.description"
            rows="8"
            placeholder="Description détaillée du poste, de l'entreprise, du contexte..."
            :class="[
              'w-full px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border rounded-xl text-sm text-repae-gray-900 dark:text-white placeholder-repae-gray-400 focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors resize-none',
              errors.description ? 'border-red-500' : 'border-gray-200 dark:border-repae-gray-700'
            ]"
          />
          <div class="flex justify-between mt-1">
            <p v-if="errors.description" class="text-sm text-red-500">{{ errors.description }}</p>
            <p class="text-xs text-repae-gray-400 ml-auto">{{ form.description.length }} / 100 min</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Section 4: Responsabilités -->
    <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
      <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
        <font-awesome-icon icon="fa-solid fa-list-check" class="text-repae-blue-500" />
        Responsabilités <span class="text-red-500">*</span>
      </h2>

      <div class="space-y-3">
        <div
          v-for="(item, index) in form.responsibilities"
          :key="index"
          class="flex items-center gap-3"
        >
          <input
            :value="item"
            type="text"
            placeholder="ex: Développer de nouvelles fonctionnalités"
            class="flex-1 px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl text-sm text-repae-gray-900 dark:text-white placeholder-repae-gray-400 focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors"
            @input="updateArrayItem('responsibilities', index, ($event.target as HTMLInputElement).value)"
          />
          <button
            v-if="form.responsibilities.length > 1"
            type="button"
            class="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
            @click="removeArrayItem('responsibilities', index)"
          >
            <font-awesome-icon icon="fa-solid fa-trash" />
          </button>
        </div>
        <button
          type="button"
          class="flex items-center gap-2 px-4 py-2 text-repae-blue-500 hover:bg-repae-blue-50 dark:hover:bg-repae-blue-500/10 rounded-xl transition-colors cursor-pointer text-sm font-medium font-brand"
          @click="addArrayItem('responsibilities')"
        >
          <font-awesome-icon icon="fa-solid fa-plus" />
          Ajouter une responsabilité
        </button>
        <p v-if="errors.responsibilities" class="text-sm text-red-500">{{ errors.responsibilities }}</p>
      </div>
    </div>

    <!-- Section 5: Compétences -->
    <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
      <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
        <font-awesome-icon icon="fa-solid fa-code" class="text-repae-blue-500" />
        Compétences
      </h2>

      <!-- Compétences requises -->
      <div class="mb-8">
        <h3 class="text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-3">
          Compétences requises <span class="text-red-500">*</span>
        </h3>
        <div class="space-y-3">
          <div
            v-for="(item, index) in form.requiredSkillNames"
            :key="index"
            class="flex items-center gap-3"
          >
            <input
              :value="item"
              type="text"
              placeholder="ex: Vue.js"
              class="flex-1 px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl text-sm text-repae-gray-900 dark:text-white placeholder-repae-gray-400 focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors"
              @input="updateArrayItem('requiredSkillNames', index, ($event.target as HTMLInputElement).value)"
            />
            <button
              v-if="form.requiredSkillNames.length > 1"
              type="button"
              class="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
              @click="removeArrayItem('requiredSkillNames', index)"
            >
              <font-awesome-icon icon="fa-solid fa-trash" />
            </button>
          </div>
          <button
            type="button"
            class="flex items-center gap-2 px-4 py-2 text-repae-blue-500 hover:bg-repae-blue-50 dark:hover:bg-repae-blue-500/10 rounded-xl transition-colors cursor-pointer text-sm font-medium font-brand"
            @click="addArrayItem('requiredSkillNames')"
          >
            <font-awesome-icon icon="fa-solid fa-plus" />
            Ajouter une compétence
          </button>
          <p v-if="errors.requiredSkillNames" class="text-sm text-red-500">{{ errors.requiredSkillNames }}</p>
        </div>
      </div>

      <!-- Compétences souhaitées -->
      <div>
        <h3 class="text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-3">
          Compétences souhaitées <span class="text-repae-gray-400">(bonus)</span>
        </h3>
        <div class="space-y-3">
          <div
            v-for="(item, index) in form.preferredSkillNames"
            :key="index"
            class="flex items-center gap-3"
          >
            <input
              :value="item"
              type="text"
              placeholder="ex: Docker"
              class="flex-1 px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl text-sm text-repae-gray-900 dark:text-white placeholder-repae-gray-400 focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors"
              @input="updateArrayItem('preferredSkillNames', index, ($event.target as HTMLInputElement).value)"
            />
            <button
              v-if="form.preferredSkillNames.length > 1"
              type="button"
              class="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
              @click="removeArrayItem('preferredSkillNames', index)"
            >
              <font-awesome-icon icon="fa-solid fa-trash" />
            </button>
          </div>
          <button
            type="button"
            class="flex items-center gap-2 px-4 py-2 text-repae-blue-500 hover:bg-repae-blue-50 dark:hover:bg-repae-blue-500/10 rounded-xl transition-colors cursor-pointer text-sm font-medium font-brand"
            @click="addArrayItem('preferredSkillNames')"
          >
            <font-awesome-icon icon="fa-solid fa-plus" />
            Ajouter une compétence
          </button>
        </div>
      </div>
    </div>

    <!-- Section 6: Avantages -->
    <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
      <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
        <font-awesome-icon icon="fa-solid fa-gift" class="text-repae-blue-500" />
        Avantages <span class="text-sm font-normal text-repae-gray-400">(optionnel)</span>
      </h2>

      <div class="space-y-3">
        <div
          v-for="(item, index) in form.benefits"
          :key="index"
          class="flex items-center gap-3"
        >
          <input
            :value="item"
            type="text"
            placeholder="ex: Télétravail 2 jours par semaine"
            class="flex-1 px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-xl text-sm text-repae-gray-900 dark:text-white placeholder-repae-gray-400 focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors"
            @input="updateArrayItem('benefits', index, ($event.target as HTMLInputElement).value)"
          />
          <button
            v-if="form.benefits.length > 1"
            type="button"
            class="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
            @click="removeArrayItem('benefits', index)"
          >
            <font-awesome-icon icon="fa-solid fa-trash" />
          </button>
        </div>
        <button
          type="button"
          class="flex items-center gap-2 px-4 py-2 text-repae-blue-500 hover:bg-repae-blue-50 dark:hover:bg-repae-blue-500/10 rounded-xl transition-colors cursor-pointer text-sm font-medium font-brand"
          @click="addArrayItem('benefits')"
        >
          <font-awesome-icon icon="fa-solid fa-plus" />
          Ajouter un avantage
        </button>
      </div>
    </div>

    <!-- Section 7: Date d'expiration -->
    <div class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 p-6">
      <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
        <font-awesome-icon icon="fa-solid fa-calendar-alt" class="text-repae-blue-500" />
        Date d'expiration
      </h2>

      <div class="max-w-xs">
        <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
          Date limite de candidature <span class="text-red-500">*</span>
        </label>
        <input
          v-model="form.applicationDeadline"
          type="date"
          :min="minExpirationDate"
          :class="[
            'w-full px-4 py-3 bg-gray-50 dark:bg-repae-gray-900 border rounded-xl text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-repae-blue-500/20 focus:border-repae-blue-500 transition-colors cursor-pointer',
            errors.applicationDeadline ? 'border-red-500' : 'border-gray-200 dark:border-repae-gray-700'
          ]"
        />
        <p v-if="errors.applicationDeadline" class="mt-1 text-sm text-red-500">{{ errors.applicationDeadline }}</p>
      </div>
    </div>

    <!-- Actions -->
    <div class="flex flex-col sm:flex-row items-center justify-end gap-4">
      <button
        type="button"
        class="w-full sm:w-auto px-6 py-3 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-600 dark:text-repae-gray-300 hover:bg-gray-200 dark:hover:bg-repae-gray-600 font-medium font-brand rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
        @click="handlePreview"
      >
        <font-awesome-icon icon="fa-solid fa-eye" />
        Prévisualiser
      </button>
      <button
        type="submit"
        class="w-full sm:w-auto px-6 py-3 bg-repae-blue-500 hover:bg-repae-blue-600 text-white font-medium font-brand rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
      >
        <font-awesome-icon icon="fa-solid fa-paper-plane" />
        Publier l'offre
      </button>
    </div>
  </form>
</template>
