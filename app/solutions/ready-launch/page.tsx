"use client";

import SolutionPageShell from "@/components/sections/SolutionPageShell";
import { useTranslations } from "next-intl";

export default function ReadyLaunchSolutionPage() {
  const t = useTranslations("solutions.pages.readyLaunch");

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
        "/images/photos/1551288049-bebda4e38f71.jpg",
        "/images/photos/1522071820081-009f0129c71c.jpg",
      ]}
    />
  );
}

