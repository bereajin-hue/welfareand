import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { Button, ButtonLink } from "@/components/ui/button";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Mark } from "@/components/ui/mark";
import { Card } from "@/components/ui/card";
import { StatNumber } from "@/components/ui/stat-number";
import { Tabs } from "@/components/ui/tabs";
import { Accordion } from "@/components/ui/accordion";
import { CheckList } from "@/components/ui/check-list";
import { DeviceMockup } from "@/components/ui/device-mockup";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { IconCircle } from "@/components/ui/icon-circle";
import { Logo } from "@/components/layout/logo";
import { BrochureButton } from "@/components/forms/brochure-button";

/* 개발용 스타일 가이드 — 배포 시 noindex, robots.txt에서도 차단. 샘플 문구는 UI 확인용 더미 */
export const metadata: Metadata = {
  title: "UI 스타일 가이드",
  robots: { index: false, follow: false },
};

const colors = [
  "bg-brand-50",
  "bg-brand-100",
  "bg-brand-500",
  "bg-brand-600",
  "bg-brand-700",
  "bg-ink-900",
  "bg-ink-700",
  "bg-ink-600",
  "bg-ink-500",
  "bg-ink-300",
  "bg-ink-200",
  "bg-surface-muted",
  "bg-accent-red",
  "bg-soon-50",
  "bg-soon-500",
  "bg-kakao",
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-ink-200 py-10">
      <h2 className="mb-6 font-mono text-h3">{title}</h2>
      {children}
    </div>
  );
}

export default function UiGuidePage() {
  return (
    <main id="main" className="flex-1">
      <Container className="py-12">
        <Logo />
        <h1 className="mt-6 text-h1">Design System</h1>

        <Block title="Colors">
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
            {colors.map((c) => (
              <div key={c}>
                <div className={`h-14 rounded-button ring-1 ring-ink-200 ${c}`} />
                <p className="mt-1 text-caption">{c.replace("bg-", "")}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Typography">
          <p className="text-display">Display 72</p>
          <p className="text-h1">Heading 1 · 56</p>
          <p className="text-h2">Heading 2 · 40</p>
          <p className="text-h3">Heading 3 · 24</p>
          <p className="text-body-lg">Body large 18 — 본문 리드 문단</p>
          <p className="text-body">Body 16 — 본문</p>
          <p className="text-caption text-ink-600">Caption 13 — 출처, 각주</p>
          <p className="text-stat text-brand-600">
            <StatNumber value={93} unit="%" />
          </p>
          <p className="mt-4 text-h2">
            <Mark>하이라이트 마커</Mark> 컴포넌트
          </p>
        </Block>

        <Block title="Button">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
            <Button disabled>Disabled</Button>
            <ButtonLink href="/contact">Link</ButtonLink>
            <BrochureButton location="dev_ui" />
          </div>
          <div className="mt-4 flex gap-3 rounded-card bg-brand-600 p-6">
            <Button variant="white">White</Button>
            <Button variant="outlineWhite">Outline white</Button>
          </div>
        </Block>

        <Block title="Badge / IconCircle">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>default</Badge>
            <StatusBadge status="soon" />
            <StatusBadge status="dev" />
            <Badge variant="hashtag">해시태그</Badge>
            <Badge variant="solid">Type A</Badge>
            <IconCircle name="gift" size="sm" />
            <IconCircle name="gift" />
            <IconCircle name="gift" size="lg" />
            <IconCircle name="gift" tone="soft" />
          </div>
        </Block>

        <Block title="Card / CheckList">
          <div className="grid gap-4 md:grid-cols-4">
            <Card>white</Card>
            <Card tone="muted">muted</Card>
            <Card tone="tint">tint</Card>
            <Card tone="outline">
              <CheckList
                items={[
                  "체크 항목",
                  { label: "예정 항목", status: "soon" },
                  { label: "개발 항목", status: "dev" },
                ]}
                dense
              />
            </Card>
          </div>
        </Block>

        <Block title="SectionHeader">
          <SectionHeader
            intro={{
              number: "01",
              eyebrow: "Eyebrow",
              title: ["섹션 ", { text: "타이틀", highlight: true }],
              lead: "리드 문단",
            }}
          />
        </Block>

        <Block title="Tabs / Accordion">
          <Tabs
            label="샘플 탭"
            items={[
              { id: "one", label: "Tab 1", content: <p>패널 1</p> },
              { id: "two", label: "Tab 2", content: <p>패널 2</p> },
            ]}
          />
          <Tabs
            className="mt-6"
            variant="segment"
            label="세그먼트 탭"
            items={[
              { id: "x", label: "임직원용", content: <p>세그먼트 1</p> },
              { id: "y", label: "관리자용", content: <p>세그먼트 2</p> },
            ]}
          />
          <Accordion
            className="mt-6"
            items={[
              { id: "q1", title: "아코디언 1", content: <p>내용 1</p> },
              { id: "q2", title: "아코디언 2", content: <p>내용 2</p> },
            ]}
          />
        </Block>

        <Block title="DeviceMockup / ImagePlaceholder">
          <div className="grid items-end gap-8 md:grid-cols-3">
            <DeviceMockup laptopLabel="노트북" phoneLabel="폰" />
            <DeviceMockup variant="phone" phoneLabel="폰 단독" className="max-w-48" />
            <ImagePlaceholder label="이미지 라벨" />
          </div>
        </Block>
      </Container>
      <Section tone="tint" spacing="compact">
        <p className="text-center">Section tone=tint</p>
      </Section>
    </main>
  );
}
