import { useEffect, useRef } from "react"
import gsap from "gsap"
import { FaWhatsapp } from "react-icons/fa"
import { CONTACT } from "../../config"

export default function Contact() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
        defaults: { ease: "power2.out" },
      })

      tl.from(".contact-headline", {
        opacity: 0,
        y: 25,
        duration: 0.45,
        clearProps: "all",
      })
        .from(
          ".contact-desc",
          {
            opacity: 0,
            y: 15,
            duration: 0.35,
            clearProps: "all",
          },
          "-=0.25"
        )
        .from(
          ".contact-actions > *",
          {
            opacity: 0,
            y: 15,
            scale: 0.96,
            stagger: 0.06,
            duration: 0.4,
            ease: "back.out(1.4)",
            clearProps: "all",
          },
          "-=0.2"
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id={CONTACT.sectionId}
      ref={sectionRef}
      className="relative w-full bg-bg-base text-text-main py-20 sm:py-28 px-6 sm:px-8 lg:px-16 overflow-hidden font-ibm select-none"
    >
      {/* Background Subtle Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 -right-28 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 -left-28 w-96 h-96 bg-accent-200/40 rounded-full blur-3xl"></div>
      </div>

      {/* Main Hero Contact Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto py-4">
        {/* Massive 3-Line Headline */}
        <h2 className="contact-headline text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5.25rem] font-black text-text-main tracking-tight leading-[1.06] mb-6 sm:mb-8 font-asimovian">
          Daftarkan sekolahmu <br />
          memakai Al-Hikmah <br />
          <span className="text-primary-600 font-asimovian font-bold tracking-tight inline-block mt-1">
            saat Ramadan
          </span>
        </h2>

        {/* Subtitle / Paragraph */}
        <p className="contact-desc text-base sm:text-lg lg:text-xl text-text-muted max-w-xl leading-relaxed mb-8 sm:mb-10 font-normal font-ibm">
          Daftarkan sekolahmu untuk memakai Al-Hikmah dan mendampingi catatan
          amaliyah siswa di bulan Ramadan 2027. Mulai dengan diskusi singkat
          bersama tim kami, atau hubungi langsung via WhatsApp.
        </p>

        {/* Action Buttons (Primary pill with separate arrow pill + Outline pill) */}
        <div
          id={CONTACT.ctaId}
          className="contact-actions flex flex-wrap items-center gap-4 sm:gap-5"
        >
          {/* Primary Action Button (Maroon Pill + Connected Arrow Pill) */}
          <a
            href={CONTACT.getSchoolInviteUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 focus:outline-none"
          >
            <span className="bg-primary-600 hover:bg-primary-700 text-white font-ibm font-bold text-base sm:text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-colors duration-150 border border-primary-500">
              Daftarkan Sekolahmu
            </span>
            <span className="w-14 h-14 rounded-full bg-primary-600 hover:bg-primary-700 text-white flex items-center justify-center text-2xl font-bold shadow-lg group-hover:translate-x-0.5 group-hover:-translate-y-0.5 active:translate-y-0 transition-colors duration-150 flex-shrink-0 border border-primary-500">
              ↗
            </span>
          </a>

          {/* Secondary Button */}
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full border border-card-border hover:border-primary-600 bg-card hover:bg-surface text-text-main hover:text-primary-600 font-ibm font-bold text-base sm:text-lg transition-colors duration-150 shadow-xs"
          >
            <FaWhatsapp className="w-5 h-5 text-primary-600" aria-hidden="true" />
            <span>WhatsApp Tim</span>
          </a>
        </div>
      </div>
    </section>
  )
}
