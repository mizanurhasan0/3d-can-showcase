import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { siteDescription, siteName, siteTitle, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: siteName,
  keywords: ["energy drink", "zero sugar", "NITRO", "sports drink"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

/* sets --page-width before first paint. can-defer is for links like /#shop */
const bootScript = `(() => {
  const root = document.documentElement;
  const set = () => root.style.setProperty("--page-width", root.clientWidth + "px");
  set();
  new ResizeObserver(set).observe(root);
  // Opened on a later screen: the flying can waits for the scroll story
  if (location.hash && location.hash !== "#home") root.classList.add("can-defer");
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
