<script setup lang="ts">
import type { CreateEducationPayload, EducationItem } from '@/composables/useIdentityApi'
import { formatMonthYear, isoToMonthInput, monthInputToIso } from '~/utils/profile'

const props = defineProps<{
  educations: EducationItem[]
  alumniId: string
}>()

const emit = defineEmits<{
  (e: 'saved'): void
}>()

const { createEducation, updateEducation, deleteEducation } = useIdentityApi()
const toast = useToast()

const showForm = ref(false)
const editingId = ref<string | null>(null)
const isSaving = ref(false)
const deletingId = ref<string | null>(null)

// Champs nommés comme `CreateEducationPayload` ; les dates sont au format `<input type="month">`.
// `degree` et `fieldOfStudy` sont édités séparément, comme en base.
const form = reactive({
  schoolName: '',
  degree: '',
  fieldOfStudy: '',
  schoolAddress: '',
  startMonth: '',
  endMonth: '',
  isOngoing: false,
  grade: '',
  description: '',
})

const resetForm = () => {
  form.schoolName = ''
  form.degree = ''
  form.fieldOfStudy = ''
  form.schoolAddress = ''
  form.startMonth = ''
  form.endMonth = ''
  form.isOngoing = false
  form.grade = ''
  form.description = ''
  editingId.value = null
  showForm.value = false
}

const openAdd = () => {
  resetForm()
  showForm.value = true
}

const openEdit = (education: EducationItem) => {
  form.schoolName = education.schoolName
  form.degree = education.degree
  form.fieldOfStudy = education.fieldOfStudy
  form.schoolAddress = education.schoolAddress || ''
  form.startMonth = isoToMonthInput(education.startDate)
  form.endMonth = isoToMonthInput(education.endDate)
  form.isOngoing = !education.endDate
  form.grade = education.grade || ''
  form.description = education.description || ''
  editingId.value = education.id
  showForm.value = true
}

const isFormValid = computed(() => {
  return form.schoolName.trim() && form.degree.trim() && form.startMonth
})

const handleSubmit = async () => {
  if (!isFormValid.value) return
  isSaving.value = true

  try {
    const payload: Omit<CreateEducationPayload, 'alumniId'> = {
      schoolName: form.schoolName.trim(),
      degree: form.degree.trim(),
      // `fieldOfStudy` est obligatoire côté backend : on retombe sur le diplôme s'il est laissé vide
      fieldOfStudy: form.fieldOfStudy.trim() || form.degree.trim(),
      schoolAddress: form.schoolAddress.trim() || undefined,
      startDate: monthInputToIso(form.startMonth) ?? '',
      endDate: form.isOngoing ? undefined : monthInputToIso(form.endMonth),
      grade: form.grade.trim() || undefined,
      description: form.description.trim() || undefined,
    }

    if (editingId.value) {
      // En modification, `null` est nécessaire pour effacer une date de fin existante
      // (« en cours » coché) : le backend ignore un champ absent.
      await updateEducation(editingId.value, { ...payload, endDate: payload.endDate ?? null })
      toast.success('Formation mise à jour')
    } else {
      await createEducation({ alumniId: props.alumniId, ...payload })
      toast.success('Formation ajoutée')
    }

    resetForm()
    emit('saved')
  } catch (e: any) {
    toast.error(e?.data?.message || 'Erreur lors de la sauvegarde')
  } finally {
    isSaving.value = false
  }
}

const handleDelete = async (id: string) => {
  if (!confirm('Supprimer cette formation ?')) return
  deletingId.value = id

  try {
    await deleteEducation(id)
    toast.success('Formation supprimée')
    emit('saved')
  } catch {
    toast.error('Erreur lors de la suppression')
  } finally {
    deletingId.value = null
  }
}
</script>

<template>
  <div class="space-y-4">
    <!-- Liste des formations existantes -->
    <div
      v-for="education in educations"
      :key="education.id"
      class="flex items-start gap-3 p-4 bg-gray-50 dark:bg-repae-gray-700/50 rounded-xl"
    >
      <div class="w-10 h-10 rounded-xl bg-repae-blue-100 dark:bg-repae-blue-500/20 flex items-center justify-center flex-shrink-0">
        <font-awesome-icon icon="fa-solid fa-graduation-cap" class="text-repae-blue-500" />
      </div>
      <div class="flex-1 min-w-0">
        <h4 class="font-semibold font-brand text-repae-gray-900 dark:text-white text-sm">
          {{ education.degree }}<template v-if="education.fieldOfStudy && education.fieldOfStudy !== education.degree"> · {{ education.fieldOfStudy }}</template>
        </h4>
        <p class="text-sm text-repae-gray-600 dark:text-repae-gray-400">
          {{ education.schoolName }}
        </p>
        <p class="text-xs text-repae-gray-500 dark:text-repae-gray-400 mt-1">
          {{ formatMonthYear(education.startDate) }} — {{ education.endDate ? formatMonthYear(education.endDate) : 'En cours' }}
        </p>
      </div>
      <div class="flex items-center gap-1 flex-shrink-0">
        <button
          class="p-2 text-repae-gray-400 hover:text-repae-blue-500 transition-colors cursor-pointer rounded-lg hover:bg-white dark:hover:bg-repae-gray-700"
          title="Modifier"
          @click="openEdit(education)"
        >
          <font-awesome-icon icon="fa-solid fa-pencil-alt" class="text-sm" />
        </button>
        <button
          class="p-2 text-repae-gray-400 hover:text-red-500 transition-colors cursor-pointer rounded-lg hover:bg-white dark:hover:bg-repae-gray-700"
          title="Supprimer"
          :disabled="deletingId === education.id"
          @click="handleDelete(education.id)"
        >
          <font-awesome-icon
            :icon="deletingId === education.id ? 'fa-solid fa-spinner' : 'fa-solid fa-trash'"
            :class="{ 'animate-spin': deletingId === education.id }"
            class="text-sm"
          />
        </button>
      </div>
    </div>

    <!-- Bouton Ajouter -->
    <button
      v-if="!showForm"
      class="w-full flex items-center justify-center gap-2 p-3 border-2 border-dashed border-gray-300 dark:border-repae-gray-600 rounded-xl text-repae-gray-500 dark:text-repae-gray-400 hover:border-repae-blue-400 hover:text-repae-blue-500 transition-colors cursor-pointer"
      @click="openAdd"
    >
      <font-awesome-icon icon="fa-solid fa-plus" />
      <span class="font-brand text-sm font-medium">Ajouter une formation</span>
    </button>

    <!-- Formulaire -->
    <Transition
      enter-active-class="transition-all duration-300"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="showForm"
        class="bg-gray-50 dark:bg-repae-gray-700/50 rounded-xl p-5 space-y-4 border border-gray-200 dark:border-repae-gray-600"
      >
        <h4 class="font-semibold font-brand text-repae-gray-900 dark:text-white text-sm">
          {{ editingId ? 'Modifier la formation' : 'Nouvelle formation' }}
        </h4>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <!-- Établissement -->
          <div class="sm:col-span-2">
            <label class="block text-sm font-medium text-repae-gray-700 dark:text-repae-gray-300 mb-1">
              Établissement *
            </label>
            <input
              v-model="form.schoolName"
              type="text"
              placeholder="Ex: ESATIC"
              class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-repae-gray-600 bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-repae-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <!-- Diplôme -->
          <div>
            <label class="block text-sm font-medium text-repae-gray-700 dark:text-repae-gray-300 mb-1">
              Diplôme *
            </label>
            <input
              v-model="form.degree"
              type="text"
              placeholder="Ex: Master"
              class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-repae-gray-600 bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-repae-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <!-- Domaine d'étude -->
          <div>
            <label class="block text-sm font-medium text-repae-gray-700 dark:text-repae-gray-300 mb-1">
              Domaine d'étude
            </label>
            <input
              v-model="form.fieldOfStudy"
              type="text"
              placeholder="Ex: Informatique"
              class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-repae-gray-600 bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-repae-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <!-- Lieu -->
          <div>
            <label class="block text-sm font-medium text-repae-gray-700 dark:text-repae-gray-300 mb-1">
              Lieu
            </label>
            <input
              v-model="form.schoolAddress"
              type="text"
              placeholder="Ex: Abidjan, Côte d'Ivoire"
              class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-repae-gray-600 bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-repae-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <!-- Mention -->
          <div>
            <label class="block text-sm font-medium text-repae-gray-700 dark:text-repae-gray-300 mb-1">
              Mention
            </label>
            <input
              v-model="form.grade"
              type="text"
              placeholder="Ex: Bien"
              class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-repae-gray-600 bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-repae-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <!-- Date début -->
          <div>
            <label class="block text-sm font-medium text-repae-gray-700 dark:text-repae-gray-300 mb-1">
              Date de début *
            </label>
            <input
              v-model="form.startMonth"
              type="month"
              class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-repae-gray-600 bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-repae-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <!-- Date fin -->
          <div>
            <label class="block text-sm font-medium text-repae-gray-700 dark:text-repae-gray-300 mb-1">
              Date de fin
            </label>
            <input
              v-model="form.endMonth"
              type="month"
              :disabled="form.isOngoing"
              :class="{ 'opacity-50': form.isOngoing }"
              class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-repae-gray-600 bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-repae-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <!-- En cours -->
          <div class="sm:col-span-2">
            <label class="flex items-center gap-2 cursor-pointer">
              <input
                v-model="form.isOngoing"
                type="checkbox"
                class="w-4 h-4 rounded border-gray-300 text-repae-blue-500 focus:ring-repae-blue-500"
              />
              <span class="text-sm text-repae-gray-700 dark:text-repae-gray-300">En cours</span>
            </label>
          </div>

          <!-- Description -->
          <div class="sm:col-span-2">
            <label class="block text-sm font-medium text-repae-gray-700 dark:text-repae-gray-300 mb-1">
              Description
            </label>
            <textarea
              v-model="form.description"
              rows="3"
              placeholder="Décrivez votre formation..."
              class="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-repae-gray-600 bg-white dark:bg-repae-gray-800 text-repae-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-repae-blue-500 focus:border-transparent outline-none resize-none"
            />
          </div>
        </div>

        <!-- Actions -->
        <div class="flex items-center justify-end gap-3 pt-2">
          <button
            class="px-4 py-2 text-sm font-medium text-repae-gray-600 dark:text-repae-gray-400 hover:text-repae-gray-800 dark:hover:text-repae-gray-200 transition-colors cursor-pointer"
            @click="resetForm"
          >
            Annuler
          </button>
          <button
            class="px-4 py-2 bg-repae-blue-500 hover:bg-repae-blue-600 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            :disabled="!isFormValid || isSaving"
            @click="handleSubmit"
          >
            <font-awesome-icon
              :icon="isSaving ? 'fa-solid fa-spinner' : 'fa-solid fa-check'"
              :class="{ 'animate-spin': isSaving }"
            />
            {{ editingId ? 'Mettre à jour' : 'Ajouter' }}
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>
