import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  MotionPageHeader,
  MotionSection,
} from "@/components/motion/motion-section";
import { ScrollParallaxFrame } from "@/components/motion/scroll-parallax-frame";
import { SiteImage } from "@/components/ui/site-image";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/lib/site-config";

type InternshipPageProps = PageProps<"/[locale]/internship">;

type InternshipSection = { heading: string; body: string };

export async function generateMetadata({ params }: InternshipPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "internship" });
  return { title: t("title") };
}

export default async function InternshipPage({ params }: InternshipPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("internship");
  const images = await getTranslations("images");
  const sections = t.raw("sections") as InternshipSection[];

  const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    t("applyEmailSubject"),
  )}`;

  return (
    <>
      <Section className="pb-8 pt-12 md:pt-16">
        <MotionPageHeader title={t("title")} intro={t("intro")} centered />
        <ScrollParallaxFrame className="mx-auto mt-10 aspect-[21/9] max-w-4xl rounded-3xl bg-apple-muted ring-1 ring-black/5">
          <SiteImage
            imageKey="practiceLibrary"
            alt={images("practiceLibrary")}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </ScrollParallaxFrame>
      </Section>

      <MotionSection tone="default">
        <div className="grid gap-4 sm:grid-cols-3">
          {(
            [
              { imageKey: "contactOffice", altKey: "contactOffice" },
              { imageKey: "practiceCriminal", altKey: "practiceCriminal" },
              { imageKey: "practiceCivil", altKey: "practiceCivil" },
            ] as const
          ).map((item) => (
            <div
              key={item.imageKey}
              className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-apple-muted ring-1 ring-black/5"
            >
              <SiteImage
                imageKey={item.imageKey}
                alt={images(item.altKey)}
                fill
                sizes="(max-width: 640px) 100vw, 320px"
              />
            </div>
          ))}
        </div>
      </MotionSection>
      {sections.map((section, index) => (
        <MotionSection
          key={section.heading}
          tone={index % 2 === 0 ? "muted" : "default"}
          revealDelay={index * 0.04}
        >
          <h2 className="apple-subhead">{section.heading}</h2>
          <p className="mt-4 max-w-3xl apple-body">{section.body}</p>
        </MotionSection>
      ))}
      <MotionSection
        tone={sections.length % 2 === 0 ? "muted" : "default"}
        revealDelay={0.04}
      >
        <h2 className="apple-subhead">{t("applyHeading")}</h2>
        <p className="mt-4 max-w-3xl apple-body">{t("applyBody")}</p>
        <p className="mt-8">
          <a href={mailto} className="text-[17px] text-apple-link hover:underline">
            {t("applyCta")}
          </a>
        </p>
      </MotionSection>
      <Section className="pb-16">
        <p className="max-w-3xl text-[13px] leading-relaxed text-apple-tertiary">
          {t("note")}
        </p>
      </Section>
    </>
  );
}
