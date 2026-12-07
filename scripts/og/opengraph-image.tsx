// OG 이미지 원본 생성기. Cloudflare Workers는 요청 시 파일 읽기가 불가하므로 정적 PNG(public/og.png)로 배포한다.
// 재생성: 이 파일을 app/opengraph-image.tsx 로 옮겨 `pnpm build` → .next/server/app/opengraph-image.body 를 public/og.png 로 복사 → 다시 이 위치로 되돌림
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { hero } from "@/content/home";

export const alt = `${site.name} - ${site.slogan}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** OG 이미지: 브랜드 블루 배경 + 슬로건 */
export default async function OgImage() {
  const [extraBold, semiBold] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Pretendard-ExtraBold.woff")),
    readFile(join(process.cwd(), "assets/fonts/Pretendard-SemiBold.woff")),
  ]);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#2f5bcc",
        color: "#ffffff",
        fontFamily: "Pretendard",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: -120,
          bottom: -160,
          width: 560,
          height: 560,
          borderTopLeftRadius: 200,
          background: "#3f6fe5",
        }}
      />
      <div
        style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36, fontWeight: 800 }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 26,
            background: "#ffffff",
            color: "#2f5bcc",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          +
        </div>
        {site.name}
        <span style={{ fontSize: 24, fontWeight: 600, opacity: 0.85, marginLeft: 8 }}>
          {site.nameEn}
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.2, letterSpacing: -2 }}>
          {site.slogan}
        </div>
        <div style={{ marginTop: 28, fontSize: 36, fontWeight: 600, opacity: 0.92 }}>
          {site.ogTagline}
        </div>
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        {hero.chips.map((c) => (
          <div
            key={c}
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.16)",
              fontSize: 26,
              fontWeight: 600,
            }}
          >
            {c}
          </div>
        ))}
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Pretendard", data: extraBold, weight: 800, style: "normal" },
        { name: "Pretendard", data: semiBold, weight: 600, style: "normal" },
      ],
    },
  );
}
