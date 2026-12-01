import { notFound } from "next/navigation";
import { initLocale } from "@/i18n/server";

export default async function CatchAll({
  params,
}: {
  params: Promise<{ locale: string; rest: string[] }>;
}) {
  await initLocale(params);
  notFound();
}