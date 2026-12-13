<script setup lang="ts">
import type { AvailabilityStatus } from '~/types/alumni'
import type { ExperienceLevel } from '~/types/job'
import { availabilityConfig } from '~/utils/labels'
import { experienceLevelConfig } from '~/utils/job-labels'
import {
  itProfileCountries,
  itProfilePromotions,
  itProfileSkillNames,
} from '~/data/espace-entreprises/profils-it'

const props = defineProps<{
  selectedAvailability: AvailabilityStatus | 'all'
  selectedExperienceLevel: ExperienceLevel | 'all'
  selectedSkills: string[]
  /** Nom du pays (`AlumniDto.country`) ; GET /alumnis attend `countryId`. */
  selectedCountry: string | 'all'
  /** Année (`AlumniDto.promotion`) ; GET /alumnis attend `promotionId`. */
  selectedPromotion: number | 'all'
}>()

const emit = defineEmits<{
  (e: 'update:selectedAvailability', value: AvailabilityStatus | 'all'): void
  (e: 'update:selectedExperienceLevel', value: ExperienceLevel | 'all'): void
  (e: 'update:selectedSkills', value: string[]): void
  (e: 'update:selectedCountry', value: string | 'all'): void
  (e: 'update:selectedPromotion', value: number | 'all'): void
  (e: 'reset'): void
}>()

const showSkillsDropdown = ref(false)
const skillSearch = ref('')

const filteredSkills = computed(() => {
  if (!skillSearch.value) return itProfileSkillNames.slice(0, 15)
  return itProfileSkillNames.filter(c =>
    c.toLowerCase().includes(skillSearch.value.toLowerCase())
  )
})

const toggleSkill = (skill: string) => {
  const newSkills = props.selectedSkills.includes(skill)
    ? props.selectedSkills.filter(c => c !== skill)
    : [...props.selectedSkills, skill]
  emit('update:selectedSkills', newSkills)
}

const removeSkill = (skill: string) => {
  emit('update:selectedSkills', props.selectedSkills.filter(c => c !== skill))
}

const hasActiveFilters = computed(() => {
  return props.selectedAvailability !== 'all' ||
    props.selectedExperienceLevel !== 'all' ||
    props.selectedSkills.length > 0 ||
    props.selectedCountry !== 'all' ||
    props.selectedPromotion !== 'all'
})

// Close dropdown when clicking outside
const dropdownRef = ref<HTMLElement | null>(null)
onMounted(() => {
  document.addEventListener('click', (e) => {
    if (dropdownRef.value && !dropdownRef.value.contains(e.target as Node)) {
      showSkillsDropdown.value = false
    }
  })
})
</script>

<template>
  <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-5">
    <div class="flex items-center justify-between mb-4">
      <h3 class="font-semibold font-brand text-repae-gray-900 dark:text-white flex items-center gap-2">
        <font-awesome-icon icon="fa-solid fa-filter" class="text-emerald-500" />
        Filtres
      </h3>
      <button
        v-if="hasActiveFilters"
        type="button"
        class="text-sm text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium cursor-pointer"
        @click="emit('reset')"
      >
        Réinitialiser
      </button>
    </div>

    <div class="space-y-5">
      <!-- Disponibilité (hors backend) -->
      <div>
        <label class="block text-sm font-medium text-repae-gray-700 dark:text-repae-gray-300 mb-2">
          Disponibilité
        </label>
        <select
          :value="selectedAvailability"
          class="w-full px-3 py-2 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-lg text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 cursor-pointer"
          @change="emit('update:selectedAvailability', ($event.target as HTMLSelectElement).value as AvailabilityStatus | 'all')"
        >
          <option value="all">Toutes</option>
          <option v-for="(config, key) in availabilityConfig" :key="key" :value="key">
            {{ config.label }}
          </option>
        </select>
      </div>

      <!-- Niveau d'expérience (dérivé des expériences) -->
      <div>
        <label class="block text-sm font-medium text-repae-gray-700 dark:text-repae-gray-300 mb-2">
          Niveau d'expérience
        </label>
        <select
          :value="selectedExperienceLevel"
          class="w-full px-3 py-2 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-lg text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 cursor-pointer"
          @change="emit('update:selectedExperienceLevel', ($event.target as HTMLSelectElement).value as ExperienceLevel | 'all')"
        >
          <option value="all">Tous niveaux</option>
          <option v-for="(config, key) in experienceLevelConfig" :key="key" :value="key">
            {{ config.label }} ({{ config.years }})
          </option>
        </select>
      </div>

      <!-- Compétences -->
      <div ref="dropdownRef">
        <label class="block text-sm font-medium text-repae-gray-700 dark:text-repae-gray-300 mb-2">
          Compétences
        </label>

        <!-- Compétences sélectionnées -->
        <div v-if="selectedSkills.length > 0" class="flex flex-wrap gap-1.5 mb-2">
          <span
            v-for="comp in selectedSkills"
            :key="comp"
            class="inline-flex items-center gap-1 px-2 py-1 bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 rounded-lg text-xs"
          >
            {{ comp }}
            <button
              type="button"
              class="hover:text-emerald-900 dark:hover:text-emerald-200 cursor-pointer"
              @click="removeSkill(comp)"
            >
              <font-awesome-icon icon="fa-solid fa-times" class="text-[10px]" />
            </button>
          </span>
        </div>

        <!-- Dropdown trigger -->
        <div class="relative">
          <button
            type="button"
            class="w-full px-3 py-2 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-lg text-sm text-left text-repae-gray-500 dark:text-repae-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 cursor-pointer flex items-center justify-between"
            @click="showSkillsDropdown = !showSkillsDropdown"
          >
            <span>{{ selectedSkills.length > 0 ? 'Ajouter plus...' : 'Sélectionner...' }}</span>
            <font-awesome-icon
              icon="fa-solid fa-chevron-down"
              :class="['transition-transform', showSkillsDropdown ? 'rotate-180' : '']"
            />
          </button>

          <!-- Dropdown -->
          <Transition
            enter-active-class="transition ease-out duration-100"
            enter-from-class="transform opacity-0 scale-95"
            enter-to-class="transform opacity-100 scale-100"
            leave-active-class="transition ease-in duration-75"
            leave-from-class="transform opacity-100 scale-100"
            leave-to-class="transform opacity-0 scale-95"
          >
            <div
              v-if="showSkillsDropdown"
              class="absolute z-10 mt-1 w-full bg-white dark:bg-repae-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-repae-gray-700 p-2"
            >
              <input
                v-model="skillSearch"
                type="text"
                placeholder="Rechercher..."
                class="w-full px-3 py-2 mb-2 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-lg text-sm text-repae-gray-900 dark:text-white placeholder-repae-gray-400 focus:outline-none"
              />
              <div class="max-h-48 overflow-y-auto space-y-1">
                <button
                  v-for="comp in filteredSkills"
                  :key="comp"
                  type="button"
                  :class="[
                    'w-full px-3 py-2 text-left text-sm rounded-lg cursor-pointer flex items-center justify-between',
                    selectedSkills.includes(comp)
                      ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400'
                      : 'text-repae-gray-700 dark:text-repae-gray-300 hover:bg-gray-100 dark:hover:bg-repae-gray-700'
                  ]"
                  @click="toggleSkill(comp)"
                >
                  {{ comp }}
                  <font-awesome-icon
                    v-if="selectedSkills.includes(comp)"
                    icon="fa-solid fa-check"
                    class="text-xs"
                  />
                </button>
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Pays (GET /alumnis : countryId) -->
      <div>
        <label class="block text-sm font-medium text-repae-gray-700 dark:text-repae-gray-300 mb-2">
          Pays
        </label>
        <select
          :value="selectedCountry"
          class="w-full px-3 py-2 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-lg text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 cursor-pointer"
          @change="emit('update:selectedCountry', ($event.target as HTMLSelectElement).value)"
        >
          <option value="all">Tous les pays</option>
          <option v-for="country in itProfileCountries" :key="country" :value="country">
            {{ country }}
          </option>
        </select>
      </div>

      <!-- Promotion -->
      <div>
        <label class="block text-sm font-medium text-repae-gray-700 dark:text-repae-gray-300 mb-2">
          Promotion
        </label>
        <select
          :value="selectedPromotion"
          class="w-full px-3 py-2 bg-gray-50 dark:bg-repae-gray-900 border border-gray-200 dark:border-repae-gray-700 rounded-lg text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 cursor-pointer"
          @change="emit('update:selectedPromotion', ($event.target as HTMLSelectElement).value === 'all' ? 'all' : Number(($event.target as HTMLSelectElement).value))"
        >
          <option value="all">Toutes les promotions</option>
          <option v-for="promo in itProfilePromotions" :key="promo" :value="promo">
            Promotion {{ promo }}
          </option>
        </select>
      </div>
    </div>
  </div>
</template>
