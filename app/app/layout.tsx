import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Beauty Salon - Professional Beauty Treatments in Zurich',
    template: '%s | Beauty Salon',
  },
  description: 'Professional beauty treatments and services in Zurich. Premium salon for manicure, pedicure, waxing, and more.',
  keywords: ['beauty salon', 'manicure', 'pedicure', 'waxing', 'beauty treatments', 'Zurich'],
  authors: [{ name: 'Beauty Salon' }],
  creator: 'Beauty Salon',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://beauty-salon.local',
    siteName: 'Beauty Salon',
    title: 'Beauty Salon - Professional Beauty Treatments in Zurich',
    description: 'Professional beauty treatments and services in Zurich. Premium salon for manicure, pedicure, waxing, and more.',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                function getTheme() {
                  try {
                    const stored = localStorage.getItem('theme');
                    if (stored === 'light' || stored === 'dark') return stored;
                  } catch (e) {}

                  // Default to system preference
                  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                }

                const theme = getTheme();
                document.documentElement.classList.add(theme);
              })();
            `,
          }}
        />
      </head>
      <body className={`${poppins.variable} font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
