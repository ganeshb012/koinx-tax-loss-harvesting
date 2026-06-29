import { useEffect, useState } from 'react'
import { getCapitalGains, getHoldings } from '../services'

const initialState = {
  capitalGains: null,
  error: null,
  holdings: [],
  isLoading: true,
}

export function useTaxHarvestingData() {
  const [state, setState] = useState(initialState)

  useEffect(() => {
    let isMounted = true

    async function loadPortfolioData() {
      try {
        const [holdingsResponse, capitalGainsResponse] = await Promise.all([
          getHoldings(),
          getCapitalGains(),
        ])

        if (!isMounted) {
          return
        }

        setState({
          capitalGains: capitalGainsResponse,
          error: null,
          holdings: holdingsResponse,
          isLoading: false,
        })
      } catch (error) {
        if (!isMounted) {
          return
        }

        setState({
          capitalGains: null,
          error,
          holdings: [],
          isLoading: false,
        })
      }
    }

    loadPortfolioData()

    return () => {
      isMounted = false
    }
  }, [])

  return state
}
