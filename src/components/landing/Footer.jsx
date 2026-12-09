import { FaEnvelope, FaWhatsapp } from "react-icons/fa"
import logoImg from "../../assets/images/logo.png"
import { CONTACT, DEVELOPER } from "../../config"

export default function Footer() {
  return (
    <footer className="relative w-full bg-primary-700 text-white border-t border-primary-600 font-ibm">
      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-14 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Col 1: Brand */}
        <div className="md:col-span-5">
          <a href="#hero" className="inline-flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-white p-1 flex items-center justify-center shadow-xs">
              <img
                src={logoImg}
                alt="Al-Hikmah"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-asimovian text-2xl font-black text-white tracking-tight">
              Al-Hikmah
            </span>
          </a>

          <p className="text-sm text-primary-100/85 leading-relaxed max-w-sm mt-4">
            Platform catatan amaliyah harian Ramadan dan ruang belajar Islam
            untuk mendampingi siswa, guru, dan orang tua.
          </p>
        </div>

        {/* Col 2: Navigasi */}
        <div className="md:col-span-3">
          <h3 className="text-sm font-bold text-white mb-4">Navigasi</h3>
          <ul className="flex flex-col gap-2.5 text-sm text-primary-100/85">
            <li>
              <a href="#hero" className="hover:text-white transition-colors">
                Beranda
              </a>
            </li>
            <li>
              <a
                href="#jadwal-sholat"
                className="hover:text-white transition-colors"
              >
                Jadwal Sholat
              </a>
            </li>
            <li>
              <a
                href="#tanya-ai"
                className="hover:text-white transition-colors"
              >
                Tanya AI
              </a>
            </li>
            <li>
              <a
                href="#cara-kerja"
                className="hover:text-white transition-colors"
              >
                Cara Kerja
              </a>
            </li>
            <li>
              <a href="#fitur" className="hover:text-white transition-colors">
                Fitur
              </a>
            </li>
            <li>
              <a
                href={`#${CONTACT.sectionId}`}
                className="hover:text-white transition-colors"
              >
                Daftar Sekolah
              </a>
            </li>
          </ul>
        </div>

        {/* Col 3: Pengembang & Kontak */}
        <div className="md:col-span-4">
          <span className="text-xs text-primary-200/80 block">
            Dikembangkan oleh
          </span>
          <div className="text-base font-bold text-white mt-0.5 mb-4">
            {DEVELOPER.name}
          </div>

          <div className="flex flex-col gap-3 text-sm text-primary-100/90">
            <a
              href={DEVELOPER.mailtoUrl}
              className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
            >
              <FaEnvelope
                className="w-4 h-4 text-accent-300 shrink-0"
                aria-hidden="true"
              />
              <span>{DEVELOPER.email}</span>
            </a>

            <a
              href={DEVELOPER.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
            >
              <FaWhatsapp
                className="w-4 h-4 text-accent-300 shrink-0"
                aria-hidden="true"
              />
              <span>WhatsApp ({CONTACT.whatsappDisplay})</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/15">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-primary-100/75">
          <span>© 2026 Al-Hikmah. Hak cipta dilindungi.</span>
          <a href="#fitur" className="hover:text-white transition-colors">
            Kebijakan Privasi Data Siswa
          </a>
        </div>
      </div>
    </footer>
  )
}
