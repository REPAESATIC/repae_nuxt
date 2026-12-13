<script setup lang="ts">
import type { CompanySector, CompanySize, PartnerCompany } from '~/types/company'
import type { LoyaltyTier } from '~/types/loyalty'
import { getPartnerCompaniesPaginated, partnerCompaniesMock } from '~/data/admin/entreprises'
import { findLoyaltyAccountByCompanyId, getLoyaltyTier } from '~/data/espace-entreprises/fidelite'
import {
  COMPANY_SECTORS,
  COMPANY_SIZES,
  companySectorConfig,
  companySizeConfig,
  companyVerificationConfig,
} from '~/utils/company-labels'
import { loyaltyTierConfig } from '~/utils/loyalty-labels'

definePageMeta({
  layout: 'admin',
})

const toast = useToast()

// State
const companies = ref<PartnerCompany[]>([])
const total = ref(0)
const page = ref(1)
const limit = ref(20)
const loading = ref(true)
const searchQuery = ref('')
const verifiedFilter = ref<'' | 'true' | 'false'>('')
const sizeFilter = ref<'' | CompanySize>('')
const sectorFilter = ref<'' | CompanySector>('')

// Verify action
const verifying = ref<string | null>(null)

// Computed
const totalPages = computed(() => Math.ceil(total.value / limit.value))

// Fetch data (mock)
const loadCompanies = async () => {
  loading.value = true
  try {
    await new Promise(resolve => setTimeout(resolve, 300))
    const result = getPartnerCompaniesPaginated({
      search: searchQuery.value || undefined,
      isVerified: verifiedFilter.value === '' ? undefined : verifiedFilter.value === 'true',
      size: sizeFilter.value || undefined,
      sector: sectorFilter.value || undefined,
      page: page.value,
      limit: limit.value,
    })
    companies.value = result.data
    total.value = result.total
  } catch {
    toast.error('Erreur de chargement', 'Impossible de charger les entreprises.')
  } finally {
    loading.value = false
  }
}

// Watchers
watch([searchQuery, verifiedFilter, sizeFilter, sectorFilter], () => {
  page.value = 1
  loadCompanies()
})

watch(page, () => loadCompanies())

// Init
onMounted(() => {
  loadCompanies()
})

// Actions
const handleVerify = async (item: PartnerCompany) => {
  verifying.value = item.id
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    const found = partnerCompaniesMock.find(c => c.id === item.id)
    if (found) {
      found.isVerified = !found.isVerified
      found.updatedAt = new Date().toISOString()
    }
    toast.success(
      found?.isVerified ? 'Entreprise vérifiée' : 'Vérification retirée',
      `${item.name} a été ${found?.isVerified ? 'vérifiée' : 'dévérifiée'} avec succès.`,
    )
    await loadCompanies()
  } catch {
    toast.error('Erreur', 'Impossible de modifier le statut de vérification.')
  } finally {
    verifying.value = null
  }
}

// Helpers
/** Palier de fidélité déduit du solde de points (Bronze sans compte de fidélité). */
const tierOf = (item: PartnerCompany): LoyaltyTier =>
  getLoyaltyTier(findLoyaltyAccountByCompanyId(item.id)?.pointsBalance ?? 0)

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
</script>

<template>
  <div>
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div>
        <h2 class="text-xl font-bold font-brand text-repae-gray-900 dark:text-white">
          Entreprises
        </h2>
        <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400 mt-1">
          {{ total }} entreprise{{ total > 1 ? 's' : '' }} au total
        </p>
      </div>
      <NuxtLink
        to="/admin/entreprises/creer"
        class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-repae-blue-500 hover:bg-repae-blue-600 text-white font-semibold font-brand text-sm transition-colors cursor-pointer"
      >
        <font-awesome-icon icon="fa-solid fa-plus" />
        Nouvelle entreprise
      </NuxtLink>
    </div>

    <!-- Filters -->
    <div class="flex flex-col sm:flex-row gap-3 mb-6">
      <!-- Search -->
      <div class="relative flex-1">
        <font-awesome-icon
          icon="fa-solid fa-search"
          class="absolute left-3 top-1/2 -translate-y-1/2 text-repae-gray-400 text-sm"
        />
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Rechercher une entreprise..."
          class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-repae-gray-800 border border-gray-200 dark:border-repae-gray-700 text-sm text-repae-gray-900 dark:text-white placeholder:text-repae-gray-400 focus:outline-none focus:ring-2 focus:ring-repae-blue-500/30 focus:border-repae-blue-500 transition-all"
        />
      </div>

      <!-- Verified filter -->
      <select
        v-model="verifiedFilter"
        class="px-4 py-2.5 rounded-xl bg-white dark:bg-repae-gray-800 border border-gray-200 dark:border-repae-gray-700 text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-repae-blue-500/30 focus:border-repae-blue-500 cursor-pointer"
      >
        <option value="">Tous les statuts</option>
        <option value="true">Vérifiée</option>
        <option value="false">Non vérifiée</option>
      </select>

      <!-- Taille filter -->
      <select
        v-model="sizeFilter"
        class="px-4 py-2.5 rounded-xl bg-white dark:bg-repae-gray-800 border border-gray-200 dark:border-repae-gray-700 text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-repae-blue-500/30 focus:border-repae-blue-500 cursor-pointer"
      >
        <option value="">Toutes les tailles</option>
        <option v-for="size in COMPANY_SIZES" :key="size" :value="size">
          {{ companySizeConfig[size].label }}
        </option>
      </select>

      <!-- Secteur filter -->
      <select
        v-model="sectorFilter"
        class="px-4 py-2.5 rounded-xl bg-white dark:bg-repae-gray-800 border border-gray-200 dark:border-repae-gray-700 text-sm text-repae-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-repae-blue-500/30 focus:border-repae-blue-500 cursor-pointer"
      >
        <option value="">Tous les secteurs</option>
        <option v-for="sector in COMPANY_SECTORS" :key="sector" :value="sector">
          {{ companySectorConfig[sector].label }}
        </option>
      </select>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="flex items-center justify-center py-20">
      <font-awesome-icon icon="fa-solid fa-spinner" class="text-repae-blue-500 text-2xl animate-spin" />
    </div>

    <!-- Empty state -->
    <div
      v-else-if="companies.length === 0"
      class="text-center py-20 bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700"
    >
      <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-repae-blue-100 dark:bg-repae-blue-500/15 flex items-center justify-center">
        <font-awesome-icon icon="fa-solid fa-building" class="text-repae-blue-500 text-2xl" />
      </div>
      <h3 class="text-lg font-semibold font-brand text-repae-gray-900 dark:text-white mb-2">
        Aucune entreprise
      </h3>
      <p class="text-sm text-repae-gray-500 dark:text-repae-gray-400 mb-4">
        {{ searchQuery || verifiedFilter || sizeFilter || sectorFilter ? 'Aucun résultat pour ces filtres.' : 'Aucune entreprise partenaire enregistrée pour le moment.' }}
      </p>
      <NuxtLink
        v-if="!searchQuery && !verifiedFilter && !sizeFilter && !sectorFilter"
        to="/admin/entreprises/creer"
        class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-repae-blue-500 hover:bg-repae-blue-600 text-white font-semibold font-brand text-sm transition-colors cursor-pointer"
      >
        <font-awesome-icon icon="fa-solid fa-plus" />
        Créer une entreprise
      </NuxtLink>
    </div>

    <!-- Table -->
    <div v-else class="bg-white dark:bg-repae-gray-800 rounded-2xl border border-gray-200 dark:border-repae-gray-700 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b border-gray-200 dark:border-repae-gray-700">
              <th class="text-left px-6 py-4 text-xs font-semibold font-brand text-repae-gray-500 dark:text-repae-gray-400 uppercase tracking-wider">
                Entreprise
              </th>
              <th class="text-left px-6 py-4 text-xs font-semibold font-brand text-repae-gray-500 dark:text-repae-gray-400 uppercase tracking-wider hidden md:table-cell">
                Secteur
              </th>
              <th class="text-left px-6 py-4 text-xs font-semibold font-brand text-repae-gray-500 dark:text-repae-gray-400 uppercase tracking-wider hidden md:table-cell">
                Taille
              </th>
              <th class="text-left px-6 py-4 text-xs font-semibold font-brand text-repae-gray-500 dark:text-repae-gray-400 uppercase tracking-wider hidden sm:table-cell">
                Statut
              </th>
              <th class="text-left px-6 py-4 text-xs font-semibold font-brand text-repae-gray-500 dark:text-repae-gray-400 uppercase tracking-wider hidden lg:table-cell">
                Badge
              </th>
              <th class="text-left px-6 py-4 text-xs font-semibold font-brand text-repae-gray-500 dark:text-repae-gray-400 uppercase tracking-wider hidden lg:table-cell">
                Date
              </th>
              <th class="px-6 py-4" />
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-repae-gray-700/50">
            <tr
              v-for="item in companies"
              :key="item.id"
              class="hover:bg-gray-50 dark:hover:bg-repae-gray-700/30 transition-colors"
            >
              <!-- Entreprise (logo + nom + email) -->
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div
                    v-if="item.logoUrl"
                    class="w-10 h-10 rounded-full bg-cover bg-center shrink-0 hidden sm:block"
                    :style="{ backgroundImage: `url(${item.logoUrl})` }"
                  />
                  <div
                    v-else
                    class="w-10 h-10 rounded-full bg-repae-blue-100 dark:bg-repae-blue-500/15 items-center justify-center shrink-0 hidden sm:flex"
                  >
                    <font-awesome-icon icon="fa-solid fa-building" class="text-repae-blue-500 text-sm" />
                  </div>
                  <div class="min-w-0">
                    <p class="text-sm font-semibold font-brand text-repae-gray-900 dark:text-white truncate max-w-xs">
                      {{ item.name }}
                    </p>
                    <p class="text-xs text-repae-gray-500 dark:text-repae-gray-400 truncate max-w-xs mt-0.5">
                      {{ item.contactEmail }}
                    </p>
                  </div>
                </div>
              </td>

              <!-- Secteur -->
              <td class="px-6 py-4 hidden md:table-cell">
                <span class="text-sm text-repae-gray-600 dark:text-repae-gray-300">
                  {{ companySectorConfig[item.sector].label }}
                </span>
              </td>

              <!-- Taille -->
              <td class="px-6 py-4 hidden md:table-cell">
                <span
                  :class="[
                    'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold',
                    companySizeConfig[item.size].color
                  ]"
                >
                  {{ companySizeConfig[item.size].label }}
                </span>
              </td>

              <!-- Statut -->
              <td class="px-6 py-4 hidden sm:table-cell">
                <span
                  :class="[
                    'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold',
                    companyVerificationConfig[item.isVerified ? 'true' : 'false'].color
                  ]"
                >
                  {{ companyVerificationConfig[item.isVerified ? 'true' : 'false'].label }}
                </span>
              </td>

              <!-- Badge -->
              <td class="px-6 py-4 hidden lg:table-cell">
                <div class="flex items-center gap-1.5">
                  <font-awesome-icon
                    :icon="loyaltyTierConfig[tierOf(item)].icon"
                    :class="['text-sm', loyaltyTierConfig[tierOf(item)].iconColor]"
                  />
                  <span class="text-sm text-repae-gray-600 dark:text-repae-gray-300">
                    {{ loyaltyTierConfig[tierOf(item)].label }}
                  </span>
                </div>
              </td>

              <!-- Date -->
              <td class="px-6 py-4 hidden lg:table-cell">
                <span class="text-sm text-repae-gray-500 dark:text-repae-gray-400">
                  {{ formatDate(item.createdAt) }}
                </span>
              </td>

              <!-- Actions -->
              <td class="px-6 py-4 text-right">
                <div class="flex items-center justify-end gap-2">
                  <NuxtLink
                    :to="`/admin/entreprises/${item.id}`"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-repae-blue-600 dark:text-repae-blue-400 hover:bg-repae-blue-50 dark:hover:bg-repae-blue-500/10 transition-colors cursor-pointer"
                  >
                    <font-awesome-icon icon="fa-solid fa-eye" />
                    Voir
                  </NuxtLink>
                  <button
                    :disabled="verifying === item.id"
                    :class="[
                      'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer',
                      item.isVerified
                        ? 'text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-500/10'
                        : 'text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-500/10'
                    ]"
                    @click="handleVerify(item)"
                  >
                    <font-awesome-icon
                      :icon="verifying === item.id ? 'fa-solid fa-spinner' : (item.isVerified ? 'fa-solid fa-times-circle' : 'fa-solid fa-check-circle')"
                      :class="{ 'animate-spin': verifying === item.id }"
                    />
                    {{ item.isVerified ? 'Dévérifier' : 'Vérifier' }}
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <UiPagination v-model:page="page" :total-pages="totalPages" />
    </div>
  </div>
</template>
