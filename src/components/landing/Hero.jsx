import { useEffect, useRef } from "react"
import gsap from "gsap"
import { FaSearch } from "react-icons/fa"
import { CONTACT, JADWAL } from "../../config"
import {
  formatTanggalHijriah,
  getWaktuBerikutnya,
  hitungJadwalSholat,
} from "../../lib/jadwalSholat"
import PhoneFrame from "./PhoneFrame"

export default function Hero({ wilayahId, now }) {
  const sectionRef = useRef(null)
  const headlineRef = useRef(null)
  const descRef = useRef(null)
  const ctaRef = useRef(null)
  const mockupRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        delay: 0.05,
      })

      tl.from(headlineRef.current, {
        opacity: 0,
        y: 25,
        duration: 0.5,
        clearProps: "all",
      })
        .from(
          descRef.current,
          {
            opacity: 0,
            y: 15,
            duration: 0.4,
            clearProps: "all",
          },
          "-=0.3"
        )
        .from(
          ctaRef.current,
          {
            opacity: 0,
            y: 15,
            scale: 0.96,
            duration: 0.4,
            ease: "back.out(1.4)",
            clearProps: "all",
          },
          "-=0.25"
        )
        .from(
          mockupRef.current,
          {
            opacity: 0,
            y: 30,
            scale: 0.97,
            duration: 0.55,
            clearProps: "all",
          },
          "-=0.35"
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const activeWilayahId = wilayahId ?? JADWAL.defaultWilayah
  const currentDate = now ?? new Date()
  const jadwal = hitungJadwalSholat(activeWilayahId, currentDate)
  const nextPrayer = getWaktuBerikutnya(jadwal.daftar, currentDate)
  const tanggalHijriah = formatTanggalHijriah(currentDate)

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full min-h-screen overflow-x-clip bg-gradient-to-b from-bg-base via-bg-base via-65% to-surface text-text-main flex flex-col justify-center pt-24 sm:pt-28 lg:pt-24 pb-10 lg:pb-12 font-ibm select-none"
    >
      {/* Background Soft Glow Accents */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-accent-200/40 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -left-28 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl"></div>
      </div>

      {/* Hero Body Section */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex-1 min-h-0 flex items-center py-4 lg:py-0">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Heading, Paragraph, CTA */}
          <div className="lg:col-span-7 flex flex-col justify-center items-start text-left py-2 lg:py-0">
            {/* Main Headline */}
            <h1
              ref={headlineRef}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] xl:text-[4rem] font-black text-text-main tracking-tight leading-[1.08] mb-3 sm:mb-4 lg:mb-5 font-asimovian"
            >
              Al-Hikmah Amaliyah Tracker &amp; Discoveri Islam
            </h1>

            {/* Subtitle / Paragraph */}
            <p
              ref={descRef}
              className="text-sm sm:text-base lg:text-lg text-text-muted leading-relaxed font-normal max-w-xl mb-6 sm:mb-8 font-ibm"
            >
              Tempat anda mencari berbagai ilmu seputar islam mulai dari tafsir
              al-qur&apos;an, pengertian hadits, perbandingan ilmu fiqih, hingga
              AI cerdas yang dapat menjawab semua pertanyaan anda.
            </p>

            {/* CTA Button */}
            <div ref={ctaRef}>
              <a
                href={`#${CONTACT.sectionId}`}
                className="group inline-flex items-center gap-3 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 sm:px-8 sm:py-3.5 rounded-full font-ibm font-bold text-sm sm:text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-colors duration-150 border border-primary-500"
              >
                <FaSearch />
                <span>Mulai Bertanya . . .</span>
              </a>
            </div>
          </div>

          {/* Right Column: CSS Phone Frame */}
          <div className="lg:col-span-5 flex items-center justify-center py-2 lg:py-0 w-full">
            <PhoneFrame
              frameRef={mockupRef}
              jadwal={jadwal}
              nextPrayer={nextPrayer}
              tanggalHijriah={tanggalHijriah}
            />
          </div>
        </div>
      </div>

      {/* Subtle bottom breathing space */}
      <div className="h-4 flex-shrink-0"></div>
    </section>
  )
}
