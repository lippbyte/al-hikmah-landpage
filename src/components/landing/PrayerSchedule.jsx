import { useState } from "react"
import {
  WILAYAH_LIST,
  formatTanggalHijriah,
  formatTanggalMasehi,
  getWaktuBerikutnya,
  hitungJadwalSholat,
  loadSavedWilayah,
  saveWilayah,
} from "../../lib/jadwalSholat"

export default function PrayerSchedule({
  wilayahId,
  onWilayahChange,
  now,
}) {
  const [internalWilayahId, setInternalWilayahId] = useState(() =>
    loadSavedWilayah()
  )
  const activeWilayahId = wilayahId ?? internalWilayahId
  const currentDate = now ?? new Date()

  const jadwal = hitungJadwalSholat(activeWilayahId, currentDate)
  const nextPrayer = getWaktuBerikutnya(jadwal.daftar, currentDate)
  const masehi = formatTanggalMasehi(currentDate)
  const hijriah = formatTanggalHijriah(currentDate)

  const handleSelectWilayah = (nextId) => {
    saveWilayah(nextId)
    if (wilayahId === undefined) {
      setInternalWilayahId(nextId)
    }
    onWilayahChange?.(nextId)
  }

  return (
    <section
      id="jadwal-sholat"
      className="relative w-full bg-surface text-text-main py-10 sm:py-14 px-6 sm:px-8 lg:px-12 font-ibm select-none"
    >
      <div className="max-w-5xl mx-auto bg-card border border-card-border rounded-3xl p-5 sm:p-7 shadow-md text-left">
        {/* Header + Switcher Wilayah */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-text-main">
              Jadwal Sholat Hari Ini
            </h2>
            {masehi && (
              <div className="text-xs sm:text-sm text-text-muted mt-0.5">
                {masehi}
              </div>
            )}
            {hijriah.teks && (
              <div className="text-xs sm:text-sm font-semibold text-primary-600 mt-0.5">
                {hijriah.teks}
              </div>
            )}
            <div className="text-xs text-text-muted mt-0.5">
              {hijriah.catatan}
            </div>
          </div>

          <div
            role="group"
            aria-label="Pilih wilayah jadwal sholat"
            className="inline-flex items-center gap-2 shrink-0 self-start sm:self-center"
          >
            {WILAYAH_LIST.map((item) => {
              const isSelected = activeWilayahId === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectWilayah(item.id)}
                  className={`min-h-[38px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-primary-600 text-white border-primary-600 shadow-xs"
                      : "bg-surface text-text-muted border-card-border hover:text-primary-600 hover:border-primary-300"
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Daftar 5 Waktu Sholat */}
        <div className="grid grid-cols-3 min-[370px]:grid-cols-5 gap-2 sm:gap-3 mt-5">
          {jadwal.daftar.map((item) => {
            const isNext = nextPrayer.id === item.id
            return (
              <div
                key={item.id}
                className={`rounded-2xl border px-3 py-3 text-center transition-colors ${
                  isNext
                    ? "bg-primary-600 text-white border-primary-600 shadow-xs"
                    : "bg-bg-base text-text-main border-card-border/80"
                }`}
              >
                <div className="flex items-center justify-center gap-1">
                  <span
                    className={`text-[11px] sm:text-xs font-medium ${
                      isNext ? "text-primary-100" : "text-text-muted"
                    }`}
                  >
                    {item.nama}
                  </span>
                </div>
                <div className="text-sm sm:text-lg font-bold tabular-nums mt-1">
                  {item.waktu}
                </div>
                {isNext && (
                  <div className="text-[10px] font-semibold text-accent-200 mt-0.5">
                    Berikutnya
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Footer Strip */}
        <div className="mt-4 pt-3 border-t border-card-border/70 flex flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
          <span>
            {jadwal.wilayah.fullName} • {jadwal.zona} — Berikutnya:{" "}
            <strong className="text-text-main font-semibold">
              {nextPrayer.nama} ({nextPrayer.waktu} {jadwal.zona})
            </strong>{" "}
            ({nextPrayer.teksSisa})
          </span>
          <span>Hisab lokal standar Kemenag RI</span>
        </div>
      </div>
    </section>
  )
}
