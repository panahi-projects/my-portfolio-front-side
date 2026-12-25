import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "@/features/theme/context/ThemeContext";
import { SettingsProvider } from "@/features/theme/context/SettingsContext";
import { ThemeInitScript } from "@/features/theme/components/ThemeInitScript";
import { DEFAULT_THEME } from "@/features/theme/constants/themes";
import { getLocale } from "@/services/locale";
import { AppShell } from "@/features/layout/components/AppShell";
import { TabsProvider } from "@/features/layout/context/TabsContext";
import { CopilotProvider } from "@/features/layout/context/CopilotContext";
import { SITE, SITE_URL, pageMetadata } from "@/content/seo";
import "@/styles/globals.css";

export const metadata: Metadata = {
  // Resolves relative `openGraph`/`canonical`/`images` URLs to absolute ones.
  metadataBase: new URL(SITE_URL),
  // Site-wide default share card — every route without its own metadata inherits this.
  ...pageMetadata({
    title: SITE.title,
    description: SITE.description,
    descriptionFa: SITE.descriptionFa,
    path: "/",
  }),
  // The title template must win over the spread above so child pages get the
  // "· Saeed Panahi" suffix (and `default` covers routes like 404).
  title: { default: SITE.title, template: SITE.titleTemplate },
  applicationName: SITE.shortName,
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  keywords: [...SITE.keywords],
  formatDetection: { telephone: false, address: false, email: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme={DEFAULT_THEME}
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <head>
        <ThemeInitScript />
      </head>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <SettingsProvider>
            <TabsProvider>
              <CopilotProvider>
                <AppShell locale={locale}>{children}</AppShell>
              </CopilotProvider>
            </TabsProvider>
          </SettingsProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
