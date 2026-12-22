import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://the-pastry-chef.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Safeena — The Pastry Chef",
  description:
    "Fine Pastry · Custom Cakes · Weekly Kitchen Tour. An intimate open-kitchen bakehouse.",
  openGraph: {
    title: "Safeena — The Pastry Chef",
    description:
      "Fine Pastry · Custom Cakes · Weekly Kitchen Tour. An intimate open-kitchen bakehouse.",
    url: "/",
    siteName: "Safeena — The Pastry Chef",
    type: "website",
    images: [
      {
        url: "/images/hero-atelier.jpg",
        alt: "Safeena — The Pastry Chef marble pastry bench and open kitchen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Safeena — The Pastry Chef",
    description:
      "Fine Pastry · Custom Cakes · Weekly Kitchen Tour. An intimate open-kitchen bakehouse.",
    images: ["/images/hero-atelier.jpg"],
  },
};

// Synchronously sets data-theme before paint; defaults to cream unless user saved noir
const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('safeena-theme');
    document.documentElement.dataset.theme = saved === 'noir' ? 'noir' : 'cream';
  } catch (e) {
    document.documentElement.dataset.theme = 'cream';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="cream"
      suppressHydrationWarning
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen overflow-x-hidden font-sans selection:bg-[var(--accent)] selection:text-[var(--accent-on)]">
        {children}
      </body>
    </html>
  );
}
