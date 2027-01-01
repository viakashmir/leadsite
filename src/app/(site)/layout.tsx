import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import MobileQuoteBar from "@/components/MobileQuoteBar";
import CardIcons from "@/components/CardIcons";
import WebMcp from "@/components/WebMcp";
import Analytics from "@/components/Analytics";
import WhatsAppButton from "@/components/WhatsAppButton";
import GoogleTag from "@/components/GoogleTag";
import NavigationProgress from "@/components/NavigationProgress";
import { quotePlaces } from "@/lib/locations";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { LOGO_URL, siteGraph } from "@/lib/schema";

// One variable font file covers every weight the site uses (400 to 800),
// instead of a file per weight plus unused Geist families.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}: Holiday Packages for India and Abroad`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    // No title or description here: a value set here overrides every page that
    // has no openGraph of its own. Left out, each page's own title and
    // description are used, so og:title agrees with <title> (Google reads both).
    locale: "en_IN",
    images: [{ url: LOGO_URL, width: 512, height: 512, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
  },
  // Ownership tags for Search Console, Bing Webmaster Tools and Yandex,
  // set as Vercel env vars once each account is created.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    yandex: process.env.YANDEX_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${jakarta.variable} h-full antialiased`}
    >
      <head>
        <GoogleTag />
      </head>
      <body className="min-h-full flex flex-col bg-white pb-20 text-ink lg:pb-0">
        <NavigationProgress />
        <CardIcons />
        <JsonLd data={siteGraph()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileQuoteBar fallback={await quotePlaces()} />
        <WhatsAppButton />
        <Analytics />
        <WebMcp />
      </body>
    </html>
  );
}
