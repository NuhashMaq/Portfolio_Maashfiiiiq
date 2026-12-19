import { Analytics } from '@vercel/analytics/react';
import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { profile } from '@/data/profile';
import Script from 'next/script';
import '@fontsource-variable/manrope';
import '@fontsource-variable/newsreader/wght-italic.css';
import '@fontsource-variable/noto-sans-bengali';
import './globals.css';
import './portfolio.css';

const title = profile.name + ' — AI Engineer · Search & LLM Evaluation';
export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description: profile.intro,
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    title,
    description: profile.intro,
    type: 'website',
    siteName: profile.name,
    images: [
      { url: '/ProfilePic1.jpg', width: 1071, height: 1071, alt: profile.name },
    ],
  },
  twitter: {
    card: 'summary',
    title,
    description: profile.intro,
    images: ['/ProfilePic1.jpg'],
  },
  icons: { icon: '/logo.png', apple: '/logo.png' },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Google Analytics */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-QTH2CN2YRQ"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window['dataLayer'] = window['dataLayer'] || [];
              function gtag(){window['dataLayer'].push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-QTH2CN2YRQ');
            `,
          }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          {children}
          <Toaster />
        </ThemeProvider>
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  );
}
