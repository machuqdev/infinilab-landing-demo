"use client";

import SolutionPageShell from "@/components/sections/SolutionPageShell";
import { useTranslations } from "next-intl";

export default function AIAutomationPage() {
  const t = useTranslations("solutions.pages.aiAutomation");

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
      images={[
        "/images/photos/1677442136019-21780ecad995.jpg",
        "/images/photos/1620712943543-bcc4688e7485.jpg",
      ]}
      checklistItems={[
        {
          title: t("checklist.item1.title"),
          description: t("checklist.item1.description"),
        },
        {
          title: t("checklist.item2.title"),
          description: t("checklist.item2.description"),
        },
        {
          title: t("checklist.item3.title"),
          description: t("checklist.item3.description"),
        },
        {
          title: t("checklist.item4.title"),
          description: t("checklist.item4.description"),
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
      projectsSectionTitle={t("projectsSectionTitle")}
      projects={[
        {
          number: "01",
          label: t("projects.infinillm.label"),
          name: t("projects.infinillm.name"),
          description: t("projects.infinillm.description"),
          image: "/projects/infinillm.png",
        },
        {
          number: "02",
          label: t("projects.owlyCrm.label"),
          name: t("projects.owlyCrm.name"),
          description: t("projects.owlyCrm.description"),
          image: "/projects/owly_crm.png",
        },
        {
          number: "03",
          label: t("projects.aural.label"),
          name: t("projects.aural.name"),
          description: t("projects.aural.description"),
          image: "/projects/aural.png",
        },
      ]}
    />
  );
}
