import { userSystemBlocks } from "@/content/system";
import { cn } from "@/lib/utils";
import { IconCircle } from "@/components/ui/icon-circle";
import { CheckList } from "@/components/ui/check-list";
import { DeviceMockup } from "@/components/ui/device-mockup";
import { Rich } from "@/components/ui/rich";

/** Y-02 사용자 시스템 6개 블록 — 스크린샷 + Check 리스트 (지그재그) */
export function UserSystem() {
  return (
    <ul className="space-y-16 lg:space-y-24">
      {userSystemBlocks.map((b, i) => (
        <li key={b.title} className="grid items-center gap-8 md:grid-cols-2 lg:gap-16">
          <div className={cn(i % 2 === 1 && "md:order-2")}>
            <IconCircle name={b.icon} />
            <h3 className="mt-4 text-h2">{b.title}</h3>
            {b.description && (
              <p className="mt-3 text-body-lg">
                <Rich value={b.description} />
              </p>
            )}
            {b.points && <CheckList items={b.points} className="mt-5" />}
          </div>
          <div className="rounded-block bg-brand-50 px-6 py-10">
            <DeviceMockup variant="phone" phoneLabel={b.image} className="mx-auto max-w-48" />
          </div>
        </li>
      ))}
    </ul>
  );
}
