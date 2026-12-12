import { notFound } from "next/navigation";
import { ADMIN_CONFIG } from "@/config/admin";
import CareersAdminClient from "@/components/admin/CareersAdminClient";

export const metadata = {
  title: "Atelier Recruiter Console | ANRIKA DIGITAL INNOVATION",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function CareersAdminRoute({
  params,
}: {
  params: Promise<{ adminSlug: string }>;
}) {
  const { adminSlug } = await params;

  // Enforce private slug protection: 404 for any unauthorized or guessed slug
  if (adminSlug !== ADMIN_CONFIG.slug) {
    notFound();
  }

  return <CareersAdminClient adminSlug={adminSlug} />;
}
