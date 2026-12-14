"use client";

import IndustryPageShell from "@/components/sections/IndustryPageShell";
import { useTranslations } from "next-intl";

export default function BeautyWellnessIndustryPage() {
  const t = useTranslations("industries.pages.beautyWellness");

  return (
    <IndustryPageShell
      industryName={t("name")}
      heroDescription={t("heroDescription")}
      focusEyebrow={t("focusEyebrow")}
      focusParagraph={t("focusParagraph")}
      partnerSectionTitle={t("partnerSectionTitle")}
      partnerParagraphs={[t("partnerParagraph1"), t("partnerParagraph2")]}
      midSectionTitle={t("midSectionTitle")}
      midSectionParagraphLeft={t("midSectionParagraphLeft")}
      midSectionParagraphRight={t("midSectionParagraphRight")}
      checklistTitle={t("checklistTitle")}
      checklistItems={[
        t("checklist.item1"),
        t("checklist.item2"),
        t("checklist.item3"),
        t("checklist.item4"),
        t("checklist.item5"),
        t("checklist.item6"),
        t("checklist.item7"),
        t("checklist.item8"),
      ]}
      ctaTitle={t("ctaTitle")}
      ctaDescription={t("ctaDescription")}
    />
  );
}

