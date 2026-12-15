export function createStore() {
  let visible = false
  const listeners = new Set<() => void>()
  function set(value: boolean) {
    if (visible === value) return
    visible = value
    for (const notify of listeners) notify()
  }
  return {
    subscribe(notify: () => void) {
      listeners.add(notify)
      return () => { listeners.delete(notify) }
    },
    snapshot: () => visible,
    open: () => set(true),
    close: () => set(false),
  }
}
