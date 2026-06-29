const usdCurrencyFormatter = new Intl.NumberFormat('en-US', {
  currency: 'USD',
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
  style: 'currency',
})

const inrCurrencyFormatter = new Intl.NumberFormat('en-IN', {
  currency: 'INR',
  maximumFractionDigits: 2,
  minimumFractionDigits: 2,
  style: 'currency',
})

export function formatCurrency(value) {
  return usdCurrencyFormatter.format(value)
}

export function formatInrCurrency(value) {
  return inrCurrencyFormatter.format(value)
}

export function formatCryptoAmount(value, symbol) {
  return `${value.toLocaleString('en-US', {
    maximumFractionDigits: 6,
  })} ${symbol}`
}
