/**
 * Professional information for the advocate.
 * Review all fields against applicable Bar Council of India rules before launch.
 */
export const siteConfig = {
  advocateName: "Archana Kushwaha",
  advocateNameHi: "अर्चना कुश्वाहा",
  barCouncil: "Bar Council of India and Bihar State Bar Council",
  enrolmentNumber: "",
  enrolmentYear: "",
  email: "adv.archanakushwaha@gmail.com",
  instagram: "https://www.instagram.com/adv.archanakushwaha",
  chamberAddress: {
    line1: "Boring Road",
    line2: "Patna, Bihar",
  },
  courtName: "Patna High Court",
  location: "Patna, Bihar",
  officeHours: "Consultations by prior appointment",
  mapsQuery: "Boring Road Patna Bihar",
} as const;

export function getAdvocateDisplayName(locale: string): string {
  return locale === "hi" ? siteConfig.advocateNameHi : siteConfig.advocateName;
}
