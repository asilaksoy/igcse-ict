// Used only by the single-file build, which has no service worker.
export function registerSW() {
  return () => Promise.resolve()
}
