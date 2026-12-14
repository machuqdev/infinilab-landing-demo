'use client';

import React from 'react';
import { useLocale } from 'next-intl';

export interface SectionContent {
  heading?: string;
  items: string[];
}

const HEADING_TRANSLATIONS: Record<string, { vi: string; en: string }> = {
  'trach nhiem cong viec': { vi: 'Trách Nhiệm Công Việc', en: 'Key Responsibilities' },
  'yeu cau bat buoc': { vi: 'Yêu Cầu Bắt Buộc', en: 'Must-Have Requirements' },
  'uu tien & diem cong': { vi: 'Ưu Tiên & Điểm Cộng', en: 'Nice-to-Have & Bonus' },
  'uu tien va diem cong': { vi: 'Ưu Tiên & Điểm Cộng', en: 'Nice-to-Have & Bonus' },
  'kien thuc chuyen mon': { vi: 'Kiến Thức Chuyên Môn', en: 'Technical Knowledge' },
  've cong ty': { vi: 'Về Công Ty', en: 'About The Company' },
  'thong tin bo sung': { vi: 'Thông Tin Bổ Sung', en: 'Additional Information' },
  'quyen loi': { vi: 'Quyền Lợi', en: 'Benefits & Perks' },
  'quyen loi & dai ngo': { vi: 'Quyền Lợi & Đãi Ngộ', en: 'Benefits & Perks' },
  'mo ta cong viec': { vi: 'Mô Tả Công Việc', en: 'Job Description' },
  'yeu cau cong viec': { vi: 'Yêu Cầu Công Việc', en: 'Job Requirements' },
  'key responsibilities': { vi: 'Trách Nhiệm Công Việc', en: 'Key Responsibilities' },
  'responsibilities': { vi: 'Trách Nhiệm Công Việc', en: 'Responsibilities' },
  'must-have requirements': { vi: 'Yêu Cầu Bắt Buộc', en: 'Must-Have Requirements' },
  'requirements': { vi: 'Yêu Cầu Ứng Viên', en: 'Requirements' },
  'nice-to-have': { vi: 'Ưu Tiên & Điểm Cộng', en: 'Nice-to-Have' },
  'benefits': { vi: 'Quyền Lợi Được Hưởng', en: 'Benefits & Perks' },
  'about company': { vi: 'Về Công Ty', en: 'About Company' },
};

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .replace(/[:：]/g, '')
    .trim();
}

export function translateHeading(heading: string | undefined, locale: string): string | undefined {
  if (!heading) return undefined;
  const key = normalizeText(heading);
  const match = HEADING_TRANSLATIONS[key];
  if (match) {
    return locale === 'en' ? match.en : match.vi;
  }
  return heading;
}

/**
 * Parses markdown-like text (with headings like ### or **heading:** or Section Names ending in :)
 * into structured sections and clean bullet points without raw markdown tokens.
 */
export function parseJobContent(text?: string): SectionContent[] {
  if (!text || !text.trim()) return [];

  const rawLines = text.split(/\r?\n/);
  const sections: SectionContent[] = [];
  let currentHeading: string | undefined = undefined;
  let currentItems: string[] = [];

  const pushSection = () => {
    if (currentItems.length > 0 || currentHeading !== undefined) {
      sections.push({
        heading: currentHeading,
        items: [...currentItems],
      });
      currentItems = [];
    }
  };

  for (const rawLine of rawLines) {
    const line = rawLine.trim();
    if (!line) continue;

    // 1. Check if line is a markdown heading (e.g. ### Heading or - ### Heading or • ## Heading)
    const headingMatch = line.match(/^[-*•\s]*#{1,6}\s*(.+)$/);
    if (headingMatch) {
      pushSection();
      currentHeading = headingMatch[1].replace(/[:：]\s*$/, '').trim();
      continue;
    }

    // 2. Check if line is a bold heading alone like **Yêu cầu:** or **Trách nhiệm**
    const boldHeadingMatch = line.match(/^[-*•\s]*\*\*([^*]+)\*\*[:：]?$/);
    if (boldHeadingMatch) {
      pushSection();
      currentHeading = boldHeadingMatch[1].trim();
      continue;
    }

    // 3. Check if line is a standalone section heading ending with colon (Vietnamese or English)
    const plainHeadingMatch = line.match(/^([A-ZÀ-Ỹa-zà-ỹ0-9\s&/]{3,50})[:：]$/);
    const isBulletLine = /^[-*•\d]/.test(line);
    if (plainHeadingMatch && !isBulletLine && !line.includes('http')) {
      pushSection();
      currentHeading = plainHeadingMatch[1].trim();
      continue;
    }

    // Clean leading bullet symbols (-, *, •, or numbered like 1., 2.) and any residual markdown hashes
    let cleanItem = line
      .replace(/^[\s•\-\*]+/, '')
      .replace(/^#{1,6}\s*/, '')
      .replace(/^\d+[\.\)]\s+/, '')
      .trim();

    // Remove any accidental '### ' inside the item
    cleanItem = cleanItem.replace(/#{2,6}\s*/g, '').trim();

    if (cleanItem) {
      currentItems.push(cleanItem);
    }
  }

  pushSection();

  return sections;
}

/**
 * Render structured job sections with clean typography (no raw ### or markdown artifacts),
 * with bilingual support for subheadings based on the current locale.
 */
export function JobContentRenderer({
  text,
  className = '',
}: {
  text?: string;
  className?: string;
}) {
  const locale = useLocale();
  const sections = parseJobContent(text);

  if (sections.length === 0) {
    return (
      <div className={`text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line ${className}`}>
        {text}
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {sections.map((sec, secIdx) => {
        const displayedHeading = translateHeading(sec.heading, locale);
        return (
          <div key={secIdx} className="space-y-2">
            {displayedHeading && (
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2 mt-3 first:mt-0">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0052CC]" />
                <span>{displayedHeading}</span>
              </h4>
            )}
            {sec.items.length > 0 && (
              <ul className="space-y-1.5 pl-1 sm:pl-2">
                {sec.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <span className="text-slate-400 font-bold mt-0.5 shrink-0">•</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
