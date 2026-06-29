import { useCallback, useMemo, useState } from 'react'
import CapitalGainsCard from './components/CapitalGainsCard'
import Header from './components/Header'
import HoldingsTable from './components/HoldingsTable'
import { useTaxHarvestingData } from './hooks/useTaxHarvestingData'
import {
  calculateHarvestedCapitalGains,
  getSavingsMessage,
  getSelectedHoldings,
} from './utils/harvestingCalculations'
import {
  mapCapitalGainsForCards,
  mapHoldingsForTable,
} from './utils/portfolioMappers'

function App() {
  const { capitalGains, error, holdings, isLoading } = useTaxHarvestingData()
  const [selectedHoldingIds, setSelectedHoldingIds] = useState([])

  const selectedHoldings = useMemo(
    () => getSelectedHoldings(holdings, selectedHoldingIds),
    [holdings, selectedHoldingIds],
  )

  const afterHarvestingCapitalGains = useMemo(() => {
    if (!capitalGains) {
      return null
    }

    return calculateHarvestedCapitalGains(capitalGains, selectedHoldings)
  }, [capitalGains, selectedHoldings])

  const capitalGainsCards = useMemo(() => {
    if (!capitalGains || !afterHarvestingCapitalGains) {
      return null
    }

    return mapCapitalGainsForCards({
      afterHarvesting: afterHarvestingCapitalGains,
      preHarvesting: capitalGains,
      savings: getSavingsMessage(capitalGains, afterHarvestingCapitalGains),
    })
  }, [afterHarvestingCapitalGains, capitalGains])

  const tableHoldings = useMemo(
    () => mapHoldingsForTable(holdings, selectedHoldingIds),
    [holdings, selectedHoldingIds],
  )

  const isAllSelected =
    holdings.length > 0 && selectedHoldingIds.length === holdings.length
  const isPartiallySelected =
    selectedHoldingIds.length > 0 && selectedHoldingIds.length < holdings.length

  const handleToggleHolding = useCallback((holdingId) => {
    setSelectedHoldingIds((currentIds) =>
      currentIds.includes(holdingId)
        ? currentIds.filter((currentId) => currentId !== holdingId)
        : [...currentIds, holdingId],
    )
  }, [])

  const handleToggleAllHoldings = useCallback(() => {
    setSelectedHoldingIds((currentIds) =>
      currentIds.length === holdings.length
        ? []
        : holdings.map((holding) => holding.coin),
    )
  }, [holdings])

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#171A1F]">
      <Header />

      <main className="mx-auto flex w-full max-w-[1180px] flex-col gap-5 px-4 py-5 sm:gap-6 sm:px-6 sm:py-7 lg:px-8">
        <section className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-[#111827] sm:text-[28px]">
            Tax Harvesting
          </h1>
          <p className="max-w-3xl text-sm leading-6 text-[#5F6B7A]">
            Review unrealised gains and losses across your crypto portfolio.
          </p>
        </section>

        {isLoading ? (
          <section
            aria-live="polite"
            aria-busy="true"
            className="grid gap-5 lg:grid-cols-2"
          >
            <div className="h-[278px] animate-pulse rounded-lg border border-[#E5E8EF] bg-white p-5 shadow-sm">
              <div className="h-6 w-40 rounded bg-[#E9EEF5]" />
              <div className="mt-8 space-y-4">
                <div className="h-4 rounded bg-[#E9EEF5]" />
                <div className="h-4 rounded bg-[#E9EEF5]" />
                <div className="h-4 rounded bg-[#E9EEF5]" />
              </div>
            </div>
            <div className="h-[278px] animate-pulse rounded-lg bg-[#D7E6FF] p-5 shadow-sm">
              <div className="h-6 w-40 rounded bg-white/60" />
              <div className="mt-8 space-y-4">
                <div className="h-4 rounded bg-white/60" />
                <div className="h-4 rounded bg-white/60" />
                <div className="h-4 rounded bg-white/60" />
              </div>
            </div>
            <span className="sr-only">Loading portfolio data</span>
          </section>
        ) : null}

        {error ? (
          <section
            role="alert"
            className="rounded-lg border border-[#F7C6C7] bg-[#FFF5F5] px-5 py-4 shadow-sm"
          >
            <p className="font-semibold text-[#B42318]">
              We could not load your portfolio data.
            </p>
            <p className="mt-1 text-sm text-[#7A2E2E]">
              Please refresh the page and try again.
            </p>
          </section>
        ) : null}

        {!isLoading && !error && capitalGainsCards ? (
          <>
            <section className="grid gap-5 lg:grid-cols-2">
              <CapitalGainsCard
                title="Pre Harvesting"
                variant="default"
                {...capitalGainsCards.preHarvesting}
              />
              <CapitalGainsCard
                title="After Harvesting"
                variant="highlight"
                {...capitalGainsCards.afterHarvesting}
              />
            </section>

            <HoldingsTable
              holdings={tableHoldings}
              isAllSelected={isAllSelected}
              isPartiallySelected={isPartiallySelected}
              onToggleAll={handleToggleAllHoldings}
              onToggleHolding={handleToggleHolding}
              selectedHoldingIds={selectedHoldingIds}
            />
          </>
        ) : null}
      </main>
    </div>
  )
}

export default App
