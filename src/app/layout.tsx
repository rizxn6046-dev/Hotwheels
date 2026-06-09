import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/lib/smooth-scroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VELOCITY — Premium Hot Wheels Collectibles & Racing Products",
  description:
    "Discover rare Hot Wheels collectibles, premium racing products, and limited edition die-cast cars. Experience the thrill of collecting at its finest.",
  keywords: [
    "Hot Wheels",
    "collectible cars",
    "die-cast",
    "racing",
    "limited edition",
    "premium collectibles",
  ],
  openGraph: {
    title: "VELOCITY — Premium Hot Wheels Collectibles",
    description:
      "Discover rare Hot Wheels collectibles and limited edition racing products.",
    type: "website",
    locale: "en_US",
    siteName: "VELOCITY",
  },
  twitter: {
    card: "summary_large_image",
    title: "VELOCITY — Premium Hot Wheels Collectibles",
    description:
      "Discover rare Hot Wheels collectibles and limited edition racing products.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (window.matchMedia('(prefers-color-scheme: light)').matches) {
                  document.documentElement.setAttribute('data-theme', 'light');
                } else {
                  document.documentElement.setAttribute('data-theme', 'dark');
                }
              } catch(e) {}
            `,
          }}
        />
      </head>
      <body>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
