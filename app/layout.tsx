import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Technocrat Printers - Professional Printing Services in Jaipur',
  description: 'Leading printing press in Jaipur offering business cards, brochures, books, packaging, and more. Professional quality with fast turnaround times since 1990.',
  keywords: 'printing services jaipur, business cards, brochures, packaging, books printing, digital printing, offset printing',
  authors: [{ name: 'Technocrat Printers Pvt. Ltd.' }],
  creator: 'Technocrat Printers Pvt. Ltd.',
  publisher: 'Technocrat Printers Pvt. Ltd.',
  openGraph: {
    title: 'Technocrat Printers - Professional Printing Services in Jaipur',
    description: 'Leading printing press in Jaipur offering business cards, brochures, books, packaging, and more.',
    url: 'https://technocratprinters.in',
    siteName: 'Technocrat Printers',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Technocrat Printers - Professional Printing Services in Jaipur',
    description: 'Leading printing press in Jaipur offering business cards, brochures, books, packaging, and more.',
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
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}