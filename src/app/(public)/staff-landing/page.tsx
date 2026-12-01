import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import localFont from "next/font/local";
import { InnerPageLayout } from "@/components/navigation/InnerPageLayout";
import { Container } from "@/components/ui/Container";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Button } from "@/components/ui/Button";
import { getPageContent, readBlock } from "@/lib/page-content";
import { loadContentMode } from "@/lib/preview-mode";
import { loadOrderedSectionKeys } from "@/lib/page-section-layout";
import { STAFF_LANDING_SCHEMA } from "@/lib/page-schemas/staff-landing";
import {
  STAFF_LANDING_DEFAULTS as D,
  type RoleCardRow,
  type FaqTabRow,
} from "@/lib/page-defaults/staff-landing";
import { sanitizeHtml } from "@/lib/sanitize";
import { FaqTabs } from "@/components/staff-landing/FaqTabs";

// Poppins carries this page's headline look (bold fills + outlined words),
// carried over from the original landing page. Scoped to this route.
const poppins = localFont({
  src: [
    { path: "../../../../public/fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "../../../../public/fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "../../../../public/fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "../../../../public/fonts/poppins-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});
const HEADING = "font-[family-name:var(--font-poppins)]";

export const metadata: Metadata = {
  title: "We're Hiring! Summer Camp Jobs | Camp Riverbend",
  description:
    "Spend your summer outside as a Camp Riverbend counselor in Warren, New Jersey. Explore roles, dates, pay, and perks — and apply today.",
};

// Revalidate so admin edits show within a minute without redeploy
export const revalidate = 60;

const PAGE_SLUG = STAFF_LANDING_SCHEMA.slug;

const RICH_TEXT =
  "leading-relaxed [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-2 [&_li]:mb-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mb-4 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-6";

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

function nonBlank<T extends object>(rows: T[] | undefined): T[] {
  if (!Array.isArray(rows)) return [];
  return rows.filter((row) =>
    Object.values(row).some((v) => (v ?? "").toString().trim() !== "")
  );
}

type Video =
  | { kind: "embed"; src: string }
  | { kind: "file"; src: string }
  | null;

// Accepts a Vimeo/YouTube page or player link, or a direct video-file URL.
function parseVideo(raw: string): Video {
  const url = raw.trim();
  if (!url) return null;
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([0-9a-f]+))?/i);
  if (vimeo) {
    const hash = vimeo[2] || url.match(/[?&]h=([0-9a-f]+)/i)?.[1];
    return {
      kind: "embed",
      src: `https://player.vimeo.com/video/${vimeo[1]}?${hash ? `h=${hash}&` : ""}dnt=1`,
    };
  }
  const youtube = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/i);
  if (youtube) return { kind: "embed", src: `https://www.youtube-nocookie.com/embed/${youtube[1]}` };
  return { kind: "file", src: url };
}

function VideoFrame({ video, title }: { video: NonNullable<Video>; title: string }) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl bg-black shadow-[0_24px_60px_-20px_rgba(0,0,0,0.5)]">
      {video.kind === "embed" ? (
        <iframe
          src={video.src}
          title={title}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <video
          src={video.src}
          controls
          preload="metadata"
          playsInline
          controlsList="nodownload"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M24 1c2.2 12.6 10.4 20.8 23 23-12.6 2.2-20.8 10.4-23 23C21.800 34.400 13.600 26.200 1 24 13.600 21.800 21.800 13.600 24 1z"
      />
    </svg>
  );
}

// Two-part heading: a solid line and an outlined line. The outline is drawn
// as a double-width stroke painted *under* a fill in the section's
// background color, which hides the overlapping contours inside letters
// that a plain transparent-fill stroke would show.
function DualHeading({
  solid,
  outline,
  background,
}: {
  solid: string;
  outline: string;
  /** The section's background color, used as the outlined letters' fill. */
  background: string;
}) {
  return (
    <h2
      className={`${HEADING} text-[clamp(2.75rem,6.5vw,5rem)] font-bold leading-[0.95] tracking-tight text-[#2B2B2B]`}
    >
      {solid && <span className="block">{solid}</span>}
      {outline && (
        <span
          className="block"
          style={{
            color: background,
            WebkitTextStroke: "0.05em #2B2B2B",
            paintOrder: "stroke fill",
          }}
        >
          {outline}
        </span>
      )}
    </h2>
  );
}

async function loadContent(mode: "published" | "draft") {
  let blocks = {};
  try {
    blocks = await getPageContent(PAGE_SLUG, mode);
  } catch (err) {
    console.error("staff-landing: page content load failed, using defaults:", err);
  }
  const text = (key: string, fallback: string) =>
    readBlock<{ value: string }>(blocks, key, { value: fallback }).value;
  const html = (key: string, fallback: string) =>
    readBlock<{ html: string }>(blocks, key, { html: fallback }).html;
  const image = (key: string, url: string, alt: string) =>
    readBlock<{ url: string; alt?: string }>(blocks, key, { url, alt });

  return {
    heroTitle: text("hero_title", D.hero_title),
    heroSubtitle: text("hero_subtitle", D.hero_subtitle),
    heroCtaLabel: text("hero_cta_label", D.hero_cta_label),
    heroCtaHref: text("hero_cta_href", D.hero_cta_href),
    heroBg: image("hero_bg", D.hero_bg_url, D.hero_bg_alt),

    introSolid: text("intro_heading_solid", D.intro_heading_solid),
    introOutline: text("intro_heading_outline", D.intro_heading_outline),
    introHtml: html("intro_body", D.intro_body_html),
    introVideo: parseVideo(text("intro_video_url", D.intro_video_url)),

    aboutHeading: text("about_heading", D.about_heading),
    aboutHtml: html("about_body", D.about_body_html),
    aboutVideo: parseVideo(text("about_video_url", D.about_video_url)),

    rolesSolid: text("roles_heading_solid", D.roles_heading_solid),
    rolesOutline: text("roles_heading_outline", D.roles_heading_outline),
    rolesHtml: html("roles_body", D.roles_body_html),
    rolesCtaLabel: text("roles_cta_label", D.roles_cta_label),
    rolesCtaHref: text("roles_cta_href", D.roles_cta_href),
    rolesImage: image("roles_image", D.roles_image_url, D.roles_image_alt),
    roleCards: nonBlank(
      readBlock<{ rows: RoleCardRow[] }>(blocks, "roles_cards", { rows: D.roles_cards }).rows
    ),

    datesHeading: text("dates_heading", D.dates_heading),
    datesHtml: html("dates_body", D.dates_body_html),
    datesCtaLabel: text("dates_cta_label", D.dates_cta_label),
    datesCtaHref: text("dates_cta_href", D.dates_cta_href),

    faqHeading: text("faq_heading", D.faq_heading),
    faqIntroHtml: html("faq_intro", D.faq_intro_html),
    faqCtaLabel: text("faq_cta_label", D.faq_cta_label),
    faqCtaSublabel: text("faq_cta_sublabel", D.faq_cta_sublabel),
    faqCtaHref: text("faq_cta_href", D.faq_cta_href),
    faqTabs: nonBlank(
      readBlock<{ rows: FaqTabRow[] }>(blocks, "faq_tabs", { rows: D.faq_tabs }).rows
    ),
  };
}

export default async function StaffLandingPage({
  searchParams,
}: {
  searchParams: Promise<{ preview?: string }>;
}) {
  const mode = await loadContentMode(await searchParams);
  const c = await loadContent(mode);
  const orderedKeys = await loadOrderedSectionKeys(STAFF_LANDING_SCHEMA);

  // Each band below the hero is keyed by its schema section, so the admin's
  // drag order and hide toggles drive the page.
  const renderedByKey: Record<string, React.ReactNode> = {
    intro: (
      <section id="more" className="overflow-x-clip bg-[#FFE3C9] py-20 lg:py-28">
        <Container>
          <div
            className={
              c.introVideo
                ? "grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
                : "mx-auto max-w-3xl"
            }
          >
            <AnimateIn>
              <div>
                <Sparkle className="mb-5 h-10 w-10 text-camp-red" />
                <DualHeading solid={c.introSolid} outline={c.introOutline} background="#FFE3C9" />
                <div
                  className={`mt-8 text-lg text-[#2B2B2B] ${RICH_TEXT} [&_a]:text-camp-red`}
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(c.introHtml) }}
                />
              </div>
            </AnimateIn>
            {c.introVideo && (
              <AnimateIn direction="left" delay={0.1}>
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-3 -right-2 h-full w-full rounded-3xl bg-camp-red sm:-bottom-5 sm:-right-5"
                  />
                  <div className="relative">
                    <VideoFrame video={c.introVideo} title="Welcome to Camp Riverbend" />
                  </div>
                  <Sparkle className="absolute -left-2 -top-6 h-12 w-12 text-[#540408] sm:-left-7 sm:-top-8 sm:h-14 sm:w-14" />
                </div>
              </AnimateIn>
            )}
          </div>
        </Container>
      </section>
    ),

    about: (
      <section className="overflow-x-clip bg-[#540408] py-20 lg:py-28">
        <Container>
          <div
            className={
              c.aboutVideo
                ? "grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
                : "mx-auto max-w-3xl text-center"
            }
          >
            {c.aboutVideo && (
              <AnimateIn direction="right">
                <VideoFrame video={c.aboutVideo} title={c.aboutHeading || "About Camp Riverbend"} />
              </AnimateIn>
            )}
            <AnimateIn delay={0.1}>
              <div>
                {c.aboutHeading && (
                  <h2
                    className={`${HEADING} text-4xl font-bold leading-none tracking-tight text-white sm:text-5xl`}
                  >
                    {c.aboutHeading}
                  </h2>
                )}
                <div
                  className={`mt-6 text-lg text-white/85 ${RICH_TEXT} [&_a]:text-white [&_strong]:text-white`}
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(c.aboutHtml) }}
                />
              </div>
            </AnimateIn>
          </div>
        </Container>
      </section>
    ),

    roles: (
      <section className="overflow-x-clip bg-white py-20 lg:py-28">
        <Container>
          <div
            className={
              c.rolesImage.url
                ? "grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
                : "mx-auto max-w-3xl"
            }
          >
            <AnimateIn>
              <div>
                <DualHeading solid={c.rolesSolid} outline={c.rolesOutline} background="#FFFFFF" />
                <div
                  className={`mt-8 text-lg text-[#2B2B2B] ${RICH_TEXT} [&_a]:text-camp-red`}
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(c.rolesHtml) }}
                />
                {c.rolesCtaLabel && c.rolesCtaHref && (
                  <div className="mt-8">
                    <Button
                      variant="primary"
                      size="lg"
                      href={c.rolesCtaHref}
                      external={isExternal(c.rolesCtaHref)}
                    >
                      {c.rolesCtaLabel}
                    </Button>
                  </div>
                )}
              </div>
            </AnimateIn>
            {c.rolesImage.url && (
              <AnimateIn direction="left" delay={0.1}>
                <div className="relative aspect-[3/2] overflow-hidden rounded-3xl shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)]">
                  <Image
                    src={c.rolesImage.url}
                    alt={c.rolesImage.alt || ""}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </AnimateIn>
            )}
          </div>

          {c.roleCards.length > 0 && (
            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
              {c.roleCards.map((role, i) => (
                <AnimateIn key={`${role.title}-${i}`} delay={(i % 3) * 0.08} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-[#BF333B] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.35)]">
                    <div className="relative h-64 shrink-0 bg-[#A82B32]">
                      {role.image && (
                        <Image
                          src={role.image}
                          alt={role.title ? `${role.title} at Camp Riverbend` : ""}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover"
                        />
                      )}
                      {/* Wave edge between the photo and the card body */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 400 44"
                        preserveAspectRatio="none"
                        className="absolute -bottom-px left-0 h-11 w-full text-[#BF333B]"
                      >
                        <path
                          fill="currentColor"
                          d="M0 44V26C55 4 115 0 190 16s150 24 210-4v32z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1 px-8 pb-10 pt-3">
                      {role.title && (
                        <h3
                          className={`${HEADING} text-balance text-center text-xl font-medium leading-snug text-white`}
                        >
                          {role.title}
                        </h3>
                      )}
                      {role.description && (
                        <p className="mt-4 whitespace-pre-line text-[0.9375rem] leading-relaxed text-white/85">
                          {role.description}
                        </p>
                      )}
                    </div>
                  </article>
                </AnimateIn>
              ))}
            </div>
          )}
        </Container>
      </section>
    ),

    dates: (
      <section className="bg-[#FFE3C9] py-20 lg:py-28">
        <Container>
          <AnimateIn>
            <div className="max-w-4xl">
              {c.datesHeading && (
                <h2
                  className={`${HEADING} text-4xl font-bold leading-none tracking-tight text-camp-red sm:text-5xl`}
                >
                  {c.datesHeading}
                </h2>
              )}
              <div
                className={`mt-8 text-lg text-[#2B2B2B] ${RICH_TEXT} [&_a]:text-camp-red`}
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(c.datesHtml) }}
              />
              {c.datesCtaLabel && c.datesCtaHref && (
                <div className="mt-8">
                  <Button
                    variant="primary"
                    size="lg"
                    href={c.datesCtaHref}
                    external={isExternal(c.datesCtaHref)}
                  >
                    {c.datesCtaLabel}
                  </Button>
                </div>
              )}
            </div>
          </AnimateIn>
        </Container>
      </section>
    ),

    faq: (
      <section className="bg-[#701214] py-20 lg:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
            <AnimateIn>
              <div>
                {c.faqHeading && (
                  <h2
                    className={`${HEADING} text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-[2.75rem]`}
                  >
                    {c.faqHeading}
                  </h2>
                )}
                <div
                  className={`mt-5 text-white/85 ${RICH_TEXT} [&_a]:text-white`}
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(c.faqIntroHtml) }}
                />
                {(c.faqCtaLabel || c.faqCtaSublabel) && c.faqCtaHref && (
                  <a
                    href={c.faqCtaHref}
                    {...(isExternal(c.faqCtaHref)
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="mt-8 inline-flex flex-col items-center rounded-full bg-camp-red px-9 py-3.5 text-center font-semibold leading-tight text-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:bg-[#ee3942] active:scale-[0.98]"
                  >
                    {c.faqCtaLabel && <span>{c.faqCtaLabel}</span>}
                    {c.faqCtaSublabel && <span>{c.faqCtaSublabel}</span>}
                  </a>
                )}
              </div>
            </AnimateIn>
            <AnimateIn delay={0.1}>
              <FaqTabs
                headingClass={HEADING}
                tabs={c.faqTabs.map((tab) => ({
                  label: tab.label,
                  heading: tab.heading,
                  html: sanitizeHtml(tab.body || ""),
                }))}
              />
            </AnimateIn>
          </div>
        </Container>
      </section>
    ),
  };

  return (
    <InnerPageLayout showCTA={false}>
      <div className={poppins.variable}>
        {/* Hero — pinned first */}
        <section className="relative isolate overflow-hidden bg-camp-red">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            {c.heroBg.url && (
              <div className="absolute inset-y-0 right-0 w-full [clip-path:ellipse(95%_100%_at_70%_0%)] lg:w-[80%] lg:[clip-path:ellipse(72%_100%_at_58%_0%)]">
                <Image
                  src={c.heroBg.url}
                  alt=""
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-[center_35%]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-camp-red/85 via-camp-red/30 to-transparent" />
                <div className="absolute inset-0 bg-black/15 lg:bg-transparent" />
              </div>
            )}
          </div>
          <Container>
            <div className="max-w-2xl py-24 sm:py-32 lg:py-40">
              <AnimateIn>
                <h1
                  className={`${HEADING} text-[clamp(2.5rem,6vw,4.25rem)] font-bold leading-none tracking-tight text-white [text-shadow:0_6px_40px_rgba(0,0,0,0.55)]`}
                >
                  {c.heroTitle}
                </h1>
              </AnimateIn>
              {c.heroSubtitle && (
                <AnimateIn delay={0.1}>
                  <p className="mt-6 inline-block max-w-lg rounded-2xl bg-black/85 px-5 py-4 font-medium leading-snug text-white/95 backdrop-blur-sm">
                    {c.heroSubtitle}
                  </p>
                </AnimateIn>
              )}
              {c.heroCtaLabel && c.heroCtaHref && (
                <AnimateIn delay={0.2}>
                  <div className="mt-7">
                    <Button
                      variant="white"
                      size="lg"
                      href={c.heroCtaHref}
                      external={isExternal(c.heroCtaHref)}
                      className="text-camp-red"
                    >
                      {c.heroCtaLabel}
                    </Button>
                  </div>
                </AnimateIn>
              )}
            </div>
          </Container>
        </section>

        {orderedKeys.map((k) => (
          <Fragment key={k}>{renderedByKey[k]}</Fragment>
        ))}
      </div>
    </InnerPageLayout>
  );
}
