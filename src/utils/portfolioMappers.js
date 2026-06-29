import { formatCryptoAmount, formatCurrency } from './formatters'
import { calculateCapitalGainSummary } from './harvestingCalculations'

function mapCapitalGainTerm(termSummary) {
  return {
    losses: formatCurrency(termSummary.losses),
    netGains: formatCurrency(termSummary.netGains),
    profits: formatCurrency(termSummary.profits),
  }
}

function mapCapitalGainsCard(apiCapitalGains) {
  const summary = calculateCapitalGainSummary(apiCapitalGains)

  return {
    longTerm: mapCapitalGainTerm(summary.ltcg),
    shortTerm: mapCapitalGainTerm(summary.stcg),
    totalRealisedGain: formatCurrency(summary.realisedCapitalGain),
  }
}

export function mapCapitalGainsForCards({
  afterHarvesting,
  preHarvesting,
  savings,
}) {
  return {
    afterHarvesting: {
      ...mapCapitalGainsCard(afterHarvesting),
      savings,
    },
    preHarvesting: mapCapitalGainsCard(preHarvesting),
  }
}

export function mapHoldingsForTable(apiHoldings, selectedHoldingIds) {
  return apiHoldings.map((holding) => ({
    amountToSell: selectedHoldingIds.includes(holding.coin)
      ? formatCryptoAmount(holding.totalHoldings, holding.coin)
      : '0',
    avgBuyPrice: formatCurrency(holding.averageBuyPrice),
    currentPrice: formatCurrency(holding.currentPrice),
    holdings: formatCryptoAmount(holding.totalHoldings, holding.coin),
    id: holding.coin,
    logo: holding.logo,
    longTerm: {
      amount: formatCryptoAmount(holding.ltcg.balance, holding.coin),
      gain: formatCurrency(holding.ltcg.gain),
    },
    name: holding.coinName,
    shortTerm: {
      amount: formatCryptoAmount(holding.stcg.balance, holding.coin),
      gain: formatCurrency(holding.stcg.gain),
    },
    symbol: holding.coin,
  }))
}
