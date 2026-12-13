<script setup lang="ts">
import type { AlumniSkillItem, SkillLevel } from '~/composables/useIdentityApi'
import { skillLevelConfig, SKILL_LEVELS } from '~/utils/labels'

const props = defineProps<{
  /** `AlumniItem.skills` */
  skills: AlumniSkillItem[]
}>()

const emit = defineEmits<{
  (e: 'edit'): void
}>()

// Pas de regroupement par catégorie : `AlumniDto.skills` n'expose pas les groupes de compétences
// (SkillGroup). Liste unique, de la plus maîtrisée à la moins maîtrisée.
const sortedSkills = computed(() =>
  [...props.skills].sort((a, b) => SKILL_LEVELS.indexOf(b.level) - SKILL_LEVELS.indexOf(a.level))
)

// Couleurs des badges (le libellé du niveau vient de `skillLevelConfig`)
const skillBadgeClass: Record<SkillLevel, string> = {
  EXPERT: 'bg-repae-blue-100 text-repae-blue-700 dark:bg-repae-blue-500/20 dark:text-repae-blue-300',
  ADVANCED: 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400',
  INTERMEDIATE: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
  BEGINNER: 'bg-gray-100 text-gray-700 dark:bg-gray-500/20 dark:text-gray-400',
}
</script>

<template>
  <div class="bg-white dark:bg-repae-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-repae-gray-700">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white flex items-center gap-2">
        <font-awesome-icon icon="fa-solid fa-star" class="text-repae-blue-500" />
        Compétences
      </h2>
      <button
        class="text-sm text-repae-blue-500 hover:text-repae-blue-600 font-medium font-brand cursor-pointer"
        @click="emit('edit')"
      >
        Modifier
      </button>
    </div>

    <!-- Compétences -->
    <div v-if="sortedSkills.length > 0" class="flex flex-wrap gap-2">
      <div
        v-for="skill in sortedSkills"
        :key="skill.id"
        class="group relative"
      >
        <div
          class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all cursor-default"
          :class="skillBadgeClass[skill.level]"
        >
          <span>{{ skill.name }}</span>
        </div>

        <!-- Tooltip on hover -->
        <div
          class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-repae-gray-900 dark:bg-repae-gray-700 text-white text-xs rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-10"
        >
          <div class="font-semibold">{{ skill.name }}</div>
          <div class="text-gray-300">{{ skillLevelConfig[skill.level].label }}</div>
          <!-- Arrow -->
          <div class="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-repae-gray-900 dark:border-t-repae-gray-700" />
        </div>
      </div>
    </div>

    <!-- Légende -->
    <div class="mt-6 pt-4 border-t border-gray-200 dark:border-repae-gray-700">
      <div class="flex flex-wrap items-center gap-4 text-xs text-repae-gray-500 dark:text-repae-gray-400">
        <span class="font-medium">Niveaux :</span>
        <div
          v-for="level in SKILL_LEVELS"
          :key="level"
          class="flex items-center gap-1.5"
        >
          <span
            class="w-2.5 h-2.5 rounded-full"
            :class="skillLevelConfig[level].color"
          />
          <span>{{ skillLevelConfig[level].label }}</span>
        </div>
      </div>
    </div>

    <!-- Empty state -->
    <div
      v-if="skills.length === 0"
      class="text-center py-8"
    >
      <font-awesome-icon icon="fa-solid fa-star" class="text-4xl text-gray-300 dark:text-repae-gray-600 mb-3" />
      <p class="text-repae-gray-500 dark:text-repae-gray-400 font-brand">
        Aucune compétence renseignée
      </p>
    </div>
  </div>
</template>
