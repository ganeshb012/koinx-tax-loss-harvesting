function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#E5E8EF] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded bg-[#0052FE] text-sm font-bold text-white"
          >
            K
          </div>
          <span className="text-xl font-semibold tracking-tight text-[#0052FE] sm:text-2xl">
            KoinX
          </span>
        </div>

        <button
          type="button"
          className="rounded-md bg-[#0052FE] px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0046D8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052FE] sm:px-4"
        >
          Connect Wallet
        </button>
      </div>
    </header>
  )
}

export default Header
