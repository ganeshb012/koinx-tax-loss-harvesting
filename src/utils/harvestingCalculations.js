import { formatInrCurrency } from './formatters'

const getNetGain = ({ losses, profits }) => profits - losses

export function calculateRealisedCapitalGain(capitalGains) {
  return getNetGain(capitalGains.stcg) + getNetGain(capitalGains.ltcg)
}

export function calculateCapitalGainSummary(capitalGains) {
  const stcgNetGains = getNetGain(capitalGains.stcg)
  const ltcgNetGains = getNetGain(capitalGains.ltcg)

  return {
    ltcg: {
      ...capitalGains.ltcg,
      netGains: ltcgNetGains,
    },
    realisedCapitalGain: stcgNetGains + ltcgNetGains,
    stcg: {
      ...capitalGains.stcg,
      netGains: stcgNetGains,
    },
  }
}

function applyHoldingGain(termTotals, gain) {
  if (gain > 0) {
    return {
      ...termTotals,
      profits: termTotals.profits + gain,
    }
  }

  if (gain < 0) {
    return {
      ...termTotals,
      losses: termTotals.losses + Math.abs(gain),
    }
  }

  return termTotals
}

export function calculateHarvestedCapitalGains(capitalGains, selectedHoldings) {
  return selectedHoldings.reduce(
    (totals, holding) => ({
      ltcg: applyHoldingGain(totals.ltcg, holding.ltcg.gain),
      stcg: applyHoldingGain(totals.stcg, holding.stcg.gain),
    }),
    {
      ltcg: { ...capitalGains.ltcg },
      stcg: { ...capitalGains.stcg },
    },
  )
}

export function getSelectedHoldings(holdings, selectedHoldingIds) {
  return holdings.filter((holding) => selectedHoldingIds.includes(holding.coin))
}

export function getSavingsMessage(preHarvesting, afterHarvesting) {
  const preRealisedGain = calculateRealisedCapitalGain(preHarvesting)
  const afterRealisedGain = calculateRealisedCapitalGain(afterHarvesting)
  const savings = preRealisedGain - afterRealisedGain

  if (savings <= 0) {
    return null
  }

  return `You're going to save ${formatInrCurrency(savings)}`
}
