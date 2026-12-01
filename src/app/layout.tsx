import type { Metadata } from "next";
import { Instrument_Serif, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider"
import { ScrollToTop } from "@/components/ui/ScrollAnimations"
import GradualBlur from "@/components/GradualBlur"

const hkGrotesk = Hanken_Grotesk({
  weight: ['400', '500', '600', '700'],
  style: 'normal',
  subsets: ['latin'],
  variable: '--font-hk-grotesk',
  display: 'swap',
})


const instrumentSerif = Instrument_Serif({
  weight: ['400'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Aravind Reddy M — Data Analyst Portfolio',
  description: 'Transforming raw data into meaningful insights. B.Tech CSE (Data Science) student passionate about SQL, Python, Power BI, Statistics, and Machine Learning.',
  openGraph: {
    siteName: 'Aravind Reddy M Portfolio',
    title: 'Aravind Reddy M — Data Analyst Portfolio',
    description: 'Transforming raw data into meaningful insights using SQL, Python, Power BI, and Machine Learning.',
    locale: 'en_US',
    type: 'website',
    images: [{
      url: '/open-graph.png',
      width: 1200,
      height: 630,
      alt: 'Aravind Reddy M - Data Analyst Portfolio'
    }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${hkGrotesk.className} ${instrumentSerif.variable}`} suppressHydrationWarning={true}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative z-10">
            {children}
          </div>
          <GradualBlur
            position="bottom"
            height="4rem"
            target="page"
            zIndex={1}
            strength={1.5}
            divCount={4}
          />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
