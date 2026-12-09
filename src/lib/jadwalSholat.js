import { JADWAL } from "../config.js"

const D2R = Math.PI / 180
const R2D = 180 / Math.PI

export const WILAYAH_LIST = [
  {
    id: "jakarta",
    label: "Jakarta",
    fullName: "Jakarta & sekitarnya",
    latitude: -6.2088,
    longitude: 106.8456,
  },
  {
    id: "bandung",
    label: "Bandung",
    fullName: "Bandung & sekitarnya",
    latitude: -6.9175,
    longitude: 107.6191,
  },
]

const WILAYAH_MAP = Object.fromEntries(WILAYAH_LIST.map((item) => [item.id, item]))

export function getWilayah(wilayahId) {
  return WILAYAH_MAP[wilayahId] ?? WILAYAH_MAP[JADWAL.defaultWilayah]
}

export function loadSavedWilayah() {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return JADWAL.defaultWilayah
    }
    const saved = window.localStorage.getItem(JADWAL.storageKey)
    if (saved && WILAYAH_MAP[saved]) {
      return saved
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return JADWAL.defaultWilayah
}

export function saveWilayah(wilayahId) {
  if (!WILAYAH_MAP[wilayahId]) return
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(JADWAL.storageKey, wilayahId)
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export function getWibDateParts(date = new Date()) {
  const shifted = new Date(date.getTime() + JADWAL.utcOffsetHours * 3600 * 1000)
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
    hour: shifted.getUTCHours(),
    minute: shifted.getUTCMinutes(),
  }
}

function fixAngle(a) {
  return a - 360 * Math.floor(a / 360)
}

function fixHour(a) {
  return a - 24 * Math.floor(a / 24)
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v))
}

function julianDate(year, month, day) {
  let y = year
  let m = month
  if (m <= 2) {
    y -= 1
    m += 12
  }
  const A = Math.floor(y / 100)
  const B = 2 - A + Math.floor(A / 4)
  return (
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    day +
    B -
    1524.5
  )
}

function sunPosition(jd) {
  const D = jd - 2451545.0
  const g = fixAngle(357.529 + 0.98560028 * D)
  const q = fixAngle(280.459 + 0.98564736 * D)
  const L = fixAngle(
    q + 1.915 * Math.sin(g * D2R) + 0.02 * Math.sin(2 * g * D2R)
  )
  const e = 23.439 - 0.00000036 * D
  const ra =
    Math.atan2(Math.cos(e * D2R) * Math.sin(L * D2R), Math.cos(L * D2R)) * R2D
  const eqt = q / 15 - fixHour(ra / 15)
  const decl = Math.asin(Math.sin(e * D2R) * Math.sin(L * D2R)) * R2D
  return { decl, eqt }
}

function hourAngle(lat, decl, angleDeg) {
  const num =
    -Math.sin(angleDeg * D2R) - Math.sin(lat * D2R) * Math.sin(decl * D2R)
  const den = Math.cos(lat * D2R) * Math.cos(decl * D2R)
  return (Math.acos(clamp(num / den, -1, 1)) * R2D) / 15
}

function asrHourAngle(lat, decl, factor = 1) {
  const diff = Math.abs(lat - decl)
  const altDeg = Math.atan(1 / (factor + Math.tan(diff * D2R))) * R2D
  const num =
    Math.sin(altDeg * D2R) - Math.sin(lat * D2R) * Math.sin(decl * D2R)
  const den = Math.cos(lat * D2R) * Math.cos(decl * D2R)
  return (Math.acos(clamp(num / den, -1, 1)) * R2D) / 15
}

function formatHoursToHHMM(hoursFloat) {
  const totalMinutes = Math.round(fixHour(hoursFloat) * 60) % (24 * 60)
  const hh = String(Math.floor(totalMinutes / 60)).padStart(2, "0")
  const mm = String(totalMinutes % 60).padStart(2, "0")
  return `${hh}:${mm}`
}

/**
 * Hitung jadwal sholat 5 waktu berdasarkan parameter Kemenag RI:
 * Subuh 20°, Isya 18°, Ashar Syafi'i (faktor 1), ihtiyat +2 menit, zona WIB (UTC+7).
 */
export function hitungJadwalSholat(
  wilayahId = JADWAL.defaultWilayah,
  date = new Date()
) {
  const wilayah = getWilayah(wilayahId)
  const { year, month, day } = getWibDateParts(date)
  const jd = julianDate(year, month, day)
  const { decl, eqt } = sunPosition(jd)

  const tzHours = JADWAL.utcOffsetHours
  const transit = 12 + tzHours - wilayah.longitude / 15 - eqt
  const ihtiyat = 2 / 60

  const subuh = formatHoursToHHMM(
    transit - hourAngle(wilayah.latitude, decl, 20) + ihtiyat
  )
  const dzuhur = formatHoursToHHMM(transit + ihtiyat)
  const ashar = formatHoursToHHMM(
    transit + asrHourAngle(wilayah.latitude, decl, 1) + ihtiyat
  )
  const maghrib = formatHoursToHHMM(
    transit + hourAngle(wilayah.latitude, decl, 0.833) + ihtiyat
  )
  const isya = formatHoursToHHMM(
    transit + hourAngle(wilayah.latitude, decl, 18) + ihtiyat
  )

  const daftar = [
    { id: "subuh", nama: "Subuh", waktu: subuh },
    { id: "dzuhur", nama: "Dzuhur", waktu: dzuhur },
    { id: "ashar", nama: "Ashar", waktu: ashar },
    { id: "maghrib", nama: "Maghrib", waktu: maghrib },
    { id: "isya", nama: "Isya", waktu: isya },
  ]

  return {
    wilayah,
    zona: JADWAL.timeZoneLabel,
    daftar,
    waktu: { subuh, dzuhur, ashar, maghrib, isya },
  }
}

function parseMinutes(hhmm) {
  const [hh, mm] = String(hhmm || "00:00")
    .split(":")
    .map((val) => Number(val))
  return hh * 60 + mm
}

export function getWaktuBerikutnya(daftar, date = new Date()) {
  const items = Array.isArray(daftar) && daftar.length > 0 ? daftar : []
  if (items.length === 0) {
    return { id: "", nama: "-", waktu: "--:--", sisaMenit: 0, teksSisa: "" }
  }

  const { hour, minute } = getWibDateParts(date)
  const nowMinutes = hour * 60 + minute

  let next = items.find((item) => parseMinutes(item.waktu) > nowMinutes)
  let sisaMenit

  if (next) {
    sisaMenit = parseMinutes(next.waktu) - nowMinutes
  } else {
    next = items[0]
    sisaMenit = 24 * 60 - nowMinutes + parseMinutes(next.waktu)
  }

  const jam = Math.floor(sisaMenit / 60)
  const menit = sisaMenit % 60
  let teksSisa
  if (jam > 0 && menit > 0) {
    teksSisa = `${jam} jam ${menit} menit menuju ${next.nama}`
  } else if (jam > 0) {
    teksSisa = `${jam} jam menuju ${next.nama}`
  } else {
    teksSisa = `${menit} menit menuju ${next.nama}`
  }

  return {
    id: next.id,
    nama: next.nama,
    waktu: next.waktu,
    sisaMenit,
    teksSisa,
  }
}

export function formatTanggalMasehi(date = new Date()) {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: JADWAL.timeZone,
    }).format(date)
  } catch {
    return ""
  }
}

export function formatTanggalHijriah(date = new Date()) {
  const options = {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: JADWAL.timeZone,
  }

  let teks = ""
  for (const locale of ["id-u-ca-islamic-umalqura", "id-u-ca-islamic"]) {
    try {
      teks = new Intl.DateTimeFormat(locale, options).format(date)
      if (teks) break
    } catch {
      // Try next calendar locale fallback
    }
  }

  return {
    teks,
    catatan: "Perkiraan (menunggu sidang isbat)",
  }
}
