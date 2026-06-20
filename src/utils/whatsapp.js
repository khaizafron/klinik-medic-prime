// =========================
// 📞 WHATSAPP CONFIG
// =========================
const WA_NUMBER_MAIN = "60162494122";

const WHATSAPP_NUMBERS = {
  main: WA_NUMBER_MAIN, // Klinik Medic Prime Seksyen 15 Shah Alam
};

// =========================
// 🔗 GENERATE WHATSAPP LINK
// =========================
export function getWaLink(message, target = "main") {
  const encoded = encodeURIComponent(message);

  // detect dev
  const isDev =
    window.location.hostname === "localhost" ||
    window.location.hostname.includes("127.0.0.1");

  const number = WHATSAPP_NUMBERS.main;

  // =========================
  // 🧪 DEV MODE (DIRECT LINK)
  // =========================
  if (isDev) {
    return `https://wa.me/${number}?text=${encoded}`;
  }

  // =========================
  // 🚀 PRODUCTION (SECURED API)
  // =========================
  return `/api/whatsapp?msg=${encoded}&to=main`;
}
