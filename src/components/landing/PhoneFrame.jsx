import { JADWAL } from "../../config"
import {
  formatTanggalHijriah,
  getWaktuBerikutnya,
  hitungJadwalSholat,
} from "../../lib/jadwalSholat"

export default function PhoneFrame({
  frameRef,
  jadwal,
  nextPrayer,
  tanggalHijriah,
}) {
  const activeJadwal = jadwal ?? hitungJadwalSholat(JADWAL.defaultWilayah)
  const activeNext = nextPrayer ?? getWaktuBerikutnya(activeJadwal.daftar)
  const activeHijriah = tanggalHijriah ?? formatTanggalHijriah()

  return (
    <div className="relative flex justify-center pr-3 pb-4">
      <div
        ref={frameRef}
        className="w-[276px] sm:w-[300px] max-w-[calc(100vw-3.5rem)] bg-text-main p-2.5 sm:p-3 rounded-[2.4rem] ring-1 ring-white/10 shadow-[10px_12px_0_0_var(--color-primary-600)] -rotate-[2deg] motion-reduce:rotate-0 transition-transform duration-300 hover:rotate-0"
      >
        <div className="relative bg-bg-base rounded-[1.85rem] overflow-hidden text-text-main font-ibm pt-1.5 pb-3 px-3 flex flex-col gap-2.5">
          {/* Top Notch */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-text-main rounded-b-2xl flex items-center justify-center gap-1.5 z-20"
          >
            <span className="w-9 h-1 rounded-full bg-white/15"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/20"></span>
          </div>

          {/* Status Bar */}
          <div
            aria-hidden="true"
            className="flex items-center justify-between px-2 pt-0.5 text-[10px] font-bold text-text-main tabular-nums"
          >
            <span>09:41</span>
            <div className="flex items-center gap-1">
              <span className="inline-flex items-end gap-[1.5px] h-2.5">
                <span className="w-[2px] h-1 bg-text-main rounded-full"></span>
                <span className="w-[2px] h-1.5 bg-text-main rounded-full"></span>
                <span className="w-[2px] h-2 bg-text-main rounded-full"></span>
                <span className="w-[2px] h-2.5 bg-text-main rounded-full"></span>
              </span>
              <span className="w-3.5 h-2 rounded-[3px] border border-text-main p-[1px] flex items-center">
                <span className="w-full h-full bg-text-main rounded-[1px]"></span>
              </span>
            </div>
          </div>

          {/* Mini App Header */}
          <div className="flex items-center justify-between gap-2 pt-1.5">
            <span className="font-asimovian text-sm font-black text-primary-600 tracking-tight">
              Al-Hikmah
            </span>
            <span className="text-[10px] font-semibold bg-primary-50 text-primary-700 border border-primary-200 px-2 py-0.5 rounded-full truncate max-w-[155px]">
              {activeHijriah?.teks
                ? activeHijriah.teks.replace(/^[^,]+,\s*/, "")
                : "Ramadan 1448 H"}
            </span>
          </div>

          {/* Preview 1: Jadwal Sholat Hari Ini */}
          <div className="bg-primary-600 text-white rounded-2xl p-3 shadow-xs">
            <div className="flex items-center justify-between text-[10px] text-primary-100">
              <span>
                {activeJadwal.wilayah.label} • {activeJadwal.zona}
              </span>
              <span className="font-semibold">Jadwal Hari Ini</span>
            </div>

            <div className="mt-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-sm font-bold">{activeNext.nama}</span>
                <span className="text-lg font-black tabular-nums leading-tight">
                  {activeNext.waktu}
                </span>
              </div>
              <div className="text-[10px] text-accent-200 font-medium mt-0.5 leading-snug">
                {activeNext.teksSisa}
              </div>
            </div>

            <div className="grid grid-cols-5 gap-1 mt-2 pt-2 border-t border-white/15">
              {activeJadwal.daftar.map((item) => {
                const isNext = item.id === activeNext.id
                return (
                  <div
                    key={item.id}
                    className={`flex flex-col items-center py-1 px-0.5 rounded-md ${
                      isNext ? "bg-white/20" : ""
                    }`}
                  >
                    <span className="text-[8.5px] text-primary-100 leading-tight">
                      {item.nama}
                    </span>
                    <span className="text-[9.5px] font-bold tabular-nums leading-tight mt-0.5">
                      {item.waktu}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Preview 2: Catatan Amaliyah */}
          <div className="bg-card border border-card-border rounded-xl p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-text-main">
                Amaliyah Hari Ini
              </span>
              <span className="text-[10px] font-semibold text-primary-600">
                2/5 tercatat
              </span>
            </div>

            <div className="flex items-center justify-between bg-surface/65 rounded-lg px-2 py-1.5">
              <span className="text-[10px] font-semibold text-text-main">
                Shaum Ramadan
              </span>
              <span className="text-[9.5px] font-bold text-primary-600">
                ✓ Tercatat
              </span>
            </div>

            <div className="flex items-center justify-between bg-surface/65 rounded-lg px-2 py-1.5">
              <span className="text-[10px] font-semibold text-text-main">
                Sholat Subuh
              </span>
              <span className="text-[9.5px] font-bold text-primary-600">
                ✓ Berjamaah
              </span>
            </div>
          </div>

          {/* Preview 3: Pertanyaan Tanya */}
          <div className="bg-card border border-card-border rounded-xl p-2.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-accent-700">
                Tanya Al-Hikmah
              </span>
              <span className="text-[9px] text-text-muted">Fikih & Hadits</span>
            </div>

            <div className="bg-primary-50 border border-primary-100 rounded-lg px-2 py-1 text-[10px] font-semibold text-text-main">
              “Lupa niat puasa saat sahur, bagaimana hukumnya?”
            </div>

            <p className="text-[9.5px] text-text-muted leading-snug">
              Menurut jumhur Syafi&apos;i, niat puasa wajib dilakukan pada malam
              hari sebelum fajar...
            </p>

            <a
              href="#tanya-ai"
              className="mt-0.5 flex items-center justify-between bg-bg-base border border-card-border rounded-full pl-2.5 pr-1 py-1 text-[10px] text-text-muted hover:border-primary-400 transition-colors"
            >
              <span>Tanyakan seputar ibadah...</span>
              <span className="w-5 h-5 rounded-full bg-primary-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                ↑
              </span>
            </a>
          </div>

          {/* Bottom Home Indicator */}
          <div
            aria-hidden="true"
            className="w-20 h-1 rounded-full bg-text-main/20 mx-auto mt-0.5"
          ></div>
        </div>
      </div>
    </div>
  )
}
