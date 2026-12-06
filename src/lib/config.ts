/**
 * Clickwise Studio site configuration.
 */
export const SITE_CONFIG = {
  brandName: "clickwise.",
  contactCtaLabel: "Start a project",
  navCtaLabel: "Let's talk",
  contactHref: process.env.NEXT_PUBLIC_CONTACT_URL || "/contact",
  contactEmail: "bikikalitaxtra@gmail.com",
  contactPhoneDisplay: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  externalProjectTargetConfigured: Boolean(process.env.NEXT_PUBLIC_CONTACT_URL),
} as const;
