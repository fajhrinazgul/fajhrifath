import { Geist, Geist_Mono } from "next/font/google"

import "../globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://fajhrifath.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "AEROXEE — Game Modding & Programming",
    template: "%s | AEROXEE",
  },

  description:
    "AEROXEE adalah ruang untuk berbagi proyek game modding, penerjemahan game, pemrograman, dan eksperimen teknologi.",

  applicationName: "AEROXEE",

  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "AEROXEE",
    title: "AEROXEE — Game Modding & Programming",
    description:
      "Jelajahi proyek game modding, penerjemahan game, dan pemrograman bersama AEROXEE.",
    url: siteUrl,
  },

  twitter: {
    card: "summary_large_image",
    title: "AEROXEE — Game Modding & Programming",
    description:
      "Proyek game, modding, penerjemahan, dan pemrograman.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cn("antialiased", fontMono.variable, "font-sans", geist.variable)} dark`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
