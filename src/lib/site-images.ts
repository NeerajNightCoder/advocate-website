export type SiteImageKey =
  | "hero"
  | "profilePortrait"
  | "profileSectionPortrait"
  | "location"
  | "practiceLibrary"
  | "practiceConstitutional"
  | "practiceCivil"
  | "practiceCriminal"
  | "practiceVigilanceCyber"
  | "contactOffice"
  | "womenConversation"
  | "womenProfessional"
  | "womenPortrait"
  | "forWomenIllustration"
  | "forWomenDesk"
  | "forWomenMatters"
  | "contactIllustration"
  | "contactHighCourt"
  | "internshipIllustration";

export const siteImages: Record<
  SiteImageKey,
  { src: string; width: number; height: number }
> = {
  hero: {
    src: "/images/hero-patna-high-court-front.jpg",
    width: 1600,
    height: 932,
  },
  profilePortrait: {
    src: "/images/profile-page-portrait.jpg",
    width: 945,
    height: 1205,
  },
  profileSectionPortrait: {
    src: "/images/profile-home-portrait.jpg",
    width: 900,
    height: 1200,
  },
  location: {
    src: "/images/location-patna-high-court.jpg",
    width: 1280,
    height: 717,
  },
  practiceLibrary: {
    src: "/images/practice-library.jpg",
    width: 1200,
    height: 900,
  },
  practiceConstitutional: {
    src: "/images/practice-constitutional.jpg",
    width: 1200,
    height: 900,
  },
  practiceCivil: {
    src: "/images/practice-civil.jpg",
    width: 1200,
    height: 900,
  },
  practiceCriminal: {
    src: "/images/practice-criminal.jpg",
    width: 1200,
    height: 900,
  },
  practiceVigilanceCyber: {
    src: "/images/practice-vigilance-cyber.jpg",
    width: 1152,
    height: 864,
  },
  contactOffice: {
    src: "/images/contact-office.jpg",
    width: 1920,
    height: 1080,
  },
  womenConversation: {
    src: "/images/women-conversation.jpg",
    width: 1200,
    height: 800,
  },
  womenProfessional: {
    src: "/images/women-professional.jpg",
    width: 1200,
    height: 800,
  },
  womenPortrait: {
    src: "/images/women-portrait.jpg",
    width: 1200,
    height: 800,
  },
  forWomenIllustration: {
    src: "/images/for-women-illustration.jpg",
    width: 1920,
    height: 1080,
  },
  forWomenDesk: {
    src: "/images/for-women-desk.jpg",
    width: 1200,
    height: 900,
  },
  forWomenMatters: {
    src: "/images/for-women-matters.jpg",
    width: 1920,
    height: 1080,
  },
  contactIllustration: {
    src: "/images/contact-illustration.jpg",
    width: 1920,
    height: 1080,
  },
  contactHighCourt: {
    src: "/images/contact-high-court.jpg",
    width: 1200,
    height: 1600,
  },
  internshipIllustration: {
    src: "/images/internship-illustration.jpg",
    width: 1920,
    height: 1080,
  },
};

export const practiceAreaKeys = [
  "criminal",
  "vigilanceCyber",
  "matrimonial",
  "civil",
  "service",
  "constitutional",
] as const;

export type PracticeAreaKey = (typeof practiceAreaKeys)[number];

export const practiceAreaImageKeys: Record<PracticeAreaKey, SiteImageKey> = {
  criminal: "practiceCriminal",
  vigilanceCyber: "practiceVigilanceCyber",
  matrimonial: "practiceCivil",
  civil: "practiceCivil",
  service: "practiceLibrary",
  constitutional: "practiceConstitutional",
};

export const practiceAreaImageAltKeys: Record<
  PracticeAreaKey,
  | "practiceConstitutional"
  | "practiceCivil"
  | "practiceCriminal"
  | "practiceVigilanceCyber"
  | "practiceLibrary"
> = {
  criminal: "practiceCriminal",
  vigilanceCyber: "practiceVigilanceCyber",
  matrimonial: "practiceCivil",
  civil: "practiceCivil",
  service: "practiceLibrary",
  constitutional: "practiceConstitutional",
};
