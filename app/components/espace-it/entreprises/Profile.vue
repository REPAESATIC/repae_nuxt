<script setup lang="ts">
import type { AlumniCompany } from '~/types/company'
import { getPrimaryFounder } from '~/data/espace-it/entreprises-alumni'
import { companySectorConfig } from '~/utils/company-labels'

const props = defineProps<{
  company: AlumniCompany
}>()

const NuxtLink = resolveComponent('NuxtLink')

const sector = computed(() => companySectorConfig[props.company.sector])
const founder = computed(() => getPrimaryFounder(props.company))
const coFounders = computed(() => props.company.founders.filter(f => f !== founder.value))
</script>

<template>
  <div class="space-y-6">
    <!-- Header Card -->
    <div class="bg-white dark:bg-repae-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-repae-gray-700">
      <!-- Cover gradient -->
      <div class="h-32 sm:h-40 bg-gradient-to-r from-repae-blue-500 via-repae-blue-600 to-purple-600" />

      <!-- Main info -->
      <div class="relative px-4 sm:px-6 pb-6">
        <!-- Logo -->
        <div class="relative -mt-12 sm:-mt-16 mb-4">
          <img
            :src="company.logoUrl ?? undefined"
            :alt="company.name"
            class="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-white dark:border-repae-gray-800 shadow-lg bg-white"
          />
        </div>

        <div class="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div>
            <!-- Nom et secteur -->
            <div class="flex flex-wrap items-center gap-3">
              <h1 class="text-2xl sm:text-3xl font-bold font-brand text-repae-gray-900 dark:text-white">
                {{ company.name }}
              </h1>
              <span
                :class="[
                  'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium',
                  sector.color
                ]"
              >
                <font-awesome-icon :icon="sector.icon" />
                {{ sector.label }}
              </span>
            </div>

            <!-- Description courte -->
            <p v-if="company.summary" class="text-lg text-repae-gray-600 dark:text-repae-gray-400 font-brand mt-2">
              {{ company.summary }}
            </p>

            <!-- Meta info -->
            <div class="flex flex-wrap items-center gap-4 mt-4">
              <div class="flex items-center gap-1.5 text-sm text-repae-gray-500 dark:text-repae-gray-400">
                <font-awesome-icon icon="fa-solid fa-map-marker-alt" class="text-repae-blue-500" />
                <span>{{ company.city }}, {{ company.country }}</span>
              </div>
              <div class="flex items-center gap-1.5 text-sm text-repae-gray-500 dark:text-repae-gray-400">
                <font-awesome-icon icon="fa-solid fa-calendar-alt" class="text-repae-blue-500" />
                <span>Créée en {{ company.foundedYear }}</span>
              </div>
              <div v-if="company.employeeCountRange" class="flex items-center gap-1.5 text-sm text-repae-gray-500 dark:text-repae-gray-400">
                <font-awesome-icon icon="fa-solid fa-users" class="text-repae-blue-500" />
                <span>{{ company.employeeCountRange }} employés</span>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex flex-wrap gap-2">
            <a
              v-if="company.websiteUrl"
              :href="company.websiteUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-4 py-2.5 bg-repae-blue-500 hover:bg-repae-blue-600 text-white font-medium font-brand text-sm rounded-xl transition-colors cursor-pointer"
            >
              <font-awesome-icon icon="fa-solid fa-globe" />
              <span>Visiter le site</span>
            </a>
            <a
              v-if="company.linkedinUrl"
              :href="company.linkedinUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0A66C2] hover:bg-[#004182] text-white font-medium font-brand text-sm rounded-xl transition-colors cursor-pointer"
            >
              <font-awesome-icon icon="fa-brands fa-linkedin" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Main Content -->
      <div class="lg:col-span-2 space-y-6">
        <!-- À propos -->
        <div class="bg-white dark:bg-repae-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-repae-gray-700">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white flex items-center gap-2 mb-4">
            <font-awesome-icon icon="fa-solid fa-building" class="text-repae-blue-500" />
            À propos
          </h2>
          <div class="prose prose-sm dark:prose-invert max-w-none">
            <p
              v-for="(paragraph, index) in company.description.split('\n\n')"
              :key="index"
              class="text-repae-gray-600 dark:text-repae-gray-300 leading-relaxed mb-4 last:mb-0"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>

        <!-- Services -->
        <div class="bg-white dark:bg-repae-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-repae-gray-700">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white flex items-center gap-2 mb-4">
            <font-awesome-icon icon="fa-solid fa-briefcase" class="text-repae-blue-500" />
            Services
          </h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              v-for="service in company.services"
              :key="service"
              class="flex items-center gap-3 p-3 bg-gray-50 dark:bg-repae-gray-700/50 rounded-xl"
            >
              <div class="w-8 h-8 rounded-lg bg-repae-blue-100 dark:bg-repae-blue-500/20 flex items-center justify-center flex-shrink-0">
                <font-awesome-icon icon="fa-solid fa-check" class="text-repae-blue-500 text-sm" />
              </div>
              <span class="text-sm text-repae-gray-700 dark:text-repae-gray-300">{{ service }}</span>
            </div>
          </div>
        </div>

        <!-- Technologies -->
        <div class="bg-white dark:bg-repae-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-repae-gray-700">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white flex items-center gap-2 mb-4">
            <font-awesome-icon icon="fa-solid fa-code" class="text-repae-blue-500" />
            Technologies
          </h2>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tech in company.technologies"
              :key="tech"
              class="px-3 py-1.5 bg-repae-blue-100 dark:bg-repae-blue-500/20 text-repae-blue-700 dark:text-repae-blue-300 text-sm font-medium rounded-lg"
            >
              {{ tech }}
            </span>
          </div>
        </div>

        <!-- Clients notables -->
        <div
          v-if="company.notableClients.length > 0"
          class="bg-white dark:bg-repae-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-repae-gray-700"
        >
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white flex items-center gap-2 mb-4">
            <font-awesome-icon icon="fa-solid fa-handshake" class="text-repae-blue-500" />
            Clients notables
          </h2>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="client in company.notableClients"
              :key="client"
              class="px-3 py-1.5 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-700 dark:text-repae-gray-300 text-sm font-medium rounded-lg"
            >
              {{ client }}
            </span>
          </div>
        </div>

        <!-- Récompenses -->
        <div
          v-if="company.awards.length > 0"
          class="bg-white dark:bg-repae-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-repae-gray-700"
        >
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white flex items-center gap-2 mb-4">
            <font-awesome-icon icon="fa-solid fa-trophy" class="text-repae-blue-500" />
            Récompenses & Certifications
          </h2>
          <div class="space-y-3">
            <div
              v-for="award in company.awards"
              :key="award"
              class="flex items-center gap-3"
            >
              <div class="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                <font-awesome-icon icon="fa-solid fa-star" class="text-amber-500 text-sm" />
              </div>
              <span class="text-sm text-repae-gray-700 dark:text-repae-gray-300">{{ award }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-6">
        <!-- Fondateur -->
        <div v-if="founder" class="bg-white dark:bg-repae-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-repae-gray-700">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white flex items-center gap-2 mb-4">
            <font-awesome-icon icon="fa-solid fa-user-tie" class="text-repae-blue-500" />
            Fondateur
          </h2>
          <component
            :is="founder.alumniId ? NuxtLink : 'div'"
            v-bind="founder.alumniId ? { to: `/espace-it/annuaire/${founder.alumniId}` } : {}"
            class="group flex items-center gap-4 p-3 -mx-3 rounded-xl hover:bg-gray-50 dark:hover:bg-repae-gray-700/50 transition-colors"
          >
            <img
              :src="founder.photoUrl ?? undefined"
              :alt="`${founder.firstName} ${founder.lastName}`"
              class="w-14 h-14 rounded-xl object-cover border border-gray-200 dark:border-repae-gray-600"
            />
            <div class="flex-1">
              <p class="font-semibold text-repae-gray-900 dark:text-white group-hover:text-repae-blue-500 transition-colors">
                {{ founder.firstName }} {{ founder.lastName }}
              </p>
              <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
                {{ founder.title }}
              </p>
              <p v-if="founder.promotion" class="text-xs text-repae-gray-400 dark:text-repae-gray-500 mt-0.5">
                Promotion {{ founder.promotion }}
              </p>
            </div>
            <font-awesome-icon
              v-if="founder.alumniId"
              icon="fa-solid fa-chevron-right"
              class="text-repae-gray-400 group-hover:text-repae-blue-500 transition-colors"
            />
          </component>

          <!-- Co-fondateurs -->
          <div
            v-if="coFounders.length > 0"
            class="mt-4 pt-4 border-t border-gray-200 dark:border-repae-gray-700"
          >
            <p class="text-sm font-medium text-repae-gray-500 dark:text-repae-gray-400 mb-3">
              Co-fondateurs
            </p>
            <div class="space-y-3">
              <div
                v-for="coFounder in coFounders"
                :key="`${coFounder.firstName}-${coFounder.lastName}`"
                class="flex items-center gap-3"
              >
                <img
                  :src="coFounder.photoUrl ?? undefined"
                  :alt="`${coFounder.firstName} ${coFounder.lastName}`"
                  class="w-10 h-10 rounded-lg object-cover border border-gray-200 dark:border-repae-gray-600"
                />
                <div>
                  <p class="text-sm font-medium text-repae-gray-900 dark:text-white">
                    {{ coFounder.firstName }} {{ coFounder.lastName }}
                  </p>
                  <p class="text-xs text-repae-gray-500 dark:text-repae-gray-400">
                    {{ coFounder.title }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact -->
        <div class="bg-white dark:bg-repae-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-repae-gray-700">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white flex items-center gap-2 mb-4">
            <font-awesome-icon icon="fa-solid fa-address-book" class="text-repae-blue-500" />
            Contact
          </h2>
          <div class="space-y-3">
            <a
              v-if="company.contactEmail"
              :href="`mailto:${company.contactEmail}`"
              class="flex items-center gap-3 text-sm text-repae-gray-600 dark:text-repae-gray-400 hover:text-repae-blue-500 dark:hover:text-repae-blue-400 transition-colors"
            >
              <div class="w-8 h-8 rounded-lg bg-gray-100 dark:bg-repae-gray-700 flex items-center justify-center">
                <font-awesome-icon icon="fa-solid fa-envelope" class="text-repae-gray-500" />
              </div>
              <span class="truncate">{{ company.contactEmail }}</span>
            </a>

            <a
              v-if="company.phoneNumber"
              :href="`tel:${company.phoneNumber}`"
              class="flex items-center gap-3 text-sm text-repae-gray-600 dark:text-repae-gray-400 hover:text-repae-blue-500 dark:hover:text-repae-blue-400 transition-colors"
            >
              <div class="w-8 h-8 rounded-lg bg-gray-100 dark:bg-repae-gray-700 flex items-center justify-center">
                <font-awesome-icon icon="fa-solid fa-phone" class="text-repae-gray-500" />
              </div>
              <span>{{ company.phoneNumber }}</span>
            </a>

            <div class="flex items-start gap-3 text-sm text-repae-gray-600 dark:text-repae-gray-400">
              <div class="w-8 h-8 rounded-lg bg-gray-100 dark:bg-repae-gray-700 flex items-center justify-center flex-shrink-0">
                <font-awesome-icon icon="fa-solid fa-map-marker-alt" class="text-repae-gray-500" />
              </div>
              <div>
                <p v-if="company.address">{{ company.address }}</p>
                <p>{{ company.city }}, {{ company.country }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Chiffre d'affaires -->
        <div
          v-if="company.revenueRange"
          class="bg-white dark:bg-repae-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-repae-gray-700"
        >
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white flex items-center gap-2 mb-4">
            <font-awesome-icon icon="fa-solid fa-chart-line" class="text-repae-blue-500" />
            Chiffre d'affaires
          </h2>
          <p class="text-2xl font-bold text-repae-blue-500">
            {{ company.revenueRange }}
          </p>
        </div>

        <!-- Actions rapides -->
        <div class="bg-white dark:bg-repae-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-repae-gray-700">
          <h2 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white flex items-center gap-2 mb-4">
            <font-awesome-icon icon="fa-solid fa-bolt" class="text-repae-blue-500" />
            Actions rapides
          </h2>
          <div class="space-y-2">
            <a
              v-if="company.contactEmail"
              :href="`mailto:${company.contactEmail}`"
              class="flex items-center gap-2 w-full px-4 py-2.5 bg-repae-blue-50 dark:bg-repae-blue-500/10 text-repae-blue-600 dark:text-repae-blue-400 font-medium text-sm rounded-xl hover:bg-repae-blue-100 dark:hover:bg-repae-blue-500/20 transition-colors cursor-pointer"
            >
              <font-awesome-icon icon="fa-solid fa-envelope" />
              Contacter l'entreprise
            </a>
            <button
              class="flex items-center gap-2 w-full px-4 py-2.5 bg-gray-100 dark:bg-repae-gray-700 text-repae-gray-700 dark:text-repae-gray-300 font-medium text-sm rounded-xl hover:bg-gray-200 dark:hover:bg-repae-gray-600 transition-colors cursor-pointer"
            >
              <font-awesome-icon icon="fa-solid fa-share" />
              Partager
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
