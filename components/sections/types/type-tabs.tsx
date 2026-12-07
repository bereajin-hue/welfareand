"use client";

import { Tabs, type TabItem } from "@/components/ui/tabs";
import { typeFieldLabels } from "@/content/types";

/** T-02 A/B/C 탭 — 앵커 #a #b #c 동기화 */
export function TypeTabs({ items }: { items: TabItem[] }) {
  return <Tabs items={items} label={typeFieldLabels.tabsLabel} syncHash variant="segment" />;
}
