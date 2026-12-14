import { notFound, redirect } from "next/navigation";
import { ADMIN_CONFIG } from "@/config/admin";

export default async function AdminSlugRootRoute({
  params,
}: {
  params: Promise<{ adminSlug: string }>;
}) {
  const { adminSlug } = await params;

  if (adminSlug !== ADMIN_CONFIG.slug) {
    notFound();
  }

  redirect(`/${adminSlug}/careers`);
}
