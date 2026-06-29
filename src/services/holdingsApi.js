import { holdingsApiResponse } from '../data/holdingsApiResponse'
import { mockApiResponse } from './mockApiClient'

export function getHoldings() {
  return mockApiResponse(holdingsApiResponse, 800)
}
