const KEY = 'lastCity'

export function loadLastCity() {
  try {
    const saved = localStorage.getItem(KEY)
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

export function saveLastCity(city) {
  try {
    localStorage.setItem(KEY, JSON.stringify(city))
  } catch (error) {
    console.warn('Gagal menyimpan kota terakhir:', error)
  }
}
