"use client";

import { Tabs } from "@/components/ui/tabs";
import { systemTabs } from "@/content/system";

/** Y-01 [임직원용] [관리자용] 토글 */
export function SystemSwitch({ user, admin }: { user: React.ReactNode; admin: React.ReactNode }) {
  return (
    <Tabs
      label={systemTabs.label}
      variant="segment"
      syncHash
      items={[
        { id: "user", label: systemTabs.user, content: user },
        { id: "admin", label: systemTabs.admin, content: admin },
      ]}
    />
  );
}
