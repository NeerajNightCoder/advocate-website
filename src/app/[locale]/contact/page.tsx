import { getTranslations, setRequestLocale } from "next-intl/server";
import { MotionPageHeader, MotionSection } from "@/components/motion/motion-section";
import { ScrollParallaxFrame } from "@/components/motion/scroll-parallax-frame";
import { SiteImage } from "@/components/ui/site-image";
import { Section } from "@/components/ui/section";
import { getAdvocateDisplayName, siteConfig } from "@/lib/site-config";
import { ContactForm } from "./contact-form";

type ContactPageProps = PageProps<"/[locale]/contact">;

export async function generateMetadata({ params }: ContactPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: t("title") };
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const images = await getTranslations("images");
  const advocateName = getAdvocateDisplayName(locale);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    siteConfig.mapsQuery,
  )}`;

  const rows = [
    { label: t("nameLabel"), value: advocateName, large: true },
    {
      label: t("designationLabel"),
      value: `Advocate, ${siteConfig.courtName}`,
    },
    {
      label: t("addressLabel"),
      value: `${siteConfig.chamberAddress.line1}\n${siteConfig.chamberAddress.line2}`,
    },
    { label: t("emailLabel"), value: siteConfig.email, mail: true },
    {
      label: t("instagramLabel"),
      value: siteConfig.instagram,
      instagram: true,
    },
    { label: t("hoursLabel"), value: siteConfig.officeHours },
  ];

  return (
    <>
      <Section className="pb-4 pt-12 md:pt-16">
        <MotionPageHeader title={t("title")} intro={t("intro")} centered />
        <ScrollParallaxFrame className="mx-auto mt-10 aspect-[16/9] max-w-4xl rounded-3xl bg-apple-muted ring-1 ring-black/5">
          <SiteImage
            imageKey="contactIllustration"
            alt={images("contactIllustration")}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </ScrollParallaxFrame>
      </Section>

      <MotionSection tone="muted">
        <dl className="grid gap-3 md:grid-cols-2">
          {rows.map((row) => (
            <div
              key={row.label}
              className="rounded-2xl bg-apple-bg p-6 ring-1 ring-black/5"
            >
              <dt className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
                {row.label}
              </dt>
              <dd
                className={`mt-2 whitespace-pre-line ${
                  row.large
                    ? "text-[21px] font-semibold tracking-tight text-apple-label"
                    : "text-[15px] leading-relaxed text-apple-secondary"
                }`}
              >
                {"mail" in row && row.mail ? (
                  <a href={`mailto:${siteConfig.email}`} className="text-apple-link">
                    {row.value}
                  </a>
                ) : "instagram" in row && row.instagram ? (
                  <a
                    href={siteConfig.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-apple-link"
                  >
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </MotionSection>

      <MotionSection revealDelay={0.05}>
        <div className="mx-auto max-w-2xl rounded-3xl bg-apple-bg p-6 ring-1 ring-black/5 md:p-10">
          <h2 className="apple-subhead text-center">{t("form.heading")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-[15px] leading-relaxed text-apple-secondary">
            {t("form.intro")}
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </MotionSection>

      <MotionSection tone="muted" revealDelay={0.06}>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <ScrollParallaxFrame className="mx-auto aspect-square w-full max-w-md rounded-3xl bg-apple-muted ring-1 ring-black/5">
            <SiteImage
              imageKey="contactHighCourt"
              alt={images("contactHighCourt")}
              fill
              sizes="(max-width: 768px) 100vw, 448px"
            />
          </ScrollParallaxFrame>
          <div className="text-center md:text-left">
            <h2 className="apple-subhead">{t("mapHeading")}</h2>
            <p className="mt-3 max-w-2xl text-[15px] text-apple-secondary">
              {t("mapNote")}
            </p>
            <p className="mt-8">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[17px] text-apple-link hover:underline"
              >
                {t("mapLink")}
              </a>
            </p>
          </div>
        </div>
      </MotionSection>

      <MotionSection revealDelay={0.08}>
        <p className="mx-auto max-w-3xl text-center text-[13px] leading-relaxed text-apple-tertiary">
          {t("formNotice")}
        </p>
      </MotionSection>
    </>
  );
}
