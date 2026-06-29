import HoldingsRow from './HoldingsRow'

const columns = [
  'Asset',
  'Holdings / Avg Buy Price',
  'Current Price',
  'Short-Term Gain',
  'Long-Term Gain',
  'Amount to Sell',
]

function HoldingsTable({
  holdings,
  isAllSelected,
  isPartiallySelected,
  onToggleAll,
  onToggleHolding,
  selectedHoldingIds,
}) {
  return (
    <section
      aria-labelledby="holdings-title"
      className="overflow-hidden rounded-lg border border-[#E5E8EF] bg-white shadow-sm"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[#E5E8EF] px-4 py-4 sm:px-5">
        <h2
          id="holdings-title"
          className="text-lg font-semibold tracking-tight text-[#171A1F] sm:text-xl"
        >
          Holdings
        </h2>
        <p className="text-sm text-[#6A7485]">{holdings.length} assets</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[940px] border-collapse text-left">
          <thead className="bg-[#F3F6FA]">
            <tr>
              <th className="w-12 px-4 py-3">
                <input
                  type="checkbox"
                  aria-label="Select all holdings"
                  aria-checked={isPartiallySelected ? 'mixed' : isAllSelected}
                  checked={isAllSelected}
                  onChange={onToggleAll}
                  className="h-4 w-4 rounded border-[#C8D0DA] accent-[#0052FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FE]"
                />
              </th>
              {columns.map((column) => (
                <th
                  key={column}
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#596579]"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E9EDF3]">
            {holdings.map((holding) => (
              <HoldingsRow
                key={holding.id}
                holding={holding}
                isSelected={selectedHoldingIds.includes(holding.id)}
                onToggle={onToggleHolding}
              />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default HoldingsTable
