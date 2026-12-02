import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import localFont from "next/font/local";
import { ResetScrollOnNavigate } from "@/components/ResetScrollOnNavigate";
import { DotGridBackground } from "@/components/DotGridBackground";
import { RouteProgress } from "@/components/RouteProgress";
import { SiteFooter } from "@/components/SiteFooter";
import { DesktopNote } from "@/components/DesktopNote";
import { SUMMARY_SLUGS } from "@/content/summaries";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

// Self-hosted so type never silently falls back when fonts.googleapis.com is
// unreachable, and so builds work without network access.
const display = localFont({
  src: [{ path: "../fonts/sora-variable.woff2", weight: "100 800", style: "normal" }],
  variable: "--font-display",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const sans = localFont({
  src: [
    {
      path: "../fonts/instrument-sans-variable.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "../fonts/instrument-sans-variable-italic.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const mono = localFont({
  src: [
    { path: "../fonts/ibm-plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ibm-plex-mono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mithun-raju.vercel.app"),
  title: {
    default: "Mithun Raju, Senior UX Designer",
    template: "%s · Mithun Raju",
  },
  description:
    "Senior UX designer for enterprise platforms, developer tools and AI-enabled products. Based in Bengaluru.",
  openGraph: {
    title: "Mithun Raju, Senior UX Designer",
    description:
      "Senior UX designer for enterprise platforms, developer tools and AI-enabled products. Based in Bengaluru.",
    url: "https://mithun-raju.vercel.app",
    siteName: "Mithun Raju",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mithun Raju, Senior UX Designer",
    description:
      "Senior UX designer for enterprise platforms, developer tools and AI-enabled products. Based in Bengaluru.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="site-shell font-[family-name:var(--font-sans)]"
        suppressHydrationWarning
      >
        {/* Applies a remembered Summary choice, or Summary on a phone, before the first paint, so a
            case study does not flash in full and then collapse. */}
        <Script id="cs-view" strategy="beforeInteractive">
          {`try{var m=location.pathname.match(/^\\/work\\/([^\\/?#]+)/);var ok=!m||${JSON.stringify(SUMMARY_SLUGS)}.indexOf(m[1])>-1;if(ok&&(window.matchMedia('(max-width: 767px)').matches||localStorage.getItem('cs-view')==='summary'))document.documentElement.dataset.csView='summary';if(sessionStorage.getItem('desktop-note')==='dismissed')document.documentElement.dataset.desktopNote='dismissed'}catch(e){}`}
        </Script>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {/* If scripts are blocked, nothing may stay hidden waiting for them. */}
        <noscript>
          <style>{`.reveal,.reveal-scale{opacity:1!important;transform:none!important}.ds-skeleton{display:none}`}</style>
        </noscript>
        <RouteProgress />
        <ResetScrollOnNavigate />
        <DotGridBackground />
        <SiteHeader />
        {/* `scroll-mt-[71px]` matches the sticky header's height, so the skip
            link lands content below the header rather than behind it. It does
            not fix the same problem on a client-side navigation — the router's
            scroll ignores the margin, measured at 72 with it applied — which
            is what `ResetScrollOnNavigate` above is for. */}
        <main id="main-content" tabIndex={-1} className="flex-1 scroll-mt-[71px] outline-none">
          {children}
        </main>
        <SiteFooter />
        <DesktopNote />
        <Analytics />
      </body>
    </html>
  );
}
