import { getTranslations } from "next-intl/server";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <>
      <Header />
      <main id="main" className="flex-1">
        <h1 className="mx-auto max-w-3xl px-4 py-10 text-2xl font-bold">
          {t("title")}
        </h1>
      </main>
      <Footer />
    </>
  );
}
