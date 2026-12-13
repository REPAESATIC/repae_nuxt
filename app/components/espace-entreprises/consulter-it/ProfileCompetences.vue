<script setup lang="ts">
import type { AlumniSkillItem } from '~/composables/useIdentityApi'
import { skillLevelConfig, SKILL_LEVELS } from '~/utils/labels'

const props = defineProps<{
  /** `AlumniItem.skills` */
  skills: AlumniSkillItem[]
}>()

// De la plus maîtrisée à la moins maîtrisée
const sortedSkills = computed(() =>
  [...props.skills].sort((a, b) => SKILL_LEVELS.indexOf(b.level) - SKILL_LEVELS.indexOf(a.level))
)
</script>

<template>
  <div class="bg-white dark:bg-repae-gray-800 rounded-xl border border-gray-200 dark:border-repae-gray-700 p-6">
    <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-6 flex items-center gap-2">
      <font-awesome-icon icon="fa-solid fa-code" class="text-emerald-500" />
      Compétences techniques
    </h2>

    <!-- Competences list with progress bars -->
    <div class="space-y-4">
      <div
        v-for="skill in sortedSkills"
        :key="skill.id"
        class="group"
      >
        <div class="flex items-center justify-between mb-1.5">
          <span class="font-medium text-repae-gray-900 dark:text-white text-sm">
            {{ skill.name }}
          </span>
          <div class="flex items-center gap-2">
            <span
              :class="[
                'px-2 py-0.5 rounded text-xs font-medium',
                skillLevelConfig[skill.level].color,
                'text-white'
              ]"
            >
              {{ skillLevelConfig[skill.level].label }}
            </span>
          </div>
        </div>
        <!-- Progress bar -->
        <div class="h-2 bg-gray-200 dark:bg-repae-gray-700 rounded-full overflow-hidden">
          <div
            :class="[
              'h-full rounded-full transition-all duration-500',
              skillLevelConfig[skill.level].color
            ]"
            :style="{ width: `${skillLevelConfig[skill.level].percent}%` }"
          />
        </div>
      </div>
    </div>

    <!-- Legend -->
    <div class="mt-6 pt-4 border-t border-gray-200 dark:border-repae-gray-700">
      <p class="text-xs text-repae-gray-500 dark:text-repae-gray-400 mb-2">Légende des niveaux :</p>
      <div class="flex flex-wrap gap-3">
        <div
          v-for="level in SKILL_LEVELS"
          :key="level"
          class="flex items-center gap-1.5"
        >
          <div :class="['w-3 h-3 rounded', skillLevelConfig[level].color]" />
          <span class="text-xs text-repae-gray-600 dark:text-repae-gray-400">
            {{ skillLevelConfig[level].label }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
