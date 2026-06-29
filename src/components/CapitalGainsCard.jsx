import { memo } from 'react'

const labelClass = 'text-sm font-medium leading-6 text-inherit opacity-80'
const valueClass = 'text-right text-sm font-semibold leading-6 text-inherit'

function CapitalGainsCard({
  title,
  variant = 'default',
  shortTerm,
  longTerm,
  totalRealisedGain,
  savings,
}) {
  const isHighlight = variant === 'highlight'

  return (
    <article
      aria-labelledby={`${title.replaceAll(' ', '-').toLowerCase()}-title`}
      className={[
        'rounded-lg p-4 shadow-sm sm:p-5',
        isHighlight
          ? 'bg-gradient-to-br from-[#0052FE] to-[#0B7BFF] text-white shadow-[#0052FE]/15'
          : 'border border-[#E5E8EF] bg-white text-[#171A1F]',
      ].join(' ')}
    >
      <h2
        id={`${title.replaceAll(' ', '-').toLowerCase()}-title`}
        className="text-lg font-semibold tracking-tight sm:text-xl"
      >
        {title}
      </h2>

      <div className="mt-5 grid grid-cols-[minmax(110px,1fr)_minmax(86px,auto)_minmax(86px,auto)] gap-x-3 gap-y-3 sm:gap-x-5">
        <div />
        <p className="text-right text-sm font-semibold text-inherit/80">
          Short-term
        </p>
        <p className="text-right text-sm font-semibold text-inherit/80">
          Long-term
        </p>

        <p className={labelClass}>Profits</p>
        <p className={valueClass}>{shortTerm.profits}</p>
        <p className={valueClass}>{longTerm.profits}</p>

        <p className={labelClass}>Losses</p>
        <p className={valueClass}>{shortTerm.losses}</p>
        <p className={valueClass}>{longTerm.losses}</p>

        <p className={labelClass}>Net Capital Gains</p>
        <p className={valueClass}>{shortTerm.netGains}</p>
        <p className={valueClass}>{longTerm.netGains}</p>
      </div>

      <div className="mt-6 flex flex-col gap-2 border-t border-current/15 pt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p className="text-base font-semibold">Realised Capital Gains:</p>
        <p className="text-2xl font-bold tracking-tight">{totalRealisedGain}</p>
      </div>

      {savings ? (
        <p className="mt-4 rounded-md bg-white/15 px-3 py-2 text-sm font-medium text-white">
          {savings}
        </p>
      ) : null}
    </article>
  )
}

export default memo(CapitalGainsCard)
