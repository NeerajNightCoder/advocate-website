/**
 * Professional information for the advocate.
 * Review all fields against applicable Bar Council of India rules before launch.
 */
export const siteConfig = {
  advocateName: "Archana Kushwaha",
  advocateNameHi: "अर्चना कुश्वाहा",
  barCouncil: "Bihar State Bar Council",
  enrolmentNumber: "",
  enrolmentYear: "",
  email: "adv.archanakushwaha@gmail.com",
  phone: "+91 87095 29408",
  instagram: "https://www.instagram.com/adv.archanakushwaha",
  chamberAddress: {
    line1: "Rajan Niwas, Punaichak, Pump House",
    line2: "Near Atal Path, Patna, Bihar",
  },
  courtName: "Patna High Court",
  location: "Patna, Bihar",
  officeHours: "Consultations by prior appointment",
  mapsQuery: "Rajan Niwas Punaichak Pump House Atal Path Patna",
} as const;

export function getAdvocateDisplayName(locale: string): string {
  return locale === "hi" ? siteConfig.advocateNameHi : siteConfig.advocateName;
}
