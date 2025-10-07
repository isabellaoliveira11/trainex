export function saveToStorage<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data))
}

export function getFromStorage<T>(key: string): T | null {
  const value = localStorage.getItem(key)
  return value ? JSON.parse(value) : null
}

export function removeFromStorage(key: string): void {
  localStorage.removeItem(key)
}
