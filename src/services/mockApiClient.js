const DEFAULT_DELAY_MS = 700

const cloneResponse = (response) => structuredClone(response)

export function mockApiResponse(response, delayMs = DEFAULT_DELAY_MS) {
  return new Promise((resolve) => {
    globalThis.setTimeout(() => {
      resolve(cloneResponse(response))
    }, delayMs)
  })
}
