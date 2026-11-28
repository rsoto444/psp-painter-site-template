import type { Metadata, Viewport } from "next";
import "./globals.css";
import { config, siteUrl } from "@/lib/site";
import { businessJsonLd } from "@/lib/seo";
import DemoBanner from "./_components/DemoBanner";
import Header from "./_components/Header";
import Footer from "./_components/Footer";
import MobileBar from "./_components/MobileBar";
import JsonLd from "./_components/JsonLd";
import Integrations from "./_components/Integrations";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: config.businessName,
  formatDetection: { telephone: false },
  // The logo doubles as the browser-tab icon; a generic paint-roller icon is used when there is no logo.
  icons: { icon: config.brand.logo || "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: config.brand.primaryColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Brand colors come from the config, as CSS variables.
  const brand = `:root{--primary:${config.brand.primaryColor};--accent:${config.brand.accentColor}}`;
  return (
    <html lang="en">
      <head>
        <style dangerouslySetInnerHTML={{ __html: brand }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <DemoBanner />
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <MobileBar />
        <JsonLd data={businessJsonLd()} />
        <Integrations />
      </body>
    </html>
  );
}
