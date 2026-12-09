import { useEffect, useState } from "react"
import Lenis from "lenis"
import "lenis/dist/lenis.css"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import Navbar from "./components/landing/Navbar"
import Hero from "./components/landing/Hero"
import PrayerSchedule from "./components/landing/PrayerSchedule"
import AiChatHook from "./components/landing/AiChatHook"
import FeatureChat from "./components/landing/FeatureChat"
import Features from "./components/landing/Features"
import Contact from "./components/landing/Contact"
import Footer from "./components/landing/Footer"
import { loadSavedWilayah } from "./lib/jadwalSholat"

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [wilayahId, setWilayahId] = useState(() => loadSavedWilayah())
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date())
    }, 60_000)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: true,
      touchMultiplier: 1.2,
    })

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update)

    const updateLenis = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    const handleLoad = () => {
      ScrollTrigger.refresh()
    }
    window.addEventListener("load", handleLoad)

    return () => {
      window.removeEventListener("load", handleLoad)
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="overflow-x-hidden relative bg-bg-base text-text-main font-ibm min-h-screen">
      <Navbar />
      <Hero wilayahId={wilayahId} now={now} />
      <PrayerSchedule
        wilayahId={wilayahId}
        onWilayahChange={setWilayahId}
        now={now}
      />
      <AiChatHook />
      <FeatureChat />
      <Features />
      <Contact />
      <Footer />
    </div>
  )
}
