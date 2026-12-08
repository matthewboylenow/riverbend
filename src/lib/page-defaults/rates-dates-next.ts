/**
 * Default content for the live rates page
 * (/rates-dates-application, CMS slug rates-dates-application-next).
 *
 * Fallbacks only — the real content lives in the DB. Rows and rich-text
 * areas default to empty, and the page skips empty sections, so a freshly
 * reset block disappears from the public page instead of showing stale
 * numbers. Headings default to the wording from when this container was
 * created as the 2027 page; they are editable.
 */
import type { TuitionRow, DiscountRow, PaymentRow } from "./rates-dates";

export const RATES_NEXT_DEFAULTS = {
  hero_title: "2027 Rates, Dates & Application",
  hero_subtitle: "2027 Season",
  intro_html: "",
  intro_cta_label: "Apply Now",
  intro_cta_href:
    "https://riverbend.campintouch.com/ui/forms/application/camper/App#ApplicationSeason",
  cta_heading: "Ready to Join Camp Riverbend?",
  cta_primary_label: "Apply Now",
  cta_primary_href:
    "https://riverbend.campintouch.com/ui/forms/application/camper/App#ApplicationSeason",
  cta_secondary_label: "Request Information",
  cta_secondary_href: "https://riverbend.campintouch.com/v2/family/inquiryForm.aspx",
  tuition_heading: "2027 Tuition Rates",
  tuition_note: "",
  tuition_rows: [] as TuitionRow[],
  tuition_extras_html: "",
  discounts_heading: "2027 Discounts",
  discounts: [] as DiscountRow[],
  payment_heading: "2027 Payment Schedule",
  payment_schedule: [] as PaymentRow[],
  payment_extras_html: "",
  policies_heading: "Policies",
  policies_body_html: "",
};
