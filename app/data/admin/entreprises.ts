// Données mock de l'administration des entreprises partenaires — aucun backend à ce jour.
// Forme : `PartnerCompany` (app/types/company.ts) ; pagination `{ data, total, page, limit }`
// comme les contrôleurs de identity-service.

import type { Paginated } from '~/composables/useIdentityApi'
import type { CompanySector, CompanySize, PartnerCompany } from '~/types/company'
import { companySectorConfig } from '~/utils/company-labels'

export const partnerCompaniesMock: PartnerCompany[] = []

export const findPartnerCompanyById = (id: string): PartnerCompany | undefined => {
  return partnerCompaniesMock.find(c => c.id === id)
}

export const getPartnerCompaniesPaginated = (params: {
  search?: string
  isVerified?: boolean
  size?: CompanySize
  sector?: CompanySector
  page: number
  limit: number
}): Paginated<PartnerCompany> => {
  let filtered = [...partnerCompaniesMock]

  if (params.search) {
    const q = params.search.toLowerCase()
    filtered = filtered.filter(c =>
      c.name.toLowerCase().includes(q)
      || (c.contactEmail ?? '').toLowerCase().includes(q)
      || companySectorConfig[c.sector].label.toLowerCase().includes(q),
    )
  }
  if (params.isVerified != null) {
    filtered = filtered.filter(c => c.isVerified === params.isVerified)
  }
  if (params.size) {
    filtered = filtered.filter(c => c.size === params.size)
  }
  if (params.sector) {
    filtered = filtered.filter(c => c.sector === params.sector)
  }

  const total = filtered.length
  const start = (params.page - 1) * params.limit
  const data = filtered.slice(start, start + params.limit)

  return { data, total, page: params.page, limit: params.limit }
}
