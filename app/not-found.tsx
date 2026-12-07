import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import NotFound from "./(marketing)/not-found";

/** 전역 404 (라우트 그룹 밖 경로 포함) */
export default function GlobalNotFound() {
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <NotFound />
      </main>
      <Footer />
    </>
  );
}
