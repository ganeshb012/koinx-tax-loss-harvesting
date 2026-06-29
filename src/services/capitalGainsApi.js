import { capitalGainsApiResponse } from '../data/capitalGainsApiResponse'
import { mockApiResponse } from './mockApiClient'

export function getCapitalGains() {
  return mockApiResponse(capitalGainsApiResponse, 650)
}
