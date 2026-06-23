import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import "@/styles/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zipsar.com"),
  title: {
    default: "Zipsar — Ideas Beyond Dreams",
    template: "%s | Zipsar",
  },
  description:
    "Zipsar was born to make dreams real. Bold, simple, extraordinary. UI/UX design, development, DevOps, maintenance, AI integration, dev support, and tech advisory.",
  keywords: [
    "Software Agency",
    "UI/UX Design",
    "Web Development",
    "DevOps",
    "AI Integration",
    "App Development",
    "Zipsar",
  ],
  authors: [{ name: "Zipsar", url: "https://zipsar.com" }],
  creator: "Zipsar",
  publisher: "Zipsar",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Zipsar — Ideas Beyond Dreams",
    description: "Zipsar was born to make dreams real. We build digital products that redefine your tomorrow.",
    url: "https://zipsar.com",
    siteName: "Zipsar",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://zipsar.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zipsar — Ideas Beyond Dreams",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zipsar — Ideas Beyond Dreams",
    description: "Zipsar was born to make dreams real. We build digital products that redefine your tomorrow.",
    creator: "@zipsar",
    images: ["https://zipsar.com/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="bg-void text-foreground font-sans antialiased">
        {/* Structured Data (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Zipsar",
              url: "https://zipsar.com",
              logo: "https://zipsar.com/logo.png",
              description: "Zipsar was born to make dreams real. UI/UX design, development, DevOps, and AI integration.",
              sameAs: [
                "https://twitter.com/zipsar",
                "https://www.linkedin.com/company/zipsar"
              ]
            })
          }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
