/**
 * Configuration for the Careers Admin Portal
 *
 * Customize your secret admin URL slug in your .env.local file:
 *   NEXT_PUBLIC_ADMIN_SLUG=atelier-vault
 */
export const ADMIN_CONFIG = {
  // Secret admin slug (Default: "atelier-vault").
  slug: process.env.NEXT_PUBLIC_ADMIN_SLUG || "atelier-vault",
};
