import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/why",
  "/service",
  "/types",
  "/system",
  "/cases",
  "/process",
  "/contact",
  "/contact/thanks",
  "/partner",
  "/privacy",
  "/terms",
];

test.describe("페이지 응답", () => {
  for (const path of pages) {
    test(`${path} 200 · h1 1개 · 가로 스크롤 없음 · 콘솔 에러 없음`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(String(e)));
      page.on("console", (m) => {
        if (m.type() === "error" && !m.text().includes("Failed to load resource"))
          errors.push(m.text());
      });
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  }

  test("없는 경로는 404", async ({ page }) => {
    const res = await page.goto("/no-such-page");
    expect(res?.status()).toBe(404);
  });

  test("sitemap / robots / OG", async ({ request }) => {
    expect((await request.get("/sitemap.xml")).status()).toBe(200);
    expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap");
    const html = await (await request.get("/")).text();
    const ogUrl = html.match(/property="og:image" content="([^"]+)"/)?.[1];
    expect(ogUrl).toBeTruthy();
    const og = await request.get(new URL(ogUrl!).pathname + new URL(ogUrl!).search);
    expect(og.status()).toBe(200);
    expect(og.headers()["content-type"]).toContain("image/png");
  });
});

test.describe("전환 동선", () => {
  test("상담 폼: 필수값 검증 메시지 표시", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "무료 구축 상담 신청" }).click();
    await expect(page.getByText("필수 입력 항목입니다.").first()).toBeVisible();
    await expect(page.getByText("개인정보 수집·이용에 동의해 주세요.")).toBeVisible();
    await expect(page).toHaveURL(/\/contact$/);
  });

  test("상담 폼: ?type=b 프리필", async ({ page }) => {
    await page.goto("/contact?type=b");
    await expect(page.getByRole("radio", { name: "협력사몰" })).toBeChecked();
  });

  test("상담 폼: 제출 성공 → /contact/thanks (API 모킹)", async ({ page }) => {
    let body: Record<string, unknown> | null = null;
    await page.route("**/api/inquiry", async (route) => {
      body = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
    });
    await page.goto("/contact?type=a");
    await page.getByRole("textbox", { name: "회사(단체)명 (필수)" }).fill("테스트상사");
    await page.getByRole("textbox", { name: "담당자명 (필수)" }).fill("홍길동");
    await page.getByRole("textbox", { name: "연락처 (필수)" }).fill("010-1234-5678");
    await page.getByRole("textbox", { name: "이메일 (필수)" }).fill("test@example.com");
    await page.getByRole("combobox", { name: /가입 예정 인원/ }).selectOption("11-50");
    await page.getByText("생일", { exact: true }).click();
    await page.getByRole("checkbox", { name: /\[필수\] 개인정보 수집·이용에 동의합니다/ }).check();
    await page.getByRole("button", { name: "무료 구축 상담 신청" }).click();
    await expect(page).toHaveURL(/\/contact\/thanks$/);
    expect(body).toMatchObject({
      kind: "build",
      buildType: "a",
      headcount: "11-50",
      plans: ["birthday"],
      privacy: true,
    });
  });

  test("상담 폼: 서버 오류 시 에러 메시지", async ({ page }) => {
    await page.route("**/api/inquiry", (route) =>
      route.fulfill({ status: 502, body: '{"ok":false}' }),
    );
    await page.goto("/contact?type=c");
    await page.getByRole("textbox", { name: "회사(단체)명 (필수)" }).fill("테스트");
    await page.getByRole("textbox", { name: "담당자명 (필수)" }).fill("홍길동");
    await page.getByRole("textbox", { name: "연락처 (필수)" }).fill("02-123-4567");
    await page.getByRole("textbox", { name: "이메일 (필수)" }).fill("t@example.com");
    await page.getByRole("combobox", { name: /가입 예정 인원/ }).selectOption("1-10");
    await page.getByRole("checkbox", { name: /\[필수\] 개인정보/ }).check();
    await page.getByRole("button", { name: "무료 구축 상담 신청" }).click();
    await expect(page.getByText(/신청 중 오류가 발생했습니다/)).toBeVisible();
  });

  test("타입 선택 도우미 → /contact?type= 프리필", async ({ page }) => {
    await page.goto("/types");
    await page.getByRole("button", { name: "동문회 · 지역커뮤니티 · 소모임" }).click();
    await page.getByRole("button", { name: "단체의 개인 회원" }).click();
    await page.getByRole("button", { name: "회원 결속 · 멤버십 강화" }).click();
    await page.getByRole("link", { name: "이 타입으로 무료 상담 신청" }).click();
    await expect(page).toHaveURL(/\/contact\?type=c/);
    await expect(page.getByRole("radio", { name: "멤버십몰" })).toBeChecked();
  });

  test("/types#b 해시로 탭 선택", async ({ page }) => {
    await page.goto("/types#b");
    await expect(page.getByRole("tab", { name: "Type B 협력사몰" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  test("소개서 요청 모달", async ({ page }) => {
    await page.route("**/api/inquiry", (route) =>
      route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' }),
    );
    await page.goto("/");
    await page.getByRole("button", { name: "서비스 소개서 받기" }).first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "소개서 받기" }).click();
    await expect(dialog.getByText("필수 입력 항목입니다.")).toBeVisible();
    await dialog.getByRole("textbox", { name: "이메일 (필수)" }).fill("me@example.com");
    await dialog.getByRole("checkbox").check();
    await dialog.getByRole("button", { name: "소개서 받기" }).click();
    await expect(dialog.getByText("요청이 완료되었습니다")).toBeVisible();
  });

  test("모든 페이지에 /contact 링크와 대표번호 tel: 링크", async ({ page }) => {
    for (const path of [
      "/",
      "/why",
      "/service",
      "/types",
      "/system",
      "/cases",
      "/process",
      "/partner",
    ]) {
      await page.goto(path);
      expect(await page.locator('a[href="/contact"]').count()).toBeGreaterThan(0);
      expect(await page.locator('a[href="tel:16615411"]').count()).toBeGreaterThan(0);
    }
  });
});
