import Link from "next/link";
import { DotText } from "@/components/DotText";
import { FeaturedWorkCard } from "@/components/FeaturedWorkCard";
import { HeroPortrait } from "@/components/HeroPortrait";
import { Reveal } from "@/components/Reveal";
import { SectionAnchor } from "@/components/SectionAnchor";
import { SectionHead } from "@/components/SectionHead";
import { ChapterBar } from "@/components/design-system/ChapterBar";
import { CompactMetricGlyph } from "@/components/design-system/MetricGlyph";
import { GlassPanel } from "@/components/design-system/primitives/GlassPanel";
import { getFeaturedProjects, getRangeProjects } from "@/content/projects";

const CHAPTERS = [
  { id: "work", label: "Work" },
  { id: "more-work", label: "Where to next" },
  { id: "contact", label: "Contact" },
];
import { CAREER_START, earlierWork } from "@/content/work-page";
import { collectFilterOptions } from "@/content/work-filters";
import { Chevron, GoArrow } from "@/components/Chevron";

export default function HomePage() {
  const allFeatured = getFeaturedProjects();
  const featured = allFeatured.filter((project) => !project.homeHidden);
  const more = getRangeProjects();
  const totalCaseStudies = allFeatured.length + more.length + earlierWork.length;
  const { domains } = collectFilterOptions(allFeatured, more, earlierWork);
  const yearsActive = new Date().getFullYear() - CAREER_START;

  return (
    <>
      <ChapterBar chapters={CHAPTERS} />

      <section className="hero-stage">
        <div className="relative z-[1] mx-auto grid w-full max-w-[80rem] gap-12 px-5 pb-16 pt-14 md:grid-cols-[1fr_20rem] md:items-center md:gap-12 md:px-8 md:pb-20 md:pt-20">
          <div className="hero-in">
            <h1 className="display-title display-name mt-6 text-[var(--ink)]">
              Mithun Raju
              <span className="display-name-sub mt-3 block text-[var(--ink-soft)] md:mt-4">
                Senior UX designer working across <span className="text-[var(--accent-deep)]">enterprise platforms</span>, developer tools and AI-enabled products.
              </span>
            </h1>
            {/* One line, not three. The tagline above states the position —
                scattered tools into one place — and this adds only what it
                does not: the domains and where the work happens.

                "Turning complexity into connected products" was the least
                concrete sentence on the site, sitting where the most people
                read it, while the case-study headlines under it were the
                most concrete ("one system instead of five", "fix everything
                that breaks"). The nouns are the actual work now: five
                portfolio systems became one, three API tools became one
                platform, 139 modules got a route through them. */}
            <p className="lede mt-8" style={{ maxWidth: "39.25rem" }}>
              Based in Bengaluru, with {yearsActive} years across consumer products, commerce and
              enterprise. Currently at Walmart Global Tech, working on developer tools and AI-assisted
              workflows.
            </p>
          </div>

          <HeroPortrait />
        </div>
      </section>

      <section
        id="work"
        className="mx-auto w-full max-w-[80rem] px-5 py-16 md:px-8 md:py-20"
      >
        <SectionHead
          eyebrow="Case studies"
          title="Selected work"
          action={{ href: "/work", label: "All work" }}
        />

        {/* A grid, not a one-per-row stack — the media-forward card (picked
            after comparing six layouts at /work/layout-options) is built
            for scanning several at once, and a single column left most of
            the width empty on anything wider than a phone. */}
        <div className="ds-scope mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {featured.map((project, index) => (
            <Reveal key={project.slug} delay={index * 70} className="h-full">
              <FeaturedWorkCard project={project} />
            </Reveal>
          ))}
        </div>
        <Link href="/work" className="section-foot-link button button-secondary mt-8 w-full">
          All work <Chevron className="ml-2" />
        </Link>
      </section>

      {/* Was a Supply Chain Operations spotlight — a single project singled
          out on the homepage for no reason a visitor could tell, and
          already properly covered on /work. Then briefly a pair of cards
          mirroring the featured-work grid above, which just made this
          section look like more of the same instead of a clear next step.
          A single line of text and two plain links reads as the actual
          fork in the road it is. */}
      <section
        id="more-work"
        className="mx-auto w-full max-w-[80rem] px-5 py-16 md:px-8 md:py-20 ds-section-boundary"
      >
        <SectionHead
          eyebrow="Where to next"
          title="Every project, and the career behind it."
        />

        <div className="ds-scope mt-12 grid gap-8 sm:grid-cols-2">
          <Reveal delay={60} className="h-full">
            <Link href="/work" className="group block h-full no-underline">
              <GlassPanel variant="lift" hoverLift className="ds-stagger flex h-full flex-col rounded-2xl p-8">
                {/* `modules` — discrete parts: every project, side by side. */}
                <div className="mb-5">
                  <CompactMetricGlyph name="modules" />
                </div>
                <p className="eyebrow">Work</p>
                <h3
                  className="display-title mt-3 text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--accent-deep)]"
                  style={{ fontSize: "1.4rem" }}
                >
                  All the case studies
                </h3>
                {/* The chevron shares the description's row, at its right end. */}
                <div className="mt-3 flex flex-1 items-end justify-between gap-6">
                  <p className="body-sm" style={{ color: "var(--ink-soft)" }}>
                    {totalCaseStudies} case studies across {domains.length} domains, from consumer apps to
                    enterprise platforms.
                  </p>
                  <span
                    className="ds-arrow text-xl transition-transform duration-300 group-hover:translate-x-1"
                    style={{ color: "var(--accent-deep)" }}
                  >
                    <GoArrow />
                  </span>
                </div>
              </GlassPanel>
            </Link>
          </Reveal>

          <Reveal delay={100} className="h-full">
            <Link href="/about" className="group block h-full no-underline">
              <GlassPanel variant="lift" hoverLift className="ds-stagger flex h-full flex-col rounded-2xl p-8">
                {/* `time` — the years the About page covers. */}
                <div className="mb-5">
                  <CompactMetricGlyph name="time" />
                </div>
                <p className="eyebrow">About</p>
                <h3
                  className="display-title mt-3 text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--accent-deep)]"
                  style={{ fontSize: "1.4rem" }}
                >
                  How I got here
                </h3>
                {/* The chevron shares the description's row, at its right end. */}
                <div className="mt-3 flex flex-1 items-end justify-between gap-6">
                  <p className="body-sm" style={{ color: "var(--ink-soft)" }}>
                    {yearsActive} years, from designing screens to designing the workflows behind them.
                  </p>
                  <span
                    className="ds-arrow text-xl transition-transform duration-300 group-hover:translate-x-1"
                    style={{ color: "var(--accent-deep)" }}
                  >
                    <GoArrow />
                  </span>
                </div>
              </GlassPanel>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Dark closing card — the same treatment used to close /work and
          /about, so the last thing on every main page reads as one
          consistent sign-off. */}
      <section id="contact" className="ds-pull">
        <div className="ds-pull-inner max-w-[80rem]" style={{ maxWidth: "80rem", color: "var(--ds-dark-ink)" }}>
          <Reveal>
            <div className="grid gap-12 md:grid-cols-[1fr_28rem] md:items-stretch md:gap-14">
              <SectionAnchor
              eyebrow="Say Hi"
              title="The work I want more of."
              measure="max-w-[47rem]"
              lede="Complex platforms, dense decision screens and AI products that explain themselves. If you’re building one, I’d like to hear about it. And if it’s about design, or a place you’ve discovered, I’d enjoy the conversation."
              dark
              sticky={false}
            >
              <div className="mt-10 flex flex-wrap gap-3">
                <Link href="/resume" className="button button-primary">
                  Résumé <Chevron className="ml-2" />
                </Link>
                <a href="mailto:mithraj14@gmail.com" className="button button-secondary">
                  Email <Chevron className="ml-2" />
                </a>
              </div>
            </SectionAnchor>

              <div className="contact-wordmark-slot">
                <DotText
                  className="contact-wordmark"
                  aspect={2.4}
                  pitch={4}
                  text="Say Hi"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
