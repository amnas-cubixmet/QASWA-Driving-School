export const b = {
  name: "QASWA DRIVING SCHOOL",
  phone: "",
  whatsapp: "",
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
  "Hello QASWA DRIVING SCHOOL, I would like to know about admissions, classes and fees.",
  "ഹലോ, ഡ്രൈവിംഗ് ക്ലാസിൽ ചേരാൻ താൽപര്യമുണ്ട്. ഫീസും അഡ്മിഷൻ വിവരങ്ങളും അറിയാമോ?",
];
export const wa = (message: string) =>
  "https://wa.me/" + b.whatsapp + "?text=" + encodeURIComponent(message);
