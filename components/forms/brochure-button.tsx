"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Download } from "lucide-react";
import { brochure } from "@/content/forms";
import { site } from "@/content/site";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/button";

const BrochureDialog = dynamic(() => import("./brochure-dialog"), { ssr: false });

/** 서비스 소개서 요청 버튼 — 모달(폼)은 클릭 시 로드 */
export function BrochureButton({
  location,
  label = brochure.trigger,
  variant = "secondary",
  size = "md",
  className,
  withIcon = true,
}: {
  location: string;
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  withIcon?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        variant={variant}
        size={size}
        className={className}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        track={{ location, label: site.brochureCta.track }}
      >
        {withIcon && <Download aria-hidden="true" size={18} />}
        {label}
      </Button>
      {open && <BrochureDialog location={location} onClose={() => setOpen(false)} />}
    </>
  );
}
