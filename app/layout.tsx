// --- app/layout.tsx ---
import type { Metadata, Viewport } from 'next';
// Update the import path if the fonts file is located elsewhere, e.g.:
import { poppins, sourceCodePro, inter } from '@/lib/fonts';
import './globals.css';
import Header from "@/components/layout/Header";
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: {
    default: 'Kartikey Patel - Software Engineer',
    template: '%s | Kartikey Patel',
  },
  description: 'Portfolio of Kartikey Patel, a Software Engineer specializing in IT, web and app development.',
  keywords: ['Kartikey Patel', 'Software Engineer', 'Portfolio', 'Next.js', 'React', 'TypeScript', 'Web Developer'],
  authors: [{ name: 'Kartikey Patel', url: 'https://yourdomain.com' }], 
  creator: 'Kartikey Patel',
  openGraph: {
    type: 'website',
    locale: 'en_US', 
    url: 'https://yourdomain.com', 
    title: 'Kartikey Patel - Software Engineer',
    description: 'Portfolio of Kartikey Patel, a Software Engineer specializing in IT, web and app development.',
    siteName: 'Kartikey Patel Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kartikey Patel - Software Engineer',
    description: 'Portfolio of Kartikey Patel, a Software Engineer specializing in IT, web and app development.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#000000', // Or your new very dark background
  colorScheme: 'dark', 
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${sourceCodePro.variable} ${inter.variable} scroll-smooth`}>
      <body className="bg-background text-foreground font-sans"> {/* Default to Inter (sans) */}
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}