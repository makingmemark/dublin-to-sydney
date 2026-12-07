import type { Metadata } from "next";
import localFont from "next/font/local";
import { Source_Sans_3, Special_Elite } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const logo = localFont({
  src: "../fonts/Frozdotre-Regular.otf",
  variable: "--font-logo",
  display: "swap",
  weight: "400",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
});

const ticket = Special_Elite({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ticket",
});

export const metadata: Metadata = {
  title: {
    default: "Dublin to Sydney",
    template: "%s · Dublin to Sydney",
  },
  description:
    "Mark, Simon and Annesley — three Irish guys who drove from Dublin to Sydney. Diary, photos, videos and press from the road.",
  keywords: [
    "Dublin to Sydney",
    "road trip",
    "Ireland",
    "Australia",
    "overland",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${logo.variable} ${body.variable} ${ticket.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased font-[family-name:var(--font-body)]">
        <SiteHeader />
        {children}
        <footer className="site-footer mt-auto">
          <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 text-center text-xs tracking-wide text-black/55">
            All content © 2002–2026 The Dublin To Sydney Team
          </div>
        </footer>
      </body>
    </html>
  );
}
