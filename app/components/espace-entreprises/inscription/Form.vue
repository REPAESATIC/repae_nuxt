<script setup lang="ts">
import type { CompanySector, CompanySize } from '~/types/company'
import { COMPANY_SECTORS, COMPANY_SIZES, companySectorConfig, companySizeConfig } from '~/utils/company-labels'

const emit = defineEmits<{
  (e: 'success'): void
}>()

// Form state
const currentStep = ref(1)
const totalSteps = 3
const isSubmitting = ref(false)

// Form data — champs alignés sur `PartnerCompany` (app/types/company.ts) + identifiants du compte
const formData = reactive({
  // Étape 1 - Entreprise
  name: '',
  sector: '' as '' | CompanySector,
  size: '' as '' | CompanySize,
  description: '',

  // Étape 2 - Coordonnées
  address: '',
  city: '',
  country: 'Côte d\'Ivoire',
  phoneNumber: '',
  websiteUrl: '',

  // Étape 3 - Compte
  email: '',
  password: '',
  passwordConfirm: '',
  acceptTerms: false,
})

// Validation errors
const errors = reactive<Record<string, string>>({})

// Options
const countries = [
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
  'Autre',
]

// Validation functions
const validateStep1 = () => {
  const newErrors: Record<string, string> = {}

  if (!formData.name.trim()) {
    newErrors.name = 'Le nom de l\'entreprise est requis'
  } else if (formData.name.length < 2) {
    newErrors.name = 'Le nom doit contenir au moins 2 caractères'
  }

  if (!formData.sector) {
    newErrors.sector = 'Veuillez sélectionner un secteur d\'activité'
  }

  if (!formData.size) {
    newErrors.size = 'Veuillez sélectionner la taille de l\'entreprise'
  }

  if (!formData.description.trim()) {
    newErrors.description = 'Une description est requise'
  } else if (formData.description.length < 50) {
    newErrors.description = 'La description doit contenir au moins 50 caractères'
  }

  Object.assign(errors, newErrors)
  return Object.keys(newErrors).length === 0
}

const validateStep2 = () => {
  const newErrors: Record<string, string> = {}

  if (!formData.address.trim()) {
    newErrors.address = 'L\'adresse est requise'
  }

  if (!formData.city.trim()) {
    newErrors.city = 'La ville est requise'
  }

  if (!formData.country) {
    newErrors.country = 'Veuillez sélectionner un pays'
  }

  if (!formData.phoneNumber.trim()) {
    newErrors.phoneNumber = 'Le numéro de téléphone est requis'
  } else if (!/^[\d\s+()-]{8,20}$/.test(formData.phoneNumber)) {
    newErrors.phoneNumber = 'Numéro de téléphone invalide'
  }

  if (formData.websiteUrl && !/^https?:\/\/.+\..+/.test(formData.websiteUrl)) {
    newErrors.websiteUrl = 'URL invalide (ex: https://example.com)'
  }

  Object.assign(errors, newErrors)
  return Object.keys(newErrors).length === 0
}

const validateStep3 = () => {
  const newErrors: Record<string, string> = {}

  if (!formData.email.trim()) {
    newErrors.email = 'L\'email est requis'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    newErrors.email = 'Email invalide'
  }

  if (!formData.password) {
    newErrors.password = 'Le mot de passe est requis'
  } else if (formData.password.length < 8) {
    newErrors.password = 'Le mot de passe doit contenir au moins 8 caracteres'
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
    newErrors.password = 'Le mot de passe doit contenir une majuscule, une minuscule et un chiffre'
  }

  if (!formData.passwordConfirm) {
    newErrors.passwordConfirm = 'Veuillez confirmer le mot de passe'
  } else if (formData.password !== formData.passwordConfirm) {
    newErrors.passwordConfirm = 'Les mots de passe ne correspondent pas'
  }

  if (!formData.acceptTerms) {
    newErrors.acceptTerms = 'Vous devez accepter les conditions d\'utilisation'
  }

  Object.assign(errors, newErrors)
  return Object.keys(newErrors).length === 0
}

const clearErrors = () => {
  Object.keys(errors).forEach(key => delete errors[key])
}

// Navigation
const nextStep = () => {
  clearErrors()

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
  clearErrors()
  if (currentStep.value > 1) {
    currentStep.value--
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

// Submit
const submit = async () => {
  clearErrors()

  if (!validateStep3()) {
    return
  }

  isSubmitting.value = true

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 2000))

  isSubmitting.value = false
  emit('success')
}
</script>

<template>
  <div class="w-full">
    <!-- Steps indicator -->
    <EspaceEntreprisesInscriptionSteps
      :current-step="currentStep"
      :total-steps="totalSteps"
      class="mb-8"
    />

    <!-- Form -->
    <form @submit.prevent="currentStep === totalSteps ? submit() : nextStep()">
      <!-- Etape 1: Informations entreprise -->
      <div v-show="currentStep === 1" class="space-y-6">
        <h2 class="text-xl font-bold font-brand text-repae-gray-900 dark:text-white mb-6">
          Informations de l'entreprise
        </h2>

        <!-- Nom -->
        <div>
          <label for="nom" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Nom de l'entreprise <span class="text-red-500">*</span>
          </label>
          <input
            id="nom"
            v-model="formData.name"
            type="text"
            placeholder="Ex: TechCorp CI"
            :class="[
              'w-full px-4 py-3 rounded-xl border bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors',
              errors.name
                ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/50 focus:border-emerald-500'
            ]"
          />
          <p v-if="errors.name" class="mt-1 text-sm text-red-500">{{ errors.name }}</p>
        </div>

        <!-- Secteur d'activite -->
        <div>
          <label for="secteur" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Secteur d'activite <span class="text-red-500">*</span>
          </label>
          <select
            id="secteur"
            v-model="formData.sector"
            :class="[
              'w-full px-4 py-3 rounded-xl border bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white transition-colors cursor-pointer',
              errors.sector
                ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/50 focus:border-emerald-500'
            ]"
          >
            <option value="">Sélectionnez un secteur</option>
            <option v-for="sector in COMPANY_SECTORS" :key="sector" :value="sector">
              {{ companySectorConfig[sector].label }}
            </option>
          </select>
          <p v-if="errors.sector" class="mt-1 text-sm text-red-500">{{ errors.sector }}</p>
        </div>

        <!-- Taille -->
        <div>
          <label class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Taille de l'entreprise <span class="text-red-500">*</span>
          </label>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label
              v-for="size in COMPANY_SIZES"
              :key="size"
              :class="[
                'flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all',
                formData.size === size
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10'
                  : 'border-gray-200 dark:border-repae-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700'
              ]"
            >
              <input
                v-model="formData.size"
                type="radio"
                :value="size"
                class="sr-only"
              />
              <div
                :class="[
                  'w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0',
                  formData.size === size
                    ? 'border-emerald-500 bg-emerald-500'
                    : 'border-gray-300 dark:border-repae-gray-600'
                ]"
              >
                <div v-if="formData.size === size" class="w-2 h-2 rounded-full bg-white" />
              </div>
              <span class="text-sm font-brand text-repae-gray-700 dark:text-repae-gray-300">
                {{ companySizeConfig[size].label }} ({{ companySizeConfig[size].description }})
              </span>
            </label>
          </div>
          <p v-if="errors.size" class="mt-1 text-sm text-red-500">{{ errors.size }}</p>
        </div>

        <!-- Description -->
        <div>
          <label for="description" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Description de l'entreprise <span class="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            v-model="formData.description"
            rows="4"
            placeholder="Decrivez votre entreprise, ses activites et sa mission..."
            :class="[
              'w-full px-4 py-3 rounded-xl border bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors resize-none',
              errors.description
                ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/50 focus:border-emerald-500'
            ]"
          />
          <div class="flex justify-between mt-1">
            <p v-if="errors.description" class="text-sm text-red-500">{{ errors.description }}</p>
            <p class="text-xs text-repae-gray-400 ml-auto">{{ formData.description.length }}/50 min</p>
          </div>
        </div>
      </div>

      <!-- Etape 2: Coordonnees -->
      <div v-show="currentStep === 2" class="space-y-6">
        <h2 class="text-xl font-bold font-brand text-repae-gray-900 dark:text-white mb-6">
          Coordonnees
        </h2>

        <!-- Adresse -->
        <div>
          <label for="adresse" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Adresse <span class="text-red-500">*</span>
          </label>
          <input
            id="adresse"
            v-model="formData.address"
            type="text"
            placeholder="Ex: 123 Boulevard de la Republique"
            :class="[
              'w-full px-4 py-3 rounded-xl border bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors',
              errors.address
                ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/50 focus:border-emerald-500'
            ]"
          />
          <p v-if="errors.address" class="mt-1 text-sm text-red-500">{{ errors.address }}</p>
        </div>

        <!-- Ville et Pays -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label for="ville" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
              Ville <span class="text-red-500">*</span>
            </label>
            <input
              id="ville"
              v-model="formData.city"
              type="text"
              placeholder="Ex: Abidjan"
              :class="[
                'w-full px-4 py-3 rounded-xl border bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors',
                errors.city
                  ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                  : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/50 focus:border-emerald-500'
              ]"
            />
            <p v-if="errors.city" class="mt-1 text-sm text-red-500">{{ errors.city }}</p>
          </div>

          <div>
            <label for="pays" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
              Pays <span class="text-red-500">*</span>
            </label>
            <select
              id="pays"
              v-model="formData.country"
              :class="[
                'w-full px-4 py-3 rounded-xl border bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white transition-colors cursor-pointer',
                errors.country
                  ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                  : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/50 focus:border-emerald-500'
              ]"
            >
              <option v-for="c in countries" :key="c" :value="c">{{ c }}</option>
            </select>
            <p v-if="errors.country" class="mt-1 text-sm text-red-500">{{ errors.country }}</p>
          </div>
        </div>

        <!-- Telephone -->
        <div>
          <label for="telephone" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Telephone <span class="text-red-500">*</span>
          </label>
          <input
            id="telephone"
            v-model="formData.phoneNumber"
            type="tel"
            placeholder="Ex: +225 27 20 00 00 00"
            :class="[
              'w-full px-4 py-3 rounded-xl border bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors',
              errors.phoneNumber
                ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/50 focus:border-emerald-500'
            ]"
          />
          <p v-if="errors.phoneNumber" class="mt-1 text-sm text-red-500">{{ errors.phoneNumber }}</p>
        </div>

        <!-- Site web -->
        <div>
          <label for="site_web" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Site web <span class="text-repae-gray-400">(optionnel)</span>
          </label>
          <input
            id="site_web"
            v-model="formData.websiteUrl"
            type="url"
            placeholder="Ex: https://www.votreentreprise.com"
            :class="[
              'w-full px-4 py-3 rounded-xl border bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors',
              errors.websiteUrl
                ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/50 focus:border-emerald-500'
            ]"
          />
          <p v-if="errors.websiteUrl" class="mt-1 text-sm text-red-500">{{ errors.websiteUrl }}</p>
        </div>
      </div>

      <!-- Etape 3: Compte utilisateur -->
      <div v-show="currentStep === 3" class="space-y-6">
        <h2 class="text-xl font-bold font-brand text-repae-gray-900 dark:text-white mb-6">
          Creer votre compte
        </h2>

        <!-- Email -->
        <div>
          <label for="email" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Email de connexion <span class="text-red-500">*</span>
          </label>
          <input
            id="email"
            v-model="formData.email"
            type="email"
            placeholder="Ex: contact@votreentreprise.com"
            :class="[
              'w-full px-4 py-3 rounded-xl border bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors',
              errors.email
                ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/50 focus:border-emerald-500'
            ]"
          />
          <p v-if="errors.email" class="mt-1 text-sm text-red-500">{{ errors.email }}</p>
        </div>

        <!-- Password -->
        <div>
          <label for="password" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Mot de passe <span class="text-red-500">*</span>
          </label>
          <input
            id="password"
            v-model="formData.password"
            type="password"
            placeholder="Minimum 8 caracteres"
            :class="[
              'w-full px-4 py-3 rounded-xl border bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors',
              errors.password
                ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/50 focus:border-emerald-500'
            ]"
          />
          <p v-if="errors.password" class="mt-1 text-sm text-red-500">{{ errors.password }}</p>
          <p v-else class="mt-1 text-xs text-repae-gray-400">
            Doit contenir au moins 8 caracteres, une majuscule, une minuscule et un chiffre
          </p>
        </div>

        <!-- Password confirm -->
        <div>
          <label for="password_confirm" class="block text-sm font-medium font-brand text-repae-gray-700 dark:text-repae-gray-300 mb-2">
            Confirmer le mot de passe <span class="text-red-500">*</span>
          </label>
          <input
            id="password_confirm"
            v-model="formData.passwordConfirm"
            type="password"
            placeholder="Retapez votre mot de passe"
            :class="[
              'w-full px-4 py-3 rounded-xl border bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white placeholder-repae-gray-400 transition-colors',
              errors.passwordConfirm
                ? 'border-red-500 focus:ring-red-500/50 focus:border-red-500'
                : 'border-gray-200 dark:border-repae-gray-700 focus:ring-emerald-500/50 focus:border-emerald-500'
            ]"
          />
          <p v-if="errors.passwordConfirm" class="mt-1 text-sm text-red-500">{{ errors.passwordConfirm }}</p>
        </div>

        <!-- CGU -->
        <div>
          <label
            :class="[
              'flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all',
              formData.acceptTerms
                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10'
                : errors.acceptTerms
                  ? 'border-red-500'
                  : 'border-gray-200 dark:border-repae-gray-700 hover:border-emerald-300 dark:hover:border-emerald-700'
            ]"
          >
            <input
              v-model="formData.acceptTerms"
              type="checkbox"
              class="sr-only"
            />
            <div
              :class="[
                'w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors',
                formData.acceptTerms
                  ? 'border-emerald-500 bg-emerald-500'
                  : 'border-gray-300 dark:border-repae-gray-600'
              ]"
            >
              <font-awesome-icon
                v-if="formData.acceptTerms"
                icon="fa-solid fa-check"
                class="text-white text-xs"
              />
            </div>
            <span class="text-sm text-repae-gray-600 dark:text-repae-gray-400">
              J'accepte les
              <NuxtLink to="/cgu" class="text-emerald-500 hover:text-emerald-600 underline">
                conditions generales d'utilisation
              </NuxtLink>
              et la
              <NuxtLink to="/confidentialite" class="text-emerald-500 hover:text-emerald-600 underline">
                politique de confidentialite
              </NuxtLink>
              du REPAE. <span class="text-red-500">*</span>
            </span>
          </label>
          <p v-if="errors.acceptTerms" class="mt-1 text-sm text-red-500">{{ errors.acceptTerms }}</p>
        </div>
      </div>

      <!-- Navigation buttons -->
      <div class="flex items-center justify-between mt-8 pt-6 border-t border-gray-200 dark:border-repae-gray-700">
        <button
          v-if="currentStep > 1"
          type="button"
          @click="prevStep"
          class="flex items-center gap-2 px-6 py-3 text-repae-gray-600 dark:text-repae-gray-400 hover:text-repae-gray-900 dark:hover:text-white font-medium font-brand transition-colors cursor-pointer"
        >
          <font-awesome-icon icon="fa-solid fa-arrow-left" />
          Precedent
        </button>
        <div v-else />

        <button
          type="submit"
          :disabled="isSubmitting"
          class="flex items-center gap-2 px-8 py-3 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 text-white rounded-xl font-medium font-brand transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <template v-if="isSubmitting">
            <font-awesome-icon icon="fa-solid fa-spinner" class="animate-spin" />
            Inscription en cours...
          </template>
          <template v-else-if="currentStep < totalSteps">
            Suivant
            <font-awesome-icon icon="fa-solid fa-arrow-right" />
          </template>
          <template v-else>
            <font-awesome-icon icon="fa-solid fa-check" />
            Creer mon compte
          </template>
        </button>
      </div>
    </form>
  </div>
</template>
