"use client";

import SolutionPageShell from "@/components/sections/SolutionPageShell";
import { useTranslations } from "next-intl";

export default function BlockchainPage() {
  const t = useTranslations("solutions.pages.blockchain");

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
        {
          title: t("features.item5.title"),
          description: t("features.item5.description"),
        },
      ]}
      images={[
        "/images/photos/1639762681485-074b7f938ba0.jpg",
        "/images/photos/1522071820081-009f0129c71c.jpg",
      ]}
      projectsSectionTitle={t("projectsSectionTitle")}
      projects={[
        {
          number: "01",
          label: t("projects.karat.label"),
          name: t("projects.karat.name"),
          description: t("projects.karat.description"),
          image: "/projects/24karat.png",
        },
        {
          number: "02",
          label: t("projects.hectagon.label"),
          name: t("projects.hectagon.name"),
          description: t("projects.hectagon.description"),
          image: "/projects/hectagon.png",
        },
        {
          number: "03",
          label: t("projects.tigertribe.label"),
          name: t("projects.tigertribe.name"),
          description: t("projects.tigertribe.description"),
          image: "/projects/tigertribe.png",
        },
      ]}
    />
  );
}
