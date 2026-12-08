import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Footer, FooterView } from "@/components/layout/Footer";
import { Header, HeaderView } from "@/components/layout/Header";
import { getSiteContent } from "@/lib/content";
import { fraunces, inter, jetbrainsMono } from "@/lib/fonts";
import { siteUrl } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import "@/styles/globals.css";
import "@/styles/home-editorial.css";

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getSiteContent();
  const description = `Portfolio of ${profile.name}, ${profile.role}. Full-stack applications, machine learning systems and AI engineering projects.`;
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${profile.name}: ${profile.role}`,
      template: `%s | ${profile.name}`,
    },
    description,
    authors: [{ name: profile.name }],
    alternates: { canonical: "./" },
    openGraph: {
      type: "website",
      siteName: profile.name,
      locale: "en",
    },
    twitter: { card: "summary_large_image" },
  };
}

// One warm paper theme sitewide (matches the home page).
export const viewport: Viewport = {
  themeColor: "#FBF6EE",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { navigation, profile } = await getSiteContent();
  return (
    // The theme script sets data-theme before hydration, so React must not
    // treat the attribute difference as an error.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:z-[200] focus:bg-foreground focus:px-4 focus:py-3 focus:text-background"
        >
          Skip to content
        </a>
        {/* usePathname() is URL data: keep it inside Suspense so routes with params can stream. */}
        <Suspense fallback={<HeaderView navigation={navigation} profile={profile} pathname={null} />}>
          <Header navigation={navigation} profile={profile} />
        </Suspense>
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Suspense fallback={<FooterView navigation={navigation} profile={profile} pathname={null} />}>
          <Footer navigation={navigation} profile={profile} />
        </Suspense>
      </body>
    </html>
  );
}
