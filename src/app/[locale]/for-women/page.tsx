import { getTranslations, setRequestLocale } from "next-intl/server";
import { MotionSection } from "@/components/motion/motion-section";
import { ScrollParallaxFrame } from "@/components/motion/scroll-parallax-frame";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { ButtonLink } from "@/components/ui/button-link";
import { SiteImage } from "@/components/ui/site-image";
import { Section } from "@/components/ui/section";

type ForWomenPageProps = PageProps<"/[locale]/for-women">;

type ForWomenItem = { title: string; body: string };

export async function generateMetadata({ params }: ForWomenPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "forWomen" });
  return { title: t("title") };
}

export default async function ForWomenPage({ params }: ForWomenPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("forWomen");
  const images = await getTranslations("images");
  const services = t.raw("services") as ForWomenItem[];
  const matters = t.raw("matters") as ForWomenItem[];

  return (
    <>
      <Section className="pb-4 pt-12 md:pt-16">
        <ScrollReveal>
          <header className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium text-apple-secondary md:text-base">
              {t("tagline")}
            </p>
            <h1 className="mt-2 apple-headline md:text-6xl">{t("title")}</h1>
            <p className="mt-5 apple-body">{t("intro")}</p>
          </header>
        </ScrollReveal>
        <ScrollParallaxFrame className="mx-auto mt-10 aspect-[16/9] max-w-4xl rounded-3xl bg-apple-bg ring-1 ring-black/5">
          <SiteImage
            imageKey="forWomenIllustration"
            alt={images("forWomenIllustration")}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </ScrollParallaxFrame>
      </Section>

      <MotionSection tone="muted">
        <h2 className="apple-subhead">{t("servicesHeading")}</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <li
              key={service.title}
              className="rounded-2xl bg-apple-bg p-6 ring-1 ring-black/5 md:p-7"
            >
              <p className="text-xs font-medium tabular-nums text-apple-tertiary">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-[19px] font-semibold tracking-tight text-apple-label">
                {service.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-apple-secondary">
                {service.body}
              </p>
            </li>
          ))}
        </ul>
      </MotionSection>

      <MotionSection revealDelay={0.04}>
        <ScrollParallaxFrame className="mx-auto mb-12 aspect-[16/9] max-w-4xl rounded-3xl bg-apple-muted ring-1 ring-black/5">
          <SiteImage
            imageKey="forWomenMatters"
            alt={images("forWomenMatters")}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </ScrollParallaxFrame>
        <div className="grid gap-10 md:grid-cols-[1fr_0.85fr] md:items-start md:gap-14">
          <div>
            <h2 className="apple-subhead">{t("mattersHeading")}</h2>
            <ul className="mt-6 space-y-5">
              {matters.map((matter) => (
                <li key={matter.title}>
                  <h3 className="text-[17px] font-semibold tracking-tight text-apple-label">
                    {matter.title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-apple-secondary">
                    {matter.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <ScrollParallaxFrame className="aspect-[4/3] rounded-3xl bg-apple-muted ring-1 ring-black/5">
            <SiteImage
              imageKey="forWomenDesk"
              alt={images("forWomenDesk")}
              fill
              sizes="(max-width: 768px) 100vw, 420px"
            />
          </ScrollParallaxFrame>
        </div>
      </MotionSection>

      <MotionSection tone="muted" revealDelay={0.06}>
        <div className="mx-auto max-w-2xl rounded-3xl bg-apple-bg p-8 text-center ring-1 ring-black/5 md:p-12">
          <h2 className="apple-subhead">{t("reachHeading")}</h2>
          <p className="mt-4 apple-body text-[17px] md:text-[17px]">
            {t("reachBody")}
          </p>
          <p className="mt-8">
            <ButtonLink href="/contact">{t("reachCta")}</ButtonLink>
          </p>
          <p className="mt-6 text-[13px] leading-relaxed text-apple-tertiary">
            {t("reachNote")}
          </p>
        </div>
      </MotionSection>

      <Section className="pb-16 pt-10 md:pb-20 md:pt-12">
        <div className="border-t border-apple-border pt-8">
          <h2 className="text-xs font-medium uppercase tracking-wide text-apple-tertiary">
            {t("legalHeading")}
          </h2>
          <div className="mt-4 space-y-2 text-[13px] leading-relaxed text-apple-tertiary">
            <p>{t("legalCopyright")}</p>
            <p>{t("legalTagline")}</p>
            <p>{t("legalOwnership")}</p>
            <p>{t("legalDisclaimer")}</p>
          </div>
        </div>
      </Section>
    </>
  );
}
