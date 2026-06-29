import { memo } from 'react'

function HoldingsRow({ holding, isSelected, onToggle }) {
  return (
    <tr className="bg-white transition hover:bg-[#F8FAFD]">
      <td className="px-4 py-4 align-middle">
        <input
          type="checkbox"
          aria-label={`Select ${holding.name}`}
          checked={isSelected}
          onChange={() => onToggle(holding.id)}
          className="h-4 w-4 rounded border-[#C8D0DA] accent-[#0052FE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FE]"
        />
      </td>

      <td className="px-4 py-4 align-middle">
        <div className="flex items-center gap-3">
          <img
            src={holding.logo}
            alt=""
            className="h-9 w-9 rounded-full"
            loading="lazy"
          />
          <div>
            <p className="font-semibold text-[#171A1F]">{holding.name}</p>
            <p className="text-sm text-[#6A7485]">{holding.symbol}</p>
          </div>
        </div>
      </td>

      <td className="px-4 py-4 align-middle">
        <p className="font-medium text-[#171A1F]">{holding.holdings}</p>
        <p className="mt-1 text-sm text-[#6A7485]">{holding.avgBuyPrice}</p>
      </td>

      <td className="px-4 py-4 align-middle font-medium text-[#171A1F]">
        {holding.currentPrice}
      </td>

      <td className="px-4 py-4 align-middle">
        <p className="font-medium text-[#171A1F]">{holding.shortTerm.gain}</p>
        <p className="mt-1 text-sm text-[#6A7485]">{holding.shortTerm.amount}</p>
      </td>

      <td className="px-4 py-4 align-middle">
        <p className="font-medium text-[#171A1F]">{holding.longTerm.gain}</p>
        <p className="mt-1 text-sm text-[#6A7485]">{holding.longTerm.amount}</p>
      </td>

      <td className="px-4 py-4 align-middle font-semibold text-[#0052FE]">
        {holding.amountToSell}
      </td>
    </tr>
  )
}

export default memo(HoldingsRow)
