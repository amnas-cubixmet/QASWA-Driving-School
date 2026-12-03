// Set only after confirming the school's official WhatsApp and call number.
const rawContact = (process.env.NEXT_PUBLIC_QASWA_CONTACT_NUMBER || "").replace(/[\s()+-]/g, "");
const contactDigits = /^91[6-9][0-9]{9}$/.test(rawContact) ? rawContact : "";
export const b = {
  name: "QASWA DRIVING SCHOOL",
  phone: contactDigits ? "+" + contactDigits : "",
  whatsapp: contactDigits,
  locality: "",
  address: "",
  hours: "",
  coordinates: "",
  profile: "",
  car: false,
  bike: false,
};
export const titles = [
  ["Home", "ഹോം"],
  ["About", "ഞങ്ങളെക്കുറിച്ച്"],
  ["Courses", "ക്ലാസുകൾ"],
  ["Licence guide", "ലൈസൻസ് ഗൈഡ്"],
  ["Gallery", "ഗാലറി"],
  ["Contact", "ബന്ധപ്പെടാം"],
  ["Driving test", "ഡ്രൈവിംഗ് ടെസ്റ്റ്"],
  ["Signs & practice", "ചിഹ്നങ്ങളും പരിശീലനവും"],
  ["Privacy policy", "സ്വകാര്യത"],
  ["Car driving", "കാർ ഡ്രൈവിംഗ്"],
  ["Two-wheeler training", "ഇരുചക്രവാഹന പരിശീലനം"],
];
export const routes = [
  "",
  "about",
  "courses",
  "learner-license",
  "gallery",
  "contact",
  "driving-test",
  "road-signs",
  "privacy-policy",
  "courses/car-driving",
  "courses/two-wheeler",
];
export const enabled = (i: number) =>
  i >= 0 && (i < 9 || (i === 9 ? b.car : b.bike));
export const path = (i: number, m: number) =>
  "/" + [m ? "ml" : "", routes[i]].filter(Boolean).join("/");
export const base =
  process.env.SITE_URL?.replace(/\/$/, "") || "https://qaswa-driving-school.vercel.app";
export const live = !!(
  process.env.APPROVED === "true" &&
  base.startsWith("https://") &&
  b.locality &&
  b.address &&
  b.phone
);
export const hello = [
  "Hello QASWA Driving School, I would like to know more about your driving courses and admission details. Please share more information.",
  "നമസ്കാരം, QASWA ഡ്രൈവിംഗ് സ്കൂളിലെ ഡ്രൈവിംഗ് ക്ലാസുകളെയും അഡ്മിഷനെയും കുറിച്ച് കൂടുതൽ വിവരങ്ങൾ അറിയാൻ താൽപര്യമുണ്ട്. ദയവായി വിവരങ്ങൾ അറിയിക്കാമോ?",
];
export const wa = (message: string) =>
  b.whatsapp ? "https://wa.me/" + b.whatsapp + "?text=" + encodeURIComponent(message) : "#contact";
export const callHref = b.phone ? "tel:" + b.phone : "#contact";
export const courseMessage = (j: number, m: number) =>
  hello[m] + "\n" + (m ? "താൽപര്യമുള്ള ക്ലാസ്: " : "Course of interest: ") + titles[j][m];
