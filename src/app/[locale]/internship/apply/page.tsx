import { getTranslations, setRequestLocale } from "next-intl/server";
import { MotionPageHeader, MotionSection } from "@/components/motion/motion-section";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { InternshipForm } from "./internship-form";

type InternshipApplyPageProps = PageProps<"/[locale]/internship/apply">;

export async function generateMetadata({ params }: InternshipApplyPageProps) {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "internshipApplication",
  });
  return { title: t("title") };
}

export default async function InternshipApplyPage({
  params,
}: InternshipApplyPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("internshipApplication");

  return (
    <>
      <Section className="pb-4 pt-12 md:pt-16">
        <MotionPageHeader title={t("title")} intro={t("intro")} centered />
      </Section>

      <MotionSection tone="muted">
        <div className="mx-auto max-w-2xl rounded-3xl bg-apple-bg p-6 ring-1 ring-black/5 md:p-10">
          <InternshipForm />
        </div>
        <p className="mt-8 text-center">
          <TextLink href="/internship">{t("backLink")}</TextLink>
        </p>
      </MotionSection>
    </>
  );
}
