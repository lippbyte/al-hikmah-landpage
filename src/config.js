const WHATSAPP_NUMBER = "6289668501500"
const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`

export const CONTACT = {
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: "+62 896-6850-1500",
  whatsappUrl: WHATSAPP_BASE_URL,
  schoolInviteMessage:
    "Halo Tim Al-Hikmah, kami ingin mendaftarkan sekolah kami untuk memakai Al-Hikmah saat Ramadan 2027.",
  getSchoolInviteUrl(customMessage) {
    const message = customMessage ?? this.schoolInviteMessage
    return `${this.whatsappUrl}?text=${encodeURIComponent(message)}`
  },
  sectionId: "program-pilot",
  ctaId: "daftar-pilot",
}

export const DEVELOPER = {
  name: "EDILAKSO GROUP",
  email: "edilaksogroup@gmail.com",
  mailtoUrl: "mailto:edilaksogroup@gmail.com",
  whatsappUrl: WHATSAPP_BASE_URL,
}

export const JADWAL = {
  defaultWilayah: "jakarta",
  storageKey: "al-hikmah-wilayah",
  timeZone: "Asia/Jakarta",
  utcOffsetHours: 7,
  timeZoneLabel: "WIB",
}
