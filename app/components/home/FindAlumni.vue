<script setup>
import World from '@svg-maps/world'

const {
  alumniData,
  loading: loadingMap,
  isIndicative,
  mainCountry,
  totalAlumni,
  loadMapData,
} = useAlumniMap()

onMounted(() => {
  loadMapData()
})

// World map data
const map = World

// Hovered country state
const hovered = ref(null)

// Selected country state
const selectedCountry = ref(null)

// Click origin for animation
const clickOrigin = ref({ x: 0, y: 0 })
const cardWrapperRef = ref(null)
const mapContainerRef = ref(null)

// Mouse position for tooltip
const mousePosition = ref({ x: 0, y: 0 })

// Handle mouse move on map
const handleMouseMove = (event) => {
  const container = event.currentTarget
  const rect = container.getBoundingClientRect()
  mousePosition.value = {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  }
}

// Countries with alumni (colored)
const countriesWithAlumni = computed(() => Object.keys(alumniData.value))

// Default color for non-highlighted countries
const defaultColor = '#e5e7eb'

// Main country color (gold/orange)
const mainCountryColor = '#f59e0b'

// Selected color (green)
const selectedColor = '#22c55e'

// Get min/max alumni count for scaling (excluding main country)
const alumniCountsWithoutMain = computed(() => {
  return Object.entries(alumniData.value)
    .filter(([id]) => id !== mainCountry)
    .map(([, c]) => c.alumniCount)
})

const maxAlumniCount = computed(() => {
  return Math.max(...alumniCountsWithoutMain.value)
})

const minAlumniCount = computed(() => {
  return Math.min(...alumniCountsWithoutMain.value)
})

// Get color based on alumni count (blue scale)
const getAlumniColor = (count) => {
  // Normalize between min and max for better color distribution
  const range = maxAlumniCount.value - minAlumniCount.value
  const ratio = range > 0 ? (count - minAlumniCount.value) / range : 0.5

  // Scale from very light blue to dark blue
  // Light: hsl(210, 100%, 85%) -> Dark: hsl(220, 80%, 35%)
  const hue = 210 + (ratio * 10) // 210 to 220
  const saturation = 100 - (ratio * 20) // 100% to 80%
  const lightness = 85 - (ratio * 50) // 85% to 35%
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`
}

// Get color for a country
const getColor = (id) => {
  const isHovered = hovered.value?.id === id
  const isSelected = selectedCountry.value?.id === id
  const hasAlumni = countriesWithAlumni.value.includes(id)
  const isMainCountry = id === mainCountry

  if (hasAlumni) {
    const countryData = alumniData.value[id]

    // Selected country
    if (isSelected) {
      return isHovered ? adjustBrightness(selectedColor, -15) : selectedColor
    }

    // Main country (Côte d'Ivoire) - special gold color
    if (isMainCountry) {
      return isHovered ? adjustBrightness(mainCountryColor, -15) : mainCountryColor
    }

    // Other countries - color based on alumni count
    const baseColor = getAlumniColor(countryData.alumniCount)
    if (isHovered) {
      // Darken on hover
      return adjustBrightness(baseColor, -15)
    }
    return baseColor
  }

  if (isHovered) {
    return '#bdbdbd'
  }

  return defaultColor
}

// Adjust brightness for hover effect (supports hex and hsl)
const adjustBrightness = (color, percent) => {
  // Handle HSL colors
  if (color.startsWith('hsl')) {
    const match = color.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/)
    if (match) {
      const h = parseInt(match[1])
      const s = parseInt(match[2])
      const l = Math.max(0, Math.min(100, parseInt(match[3]) + percent))
      return `hsl(${h}, ${s}%, ${l}%)`
    }
    return color
  }

  // Handle hex colors
  const num = parseInt(color.replace('#', ''), 16)
  const amt = Math.round(2.55 * percent)
  const R = (num >> 16) + amt
  const G = ((num >> 8) & 0x00ff) + amt
  const B = (num & 0x0000ff) + amt
  return `#${(
    0x1000000 +
    (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
    (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
    (B < 255 ? (B < 1 ? 0 : B) : 255)
  ).toString(16).slice(1)}`
}

// Get alumni data for a country
const getAlumniForCountry = (countryId) => {
  return alumniData.value[countryId]
}

// Handle country click
const handleCountryClick = (location, event) => {
  const alumni = getAlumniForCountry(location.id)
  if (alumni) {
    // Calculate click position relative to card wrapper
    if (cardWrapperRef.value && mapContainerRef.value) {
      const cardRect = cardWrapperRef.value.getBoundingClientRect()
      const clickX = event.clientX - cardRect.left
      const clickY = event.clientY - cardRect.top
      clickOrigin.value = { x: clickX, y: clickY }

      // Set CSS custom properties for animation
      cardWrapperRef.value.style.setProperty('--origin-x', `${clickX}px`)
      cardWrapperRef.value.style.setProperty('--origin-y', `${clickY}px`)
    }
    selectedCountry.value = alumni
  }
}

// Handle tooltip click
const handleTooltipClick = () => {
  if (hovered.value) {
    const alumni = getAlumniForCountry(hovered.value.id)
    if (alumni) {
      selectedCountry.value = alumni
    }
  }
}

// Close country card
const closeCountryCard = () => {
  selectedCountry.value = null
}

// Handle country selection from list (bottom buttons)
const selectCountryFromList = (data) => {
  // Set default animation origin (center-left for list clicks)
  if (cardWrapperRef.value) {
    cardWrapperRef.value.style.setProperty('--origin-x', '-100px')
    cardWrapperRef.value.style.setProperty('--origin-y', '200px')
  }
  selectedCountry.value = data
}

</script>

<template>
  <section class="py-8 sm:py-12 lg:py-16 bg-white dark:bg-repae-gray-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- En-tête responsive -->
      <div class="text-center mb-8 sm:mb-10 lg:mb-12">
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-repae-blue-500 dark:text-white font-brand mb-3 sm:mb-4">
          Retrouver Nos Alumni
        </h2>
        <p class="text-base sm:text-lg text-repae-gray-600 dark:text-repae-gray-300 font-brand max-w-2xl mx-auto">
          Connectez-vous avec nos membres à travers le monde
        </p>
      </div>

      <!-- Légende -->
      <div class="flex flex-wrap justify-center gap-4 lg:gap-6 mb-6">
        <div class="flex items-center gap-2">
          <span class="w-4 h-4 rounded-full bg-amber-500"></span>
          <span class="text-sm text-repae-gray-600 dark:text-repae-gray-400">Siège (Côte d'Ivoire)</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="flex items-center gap-0.5">
            <span class="w-3 h-3 rounded-full" style="background: hsl(210, 100%, 85%)"></span>
            <span class="w-3 h-3 rounded-full" style="background: hsl(215, 90%, 60%)"></span>
            <span class="w-3 h-3 rounded-full" style="background: hsl(220, 80%, 35%)"></span>
          </div>
          <span class="text-sm text-repae-gray-600 dark:text-repae-gray-400">Moins → Plus d'alumni</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="w-4 h-4 rounded-full bg-green-500"></span>
          <span class="text-sm text-repae-gray-600 dark:text-repae-gray-400">Sélectionné</span>
        </div>
        <div class="flex items-center gap-2">
          <font-awesome-icon icon="fa-solid fa-users" class="text-repae-blue-500" />
          <span class="text-sm text-repae-gray-600 dark:text-repae-gray-400">
            <template v-if="loadingMap">Chargement...</template>
            <template v-else>{{ totalAlumni }}+ alumni dans {{ countriesWithAlumni.length }} pays</template>
          </span>
        </div>
      </div>

      <!-- Données de repli : jamais présentées comme réelles -->
      <div v-if="!loadingMap && isIndicative" class="flex justify-center mb-6">
        <span
          class="inline-flex items-center gap-2 rounded-lg border border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-900/20 px-3 py-1.5 text-xs sm:text-sm font-semibold font-brand text-amber-700 dark:text-amber-400"
          role="note"
        >
          <font-awesome-icon icon="fa-solid fa-circle-info" />
          Données indicatives : la répartition réelle est visible une fois connecté à l'Espace IT.
        </span>
      </div>

      <!-- Map and Card Container -->
      <div class="relative flex flex-col lg:flex-row gap-6 lg:gap-0">
        <!-- Map Container -->
        <div ref="mapContainerRef" class="relative flex-1 bg-linear-to-br from-gray-50 to-gray-100 dark:from-repae-gray-700 dark:to-repae-gray-900 rounded-3xl p-4 lg:p-8 border border-gray-200/50 dark:border-repae-gray-600/50 shadow-xl lg:-mr-20 z-10">
          <!-- Instruction (top) -->
          <p class="text-center text-sm text-repae-gray-500 dark:text-repae-gray-400 mb-2">
            <font-awesome-icon icon="fa-solid fa-hand-point-down" class="mr-1" />
            Cliquez sur un pays coloré pour voir les alumni
          </p>
          <div class="flex justify-center mb-4">
            <span class="text-xs text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 rounded-lg py-1.5 px-3 inline-flex items-center gap-1.5">
              <font-awesome-icon icon="fa-solid fa-circle-info" class="text-[10px]" />
              Carte en cours d'enrichissement — données complètes bientôt disponibles
            </span>
          </div>

          <!-- Map -->
          <div class="map-container relative" @mousemove="handleMouseMove">
            <!-- Loading overlay -->
            <div
              v-if="loadingMap"
              class="absolute inset-0 flex items-center justify-center z-30 bg-white/50 dark:bg-repae-gray-900/50 rounded-xl"
            >
              <div class="flex items-center gap-2 text-repae-blue-500 font-brand text-sm">
                <font-awesome-icon icon="fa-solid fa-spinner" class="animate-spin" />
                Chargement des données alumni...
              </div>
            </div>

            <svg
              :viewBox="map.viewBox"
              class="world-map w-full h-auto"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                v-for="location in map.locations"
                :key="location.id"
                :d="location.path"
                :fill="getColor(location.id)"
                stroke="#fff"
                stroke-width="0.5"
                class="map-path"
                :class="{ 'cursor-pointer': countriesWithAlumni.includes(location.id) }"
                @mouseenter="hovered = location"
                @mouseleave="hovered = null"
                @click="handleCountryClick(location, $event)"
              />
            </svg>

            <!-- Tooltip -->
            <Transition name="fade">
              <div
                v-if="hovered"
                class="tooltip"
                :class="{ 'tooltip-clickable': getAlumniForCountry(hovered.id) }"
                :style="{
                  left: mousePosition.x + 15 + 'px',
                  top: mousePosition.y - 10 + 'px'
                }"
                @click.stop="handleTooltipClick"
              >
                <template v-if="getAlumniForCountry(hovered.id)">
                  <span class="tooltip-country-name">{{ getAlumniForCountry(hovered.id).country }}</span>
                  <span class="tooltip-alumni-count">{{ getAlumniForCountry(hovered.id).alumniCount }} alumni</span>
                  <span class="tooltip-hint">Cliquer pour voir</span>
                </template>
                <template v-else>
                  {{ hovered.name }}
                </template>
              </div>
            </Transition>
          </div>

          <!-- Instruction -->
          <p class="text-center text-sm text-repae-gray-500 dark:text-repae-gray-400 mt-4">
            <font-awesome-icon icon="fa-solid fa-hand-pointer" class="mr-1" />
            Cliquez sur un pays coloré pour voir les alumni
          </p>
        </div>

        <!-- Card Container (Formulaire ou Notebook) -->
        <div ref="cardWrapperRef" class="card-wrapper lg:w-[380px] lg:flex-shrink-0 z-20 lg:mt-12 relative" style="perspective: 1200px;">
          <Transition
            enter-active-class="card-zoom-enter"
            leave-active-class="card-zoom-leave"
          >
            <!-- Appel à l'adhésion -->
            <div v-if="!selectedCountry" key="cta" class="bg-slate-700 dark:bg-slate-800 p-6 sm:p-8 rounded-xl shadow-xl relative mt-16 lg:mt-0">
              <!-- Logo responsive -->
              <div class="flex items-center justify-center mb-4 absolute -top-12 sm:-top-16 left-1/2 transform -translate-x-1/2">
                <img class="w-24 h-24 sm:w-32 sm:h-32 rounded-full shadow-lg" src="/image/logos_REAPE/DECLINAISON/logo_BBL.png" alt="Logo REPAE">
              </div>

              <div class="text-center mt-8 sm:mt-12 py-6">
                <h3 class="text-lg sm:text-xl font-bold text-white font-brand mb-3">
                  Rejoignez le réseau REPAE
                </h3>
                <p class="text-xs sm:text-sm text-gray-300 font-brand mb-6">
                  Connectez-vous à notre réseau professionnel d'excellence et accédez à l'annuaire, aux offres d'emploi et au forum des alumni ESATIC.
                </p>

                <NuxtLink
                  to="/association/adhesion"
                  class="inline-flex items-center justify-center gap-2 w-full bg-repae-blue-500 hover:bg-repae-blue-600 text-white font-brand font-bold py-2.5 sm:py-3 rounded-lg transition-all transform hover:scale-105 shadow-lg text-sm sm:text-base cursor-pointer"
                >
                  <font-awesome-icon icon="fa-solid fa-user-plus" class="mr-1" />
                  Devenir membre
                  <font-awesome-icon icon="fa-solid fa-arrow-right" />
                </NuxtLink>
              </div>
            </div>

            <!-- Card du pays sélectionné - Style Notebook -->
            <div v-else :key="'country-' + selectedCountry.id" class="notebook-card-wrapper">
              <div class="notebook-card">
                <!-- Avatars alumni -->
                <div class="notebook-card-image">
                  <div class="w-full h-full grid grid-cols-2 gap-1 p-1">
                    <template v-for="(member, idx) in selectedCountry.alumni.slice(0, 4)" :key="member.id">
                      <img
                        v-if="member.photoUrl"
                        :src="member.photoUrl"
                        :alt="`${member.firstName} ${member.lastName}`"
                        class="w-full h-full object-cover rounded"
                      >
                      <div
                        v-else
                        class="w-full h-full rounded flex items-center justify-center text-white font-brand font-bold text-lg"
                        :class="['bg-repae-blue-500', 'bg-repae-blue-600', 'bg-repae-blue-700', 'bg-repae-blue-800'][idx]"
                      >
                        {{ member.firstName[0] }}{{ member.lastName[0] }}
                      </div>
                    </template>
                    <!-- Remplir les cases vides si moins de 4 alumni -->
                    <div
                      v-for="n in Math.max(0, 4 - selectedCountry.alumni.length)"
                      :key="'empty-' + n"
                      class="w-full h-full rounded bg-gray-200 dark:bg-repae-gray-600"
                    />
                  </div>
                  <!-- Bouton fermer -->
                  <button
                    @click="closeCountryCard"
                    class="absolute top-2 right-2 w-7 h-7 bg-white/80 dark:bg-repae-gray-800/80 rounded-full flex items-center justify-center text-repae-gray-600 dark:text-repae-gray-300 hover:bg-white dark:hover:bg-repae-gray-700 transition-colors cursor-pointer z-10"
                  >
                    <font-awesome-icon icon="fa-solid fa-times" class="text-sm" />
                  </button>
                </div>

                <!-- Contenu -->
                <div class="notebook-card-content">
                  <!-- Titre du pays -->
                  <h3 class="notebook-card-title">
                    {{ selectedCountry.country }}
                  </h3>
                  <p v-if="selectedCountry.mainCity" class="notebook-card-location">
                    <font-awesome-icon icon="fa-solid fa-map-marker-alt" class="text-repae-blue-500" />
                    {{ selectedCountry.mainCity }}
                  </p>

                  <!-- Stats -->
                  <div class="notebook-card-stats">
                    <font-awesome-icon icon="fa-solid fa-users" class="text-repae-blue-500" />
                    <span class="notebook-card-stats-value">{{ selectedCountry.alumniCount }}</span>
                    <span class="notebook-card-stats-label">Alumni actifs</span>
                  </div>

                  <!-- Top compétences -->
                  <template v-if="selectedCountry.topSkills?.length">
                    <p class="notebook-card-section-title">
                      <font-awesome-icon icon="fa-solid fa-code" class="text-repae-blue-500" />
                      Top Compétences
                    </p>
                    <div class="notebook-card-tags">
                      <span
                        v-for="skill in selectedCountry.topSkills"
                        :key="skill"
                        class="notebook-card-tag"
                      >
                        {{ skill }}
                      </span>
                    </div>
                  </template>

                  <!-- Départements ESATIC -->
                  <template v-if="selectedCountry.departments?.length">
                    <p class="notebook-card-section-title">
                      <font-awesome-icon icon="fa-solid fa-graduation-cap" class="text-repae-blue-500" />
                      Départements ESATIC
                    </p>
                    <div class="notebook-card-tags">
                      <span
                        v-for="dept in selectedCountry.departments"
                        :key="dept"
                        class="notebook-card-tag notebook-card-tag--blue"
                      >
                        {{ dept }}
                      </span>
                    </div>
                  </template>

                  <!-- Bouton voir les alumni -->
                  <NuxtLink :to="`/espace-it/annuaire`" class="notebook-card-cta">
                    <font-awesome-icon icon="fa-solid fa-search" />
                    Voir les alumni
                    <font-awesome-icon icon="fa-solid fa-arrow-right" />
                  </NuxtLink>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Liste des pays avec alumni - Style Post-it -->
      <div v-if="!loadingMap && Object.keys(alumniData).length > 0" class="mt-12">
        <div class="countries-scroll-container flex flex-nowrap gap-3 overflow-x-auto pb-4 px-2">
          <button
            v-for="(data, countryId) in alumniData"
            :key="countryId"
            class="country-name-card"
            :class="{
              'country-name-card--active': selectedCountry?.id === countryId,
              'country-name-card--main': countryId === mainCountry
            }"
            @click="selectCountryFromList(data)"
          >
            <font-awesome-icon v-if="countryId === mainCountry" icon="fa-solid fa-star" class="text-xs mr-1" />
            {{ data.country }}
            <span class="country-name-card-count">{{ data.alumniCount }}</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Map Container */
.map-container {
  position: relative;
  width: 100%;
}

.world-map {
  width: 100%;
  height: auto;
}

/* Map Path Styles */
.map-path {
  transition: fill 0.2s ease, opacity 0.2s ease;
}

.map-path:hover {
  opacity: 0.85;
}

/* Tooltip */
.tooltip {
  position: absolute;
  background: rgba(0, 0, 0, 0.85);
  color: #fff;
  padding: 8px 14px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  pointer-events: none;
  z-index: 50;
  white-space: nowrap;
  transform: translateY(-50%);
}

.tooltip-clickable {
  pointer-events: auto;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 16px;
  transition: all 0.2s ease;
}

.tooltip-clickable:hover {
  background: rgba(20, 136, 187, 0.95);
  transform: translateY(-50%) scale(1.05);
}

.tooltip-country-name {
  font-weight: 600;
  font-size: 14px;
}

.tooltip-alumni-count {
  font-size: 12px;
  color: #93c5fd;
}

.tooltip-hint {
  font-size: 11px;
  opacity: 0.7;
  font-weight: 400;
}

/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Notebook Card Styles */
.notebook-card-wrapper {
  filter: drop-shadow(0 0 8px rgba(0, 0, 0, 0.25));
}

.notebook-card {
  background-color: white;
  border-radius: 0.25rem;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding-left: 30px;
  background:
    repeating-linear-gradient(#0000 0 calc(1.2rem - 1px), #66afe1 0 1.2rem) right bottom / 100% 100%,
    linear-gradient(#1488bb 0 0) 30px 0 / 2px 100% #fff;
  background-repeat: no-repeat;
  line-height: 1.2rem;
  -webkit-mask: radial-gradient(circle 0.8rem at 2px 50%, #0000 98%, #000) 0 0 / 100% 2.4rem;
  mask: radial-gradient(circle 0.8rem at 2px 50%, #0000 98%, #000) 0 0 / 100% 2.4rem;
}

:root.dark .notebook-card {
  background:
    repeating-linear-gradient(#0000 0 calc(1.2rem - 1px), #374151 0 1.2rem) right bottom / 100% 100%,
    linear-gradient(#1488bb 0 0) 30px 0 / 2px 100% #1f2937;
  background-repeat: no-repeat;
}

.notebook-card-image {
  height: calc(10 * 1.2rem);
  padding: 1.2rem 1.2rem 0;
  position: relative;
}

.notebook-card-image::before,
.notebook-card-image::after {
  content: "";
  position: absolute;
  width: 20px;
  left: 60%;
  top: 0;
  height: 45px;
  background: rgba(230, 230, 230, 0.72);
  transform: rotate(45deg);
  z-index: 5;
}

.notebook-card-image::after {
  transform: rotate(-45deg);
  top: auto;
  bottom: -22px;
  left: 40%;
}

:root.dark .notebook-card-image::before,
:root.dark .notebook-card-image::after {
  background: rgba(55, 65, 81, 0.72);
}

.notebook-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 0.25rem;
}

.notebook-card-content {
  padding: 1.2rem;
}

.notebook-card-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: #111827;
  margin: 1.2rem 0;
  line-height: 1.2rem;
  font-family: 'Montserrat', sans-serif;
}

:root.dark .notebook-card-title {
  color: #f9fafb;
}

.notebook-card-location {
  font-size: 0.875rem;
  color: #6b7280;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 1.2rem 0;
  line-height: 1.2rem;
}

:root.dark .notebook-card-location {
  color: #9ca3af;
}

.notebook-card-stats {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 1.2rem 0;
  padding: 0.6rem;
  background: #eff6ff;
  border-radius: 0.5rem;
  line-height: 1.2rem;
}

:root.dark .notebook-card-stats {
  background: rgba(20, 136, 187, 0.15);
}

.notebook-card-stats-value {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1488bb;
}

:root.dark .notebook-card-stats-value {
  color: #5cb8d6;
}

.notebook-card-stats-label {
  font-size: 0.75rem;
  color: #6b7280;
}

:root.dark .notebook-card-stats-label {
  color: #9ca3af;
}

.notebook-card-section-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 1.2rem 0 0.6rem;
  line-height: 1.2rem;
}

:root.dark .notebook-card-section-title {
  color: #d1d5db;
}

.notebook-card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0 0 1.2rem;
  line-height: 1.2rem;
}

.notebook-card-tag {
  padding: 0.2rem 0.6rem;
  background: #f3f4f6;
  color: #374151;
  border-radius: 9999px;
  font-size: 0.7rem;
  font-weight: 500;
}

:root.dark .notebook-card-tag {
  background: #374151;
  color: #e5e7eb;
}

.notebook-card-tag--blue {
  background: #dbeafe;
  color: #1e40af;
}

:root.dark .notebook-card-tag--blue {
  background: rgba(59, 130, 246, 0.2);
  color: #93c5fd;
}

.notebook-card-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.6rem 1rem;
  margin: 1.2rem 0;
  background: #fffef0;
  color: #1488bb;
  font-weight: 600;
  font-family: 'Caveat', 'Comic Sans MS', cursive;
  font-size: 1.1rem;
  text-decoration: none;
  border: none;
  cursor: pointer;
  position: relative;
  box-shadow:
    2px 2px 0 rgba(0, 0, 0, 0.1),
    inset 0 0 20px rgba(255, 251, 235, 0.5);
  transition: all 0.2s ease;
  transform: rotate(-1deg);
  line-height: 1.2rem;
}

.notebook-card-cta::before {
  content: '';
  position: absolute;
  top: -4px;
  left: 50%;
  transform: translateX(-50%);
  width: 60%;
  height: 10px;
  background: linear-gradient(
    to bottom,
    rgba(20, 136, 187, 0.6) 0%,
    rgba(20, 136, 187, 0.4) 100%
  );
  border-radius: 2px;
}

.notebook-card-cta:hover {
  transform: rotate(0deg) translateY(-3px);
  box-shadow:
    4px 4px 0 rgba(0, 0, 0, 0.15),
    inset 0 0 20px rgba(255, 251, 235, 0.5);
}

:root.dark .notebook-card-cta {
  background: #fefce8;
  color: #1488bb;
}

/* Countries Scroll Container */
.countries-scroll-container {
  scrollbar-width: thin;
  scrollbar-color: #1488bb transparent;
}

.countries-scroll-container::-webkit-scrollbar {
  height: 6px;
}

.countries-scroll-container::-webkit-scrollbar-track {
  background: transparent;
}

.countries-scroll-container::-webkit-scrollbar-thumb {
  background: #1488bb;
  border-radius: 3px;
}

.countries-scroll-container::-webkit-scrollbar-thumb:hover {
  background: #117a9e;
}

:root.dark .countries-scroll-container {
  scrollbar-color: #5cb8d6 transparent;
}

:root.dark .countries-scroll-container::-webkit-scrollbar-thumb {
  background: #5cb8d6;
}

:root.dark .countries-scroll-container::-webkit-scrollbar-thumb:hover {
  background: #7dc8e0;
}

/* Country Name Cards - Post-it Style */
.country-name-card {
  flex-shrink: 0;
  padding: 0.5rem 1rem;
  background: #fffef0;
  color: #374151;
  font-size: 0.875rem;
  font-weight: 500;
  border: none;
  cursor: pointer;
  position: relative;
  box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;
  transform: rotate(var(--rotation, 0deg));
}

.country-name-card:nth-child(odd) {
  --rotation: -1deg;
}

.country-name-card:nth-child(even) {
  --rotation: 1deg;
}

.country-name-card:nth-child(3n) {
  --rotation: -0.5deg;
}

.country-name-card::before {
  content: '';
  position: absolute;
  top: -3px;
  left: 50%;
  transform: translateX(-50%);
  width: 40%;
  height: 8px;
  background: rgba(156, 163, 175, 0.5);
  border-radius: 1px;
}

.country-name-card:hover {
  transform: rotate(0deg) translateY(-3px);
  box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.12);
  background: #fefce8;
}

.country-name-card--active {
  background: #dbeafe;
  color: #1e40af;
  font-weight: 600;
}

.country-name-card--active::before {
  background: rgba(59, 130, 246, 0.6);
}

.country-name-card--main {
  background: #fef3c7;
  color: #92400e;
}

.country-name-card--main::before {
  background: rgba(245, 158, 11, 0.6);
}

.country-name-card--main.country-name-card--active {
  background: #fde68a;
}

:root.dark .country-name-card {
  background: #374151;
  color: #e5e7eb;
}

:root.dark .country-name-card:hover {
  background: #4b5563;
}

:root.dark .country-name-card--active {
  background: #1e40af;
  color: #fff;
}

:root.dark .country-name-card--main {
  background: #78350f;
  color: #fef3c7;
}

:root.dark .country-name-card--main.country-name-card--active {
  background: #b45309;
}

.country-name-card-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.5rem;
  height: 1.25rem;
  padding: 0 0.375rem;
  margin-left: 0.5rem;
  font-size: 0.7rem;
  font-weight: 700;
  background: rgba(20, 136, 187, 0.2);
  color: #1488bb;
  border-radius: 9999px;
}

:root.dark .country-name-card-count {
  background: rgba(20, 136, 187, 0.3);
  color: #5cb8d6;
}

.country-name-card--main .country-name-card-count {
  background: rgba(146, 64, 14, 0.2);
  color: #92400e;
}

:root.dark .country-name-card--main .country-name-card-count {
  background: rgba(254, 243, 199, 0.2);
  color: #fef3c7;
}

.country-name-card--active .country-name-card-count {
  background: rgba(255, 255, 255, 0.3);
  color: inherit;
}

/* Card transition - zoom from click origin */
@keyframes zoomFromOrigin {
  0% {
    transform: translate(var(--origin-x, -200px), var(--origin-y, 100px)) scale(0.1);
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    transform: translate(0, 0) scale(1);
    opacity: 1;
  }
}

@keyframes zoomToOrigin {
  0% {
    transform: translate(0, 0) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(var(--origin-x, -200px), var(--origin-y, 100px)) scale(0.1);
    opacity: 0;
  }
}

.card-zoom-enter {
  animation: zoomFromOrigin 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  position: relative;
  z-index: 10;
}

.card-zoom-leave {
  animation: zoomToOrigin 0.4s cubic-bezier(0.55, 0, 1, 0.45) forwards;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1;
}
</style>
