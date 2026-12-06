/**
 * Clickwise Studio site configuration.
 *
 * NOTE: Contact destination (CONTACT_HREF) was not provided in the reference brief.
 * Update NEXT_PUBLIC_CONTACT_URL or CONTACT_HREF below before production launch.
 */
export const SITE_CONFIG = {
  brandName: "clickwise.",
  contactCtaLabel: "Start a project",
  navCtaLabel: "Let's talk",
  /**
   * Configurable contact destination.
   * Defaults to "#contact" (or NEXT_PUBLIC_CONTACT_URL when configured),
   * and exposes mailto configuration cleanly without inventing fake agency addresses.
   */
  contactHref: process.env.NEXT_PUBLIC_CONTACT_URL || "#contact",
  externalProjectTargetConfigured: Boolean(process.env.NEXT_PUBLIC_CONTACT_URL),
} as const;
