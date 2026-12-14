"use client";

import SolutionPageShell from "@/components/sections/SolutionPageShell";
import { useTranslations } from "next-intl";

export default function StartupInnovationHubPage() {
  const t = useTranslations("solutions.pages.startupHub");

  return (
    <SolutionPageShell
      title={t("title")}
      description={t("description")}
      benefitsTitle={t("benefitsTitle")}
      benefitsDescription={t("benefitsDescription")}
      benefitsItems={[
        {
          title: t("benefits.item1.title"),
          description: t("benefits.item1.description"),
        },
        {
          title: t("benefits.item2.title"),
          description: t("benefits.item2.description"),
        },
        {
          title: t("benefits.item3.title"),
          description: t("benefits.item3.description"),
        },
        {
          title: t("benefits.item4.title"),
          description: t("benefits.item4.description"),
        },
      ]}
      midSectionTitle={t("midSectionTitle")}
      midSectionDescription={t("midSectionDescription")}
      featuresTitle={t("featuresTitle")}
      featuresDescription={t("featuresDescription")}
      featuresItems={[
        {
          title: t("features.item1.title"),
          description: t("features.item1.description"),
        },
        {
          title: t("features.item2.title"),
          description: t("features.item2.description"),
        },
        {
          title: t("features.item3.title"),
          description: t("features.item3.description"),
        },
        {
          title: t("features.item4.title"),
          description: t("features.item4.description"),
        },
      ]}
      images={[
        "/images/photos/1521737604893-d14cc237f11d.jpg",
        "/images/photos/z7663257878856_e1788c1aa00263617f890ce9b58242a8.jpg",
      ]}
    />
  );
}

