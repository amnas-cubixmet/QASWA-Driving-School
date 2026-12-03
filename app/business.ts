export const b = {
  name: "QASWA DRIVING SCHOOL",
  phone: "+919744718293",
  secondary: "+918157969270",
  whatsapp: "",
  instagram: "https://www.instagram.com/qaswa_driving_school/",
  locality: "Mannarkkad, Palakkad",
  street: "First floor, Toot Centre Building, Nadamalika Road, above Paint House, near Mannarkkad Sub Registrar Office",
  address: "First floor, Toot Centre Building, Nadamalika Road, above Paint House, near Mannarkkad Sub Registrar Office, Mannarkkad, Palakkad, Kerala 678582, India.",
  addressMl: "പാലക്കാട് ജില്ലയിലെ മണ്ണാർക്കാട് നടമാളിക റോഡിൽ സബ് രജിസ്ട്രാർ ഓഫീസിന് സമീപം, പെയിന്റ് ഹൗസിന് മുകളിൽ ടൂട്ട് സെന്റർ ബിൽഡിംഗിന്റെ ഒന്നാം നില. കേരളം, പിൻ 678582.",
  hours: "",
  coordinates: "",
  profile: "",
  landmarkMap: "https://www.google.com/maps/search/?api=1&query=Paint+House+Nadamalika+Road+Mannarkkad&query_place_id=ChIJ46EE7zp_qDsR8EvXdwLWmy8",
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
export const base = "https://qaswa-driving-school.vercel.app";
export const live = process.env.VERCEL_ENV !== "preview" && process.env.NODE_ENV === "production";
export const hello = [
  "Hello QASWA Driving School, I would like to know more about your driving classes and admission details.",
  "ഹലോ QASWA Driving School, ഡ്രൈവിംഗ് ക്ലാസുകളെക്കുറിച്ചും അഡ്മിഷൻ വിവരങ്ങളെക്കുറിച്ചും കൂടുതൽ അറിയാൻ ആഗ്രഹിക്കുന്നു.",
];
export const wa = (message: string) =>
  b.whatsapp ? "https://wa.me/" + b.whatsapp + "?text=" + encodeURIComponent(message) : "#contact";
export const callHref = b.phone ? "tel:" + b.phone : "#contact";
export const courseMessage = (j: number, m: number) =>
  hello[m] + "\n" + (m ? "താൽപര്യമുള്ള ക്ലാസ്: " : "Course of interest: ") + titles[j][m];
