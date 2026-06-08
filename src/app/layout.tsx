import type { Metadata } from 'next';
import { Syne, Manrope, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { Navbar, Footer } from '@/components';
import { ThemeProvider } from '@/context/ThemeContext';
import { profile } from '@/data/profile';

const display = Syne({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
});

const body = Manrope({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const mono = IBM_Plex_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: `${profile.name} | UI/UX · Web · Digital Storytelling`,
  description: profile.tagline,
  keywords: [
    'UI/UX designer',
    'web developer',
    'content creator',
    'digital marketing',
    'Laetitia Ngaji',
    'Figma',
    'portfolio',
  ],
  authors: [{ name: profile.name }],
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png' }],
    apple: [{ url: '/favicon.png', type: 'image/png' }],
  },
  openGraph: {
    title: `${profile.name} | Portfolio`,
    description: profile.tagline,
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');document.documentElement.setAttribute('data-theme',(t==='dark'||t==='light')?t:'light');}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`,
          }}
        />
      </head>
      <body className={`${display.variable} ${body.variable} ${mono.variable} ${body.className}`}>
        <ThemeProvider>
          <Navbar />
          <main style={{ paddingTop: 'var(--nav-height)', minHeight: '100vh' }}>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
