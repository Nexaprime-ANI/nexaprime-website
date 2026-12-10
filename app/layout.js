import "./globals.css";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/animations/ScrollProgress";
import { companyConfig } from "@/config/company";
import { getOrganizationSchema, getWebsiteSchema } from "@/lib/seo";

export const metadata = {
  metadataBase: new URL(companyConfig.siteUrl),
  icons: {
    icon: "/logo/nexaprime-mark.png",
    apple: "/logo/nexaprime-mark.png",
  },
  title: {
    default: `${companyConfig.name} — ${companyConfig.tagline}`,
    template: `%s | ${companyConfig.name}`,
  },
  description: companyConfig.description,
  keywords: [
    "NexaPrime Pvt Ltd",
    "NexaPrime Kolhapur",
    "Software Development Company in Kolhapur",
    "Product Development Company",
    "Web Development Company",
    "Mobile App Development Company",
    "AI Development Services",
    "Custom Software Development",
    "Digital Product Engineering",
    "Ajubaju",
  ],
  openGraph: {
    title: `${companyConfig.name} — ${companyConfig.tagline}`,
    description: companyConfig.description,
    url: companyConfig.siteUrl,
    siteName: companyConfig.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${companyConfig.name} — ${companyConfig.tagline}`,
    description: companyConfig.description,
  },
};

export default function RootLayout({ children }) {
  const orgSchema = getOrganizationSchema();
  const siteSchema = getWebsiteSchema();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#101828] antialiased selection:bg-[#EAF5FF] selection:text-[#0755B8]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
        <ScrollProgress />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
