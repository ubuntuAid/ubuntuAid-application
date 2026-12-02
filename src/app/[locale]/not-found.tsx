import { getTranslations } from "next-intl/server";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <h1 className="mx-auto max-w-3xl px-4 py-10 text-2xl font-bold">
      {t("title")}
    </h1>
  );
}
