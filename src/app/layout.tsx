import type { Metadata, Viewport } from "next";
import { InviteProvider } from "@/components/providers/invite";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { site } from "@/config/site";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";
import "./invite.css";
import "./responsive.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: "/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: site.title }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  icons: { icon: "/icon.svg" },
  robots: site.indexable ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#4d0c1a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables} data-gate="closed" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          as="image"
          href="/art/gate-door.webp"
          media="(min-width: 768px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/art/gate-door-sm.webp"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
      </head>
      <body>
        <noscript>
          <style>{`html[data-gate]{overflow:auto!important}.gate{display:none!important}`}</style>
        </noscript>
        <InviteProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </InviteProvider>
      </body>
    </html>
  );
}
