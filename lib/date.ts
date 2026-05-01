// lib/date.ts

// ambil tanggal hari ini (YYYY-MM-DD)
export const getTodayDate = (): string => {
  return new Date().toISOString().split("T")[0]
}

// ambil jam sekarang (HH:mm)
export const getCurrentTime = (): string => {
  return new Date().toTimeString().slice(0, 5)
}

// ambil min time berdasarkan tanggal yang dipilih
export const getMinTime = (selectedDate: string): string => {
  const today = getTodayDate()

  if (selectedDate !== today) return "00:00"

  return getCurrentTime()
}


