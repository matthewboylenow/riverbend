import type { PageSchema } from "./types";
import { STAFF_LANDING_DEFAULTS as D } from "@/lib/page-defaults/staff-landing";

const VIDEO_HELP =
  "Paste a Vimeo or YouTube link, or the URL of an .mp4 file. Leave empty to hide the video.";

/**
 * Staff recruiting landing page ("We're Hiring"). Each band of the page is
 * one section, so dragging sections reorders the page and the eye toggle
 * hides a band. Role cards and FAQ tabs are repeatable lists inside their
 * sections — add, remove, and drag to reorder them there.
 */
export const STAFF_LANDING_SCHEMA: PageSchema = {
  slug: "staff-landing",
  label: "Staff Landing — We're Hiring",
  publicHref: "/staff-landing",
  layoutSupport: "full",
  sections: [
    {
      key: "hero",
      label: "Hero",
      help: "The red banner at the top of the page. Always shown first.",
      blocks: [
        { key: "hero_title", type: "text", label: "Headline", defaultContent: { value: D.hero_title } },
        {
          key: "hero_subtitle",
          type: "text",
          label: "Subtitle (dark box)",
          help: "Leave empty to hide the box.",
          placeholder: "(leave empty to hide)",
          defaultContent: { value: D.hero_subtitle },
        },
        {
          key: "hero_cta_label",
          type: "text",
          label: "Button label",
          help: "Leave empty to hide the button.",
          placeholder: "(leave empty to hide)",
          defaultContent: { value: D.hero_cta_label },
        },
        { key: "hero_cta_href", type: "text", label: "Button URL", defaultContent: { value: D.hero_cta_href } },
        {
          key: "hero_bg",
          type: "image",
          label: "Photo",
          aspectClass: "aspect-[16/7]",
          defaultContent: { url: D.hero_bg_url, alt: D.hero_bg_alt },
        },
      ],
    },
    {
      key: "intro",
      label: "Intro — heading, text, and video",
      blocks: [
        { key: "intro_heading_solid", type: "text", label: "Heading — solid part", defaultContent: { value: D.intro_heading_solid } },
        {
          key: "intro_heading_outline",
          type: "text",
          label: "Heading — outlined part",
          help: "Shown on its own line in outlined letters. Leave empty for a plain heading.",
          defaultContent: { value: D.intro_heading_outline },
        },
        { key: "intro_body", type: "richtext", label: "Text", defaultContent: { html: D.intro_body_html } },
        { key: "intro_video_url", type: "text", label: "Video", help: VIDEO_HELP, defaultContent: { value: D.intro_video_url } },
      ],
    },
    {
      key: "about",
      label: "About Riverbend (dark band with video)",
      blocks: [
        { key: "about_heading", type: "text", label: "Heading", defaultContent: { value: D.about_heading } },
        { key: "about_body", type: "richtext", label: "Text", defaultContent: { html: D.about_body_html } },
        { key: "about_video_url", type: "text", label: "Video", help: VIDEO_HELP, defaultContent: { value: D.about_video_url } },
      ],
    },
    {
      key: "roles",
      label: "Roles — intro and role cards",
      blocks: [
        { key: "roles_heading_solid", type: "text", label: "Heading — solid part", defaultContent: { value: D.roles_heading_solid } },
        { key: "roles_heading_outline", type: "text", label: "Heading — outlined part", defaultContent: { value: D.roles_heading_outline } },
        { key: "roles_body", type: "richtext", label: "Intro text", defaultContent: { html: D.roles_body_html } },
        {
          key: "roles_cta_label",
          type: "text",
          label: "Button label",
          placeholder: "(leave empty to hide)",
          defaultContent: { value: D.roles_cta_label },
        },
        { key: "roles_cta_href", type: "text", label: "Button URL", defaultContent: { value: D.roles_cta_href } },
        {
          key: "roles_image",
          type: "image",
          label: "Photo beside the intro",
          aspectClass: "aspect-[3/2]",
          defaultContent: { url: D.roles_image_url, alt: D.roles_image_alt },
        },
        {
          key: "roles_cards",
          type: "rows",
          label: "Role cards",
          help: "One card per role. Drag the handle to reorder, use the trash icon to remove, or add a new role below.",
          layout: "cards",
          itemLabel: "role",
          columns: [
            { key: "image", label: "Photo", kind: "image" },
            { key: "title", label: "Role title" },
            { key: "description", label: "Description", multiline: true },
          ],
          blank: { image: "", title: "", description: "" },
          defaultContent: { rows: D.roles_cards as unknown as Array<Record<string, string>> },
        },
      ],
    },
    {
      key: "dates",
      label: "Dates & Logistics",
      blocks: [
        { key: "dates_heading", type: "text", label: "Heading", defaultContent: { value: D.dates_heading } },
        { key: "dates_body", type: "richtext", label: "Text", defaultContent: { html: D.dates_body_html } },
        {
          key: "dates_cta_label",
          type: "text",
          label: "Button label",
          placeholder: "(leave empty to hide)",
          defaultContent: { value: D.dates_cta_label },
        },
        { key: "dates_cta_href", type: "text", label: "Button URL", defaultContent: { value: D.dates_cta_href } },
      ],
    },
    {
      key: "faq",
      label: "Frequently Asked Questions (tabs)",
      blocks: [
        { key: "faq_heading", type: "text", label: "Heading", defaultContent: { value: D.faq_heading } },
        { key: "faq_intro", type: "richtext", label: "Intro text", defaultContent: { html: D.faq_intro_html } },
        {
          key: "faq_cta_label",
          type: "text",
          label: "Button — first line",
          help: "Leave both button lines empty to hide the button.",
          defaultContent: { value: D.faq_cta_label },
        },
        { key: "faq_cta_sublabel", type: "text", label: "Button — second line", defaultContent: { value: D.faq_cta_sublabel } },
        {
          key: "faq_cta_href",
          type: "text",
          label: "Button URL",
          help: 'For a text-message link use "sms:" followed by the number, e.g. sms:19087212598.',
          defaultContent: { value: D.faq_cta_href },
        },
        {
          key: "faq_tabs",
          type: "rows",
          label: "Question tabs",
          help: "One tab per topic. The tab label is the short name on the button; the heading and answer show in the panel. Drag to reorder.",
          layout: "cards",
          itemLabel: "tab",
          columns: [
            { key: "label", label: "Tab label" },
            { key: "heading", label: "Panel heading" },
            { key: "body", label: "Answer", kind: "richtext" },
          ],
          blank: { label: "", heading: "", body: "" },
          defaultContent: { rows: D.faq_tabs as unknown as Array<Record<string, string>> },
        },
      ],
    },
  ],
};
