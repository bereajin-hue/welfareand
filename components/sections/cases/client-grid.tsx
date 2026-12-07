import Image from "next/image";
import { clientDisplay, clients } from "@/content/cases";
import { Building2 } from "lucide-react";

/** C-02 고객사 그리드 — logoApproved:true 인 것만 실제 로고, 나머지는 업종 텍스트 카드 */
export function ClientGrid() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
      {clients.map((c, i) => (
        <li
          key={`${c.industry}-${i}`}
          className="flex min-h-28 flex-col items-center justify-center gap-2 rounded-card bg-white p-4 text-center ring-1 ring-ink-200"
        >
          {c.logoApproved && c.logoSrc ? (
            <Image
              src={c.logoSrc}
              alt={c.name}
              width={160}
              height={56}
              className="h-12 w-auto object-contain"
            />
          ) : (
            <>
              <Building2 aria-hidden="true" size={22} className="text-brand-500" />
              <span className="font-semibold text-ink-900">{c.industry}</span>
              <span className="text-caption text-ink-600">{clientDisplay.placeholder}</span>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
