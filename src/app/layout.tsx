import type { Metadata, Viewport } from "next";
import "./globals.css";
import { sitePages } from "@/content/pages";

const home = sitePages.home;

export const viewport: Viewport = {
  themeColor: "#112448",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hjmhinnovations.com"),
  title: {
    default: home.title,
    template: "%s | HJMH Innovations Limited",
  },
  description: home.description,
  applicationName: "HJMH Innovations Limited",
  appleWebApp: {
    capable: true,
    title: "HJMH Innovations",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/icon-24.png", sizes: "24x24", type: "image/png" },
      { url: "/icons/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/icon-64.png", sizes: "64x64", type: "image/png" },
      { url: "/icons/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icons/icon-128.png", sizes: "128x128", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-256.png", sizes: "256x256", type: "image/png" },
      { url: "/icons/icon-384.png", sizes: "384x384", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: [{ url: "/favicon.ico" }],
  },
  openGraph: {
    type: "website",
    siteName: "HJMH Innovations Limited",
  },
  twitter: {
    card: "summary",
  },
  other: {
    "msapplication-TileColor": "#112448",
    "msapplication-TileImage": "/icons/mstile-150x150.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/assets/bg.webm" as="video" type="video/webm" />
      </head>
      <body id="top" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}