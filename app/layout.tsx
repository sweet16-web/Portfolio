import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Eda Saner - Grafik Tasarımcı & Tercüman Adayı',
  description: 'Yaratıcı grafik tasarımcı ve tercüman adayı. Görsel iletişim, marka kimliği ve çok dilli tasarım çözümlerinde uzman.',
  keywords: 'graphics design, interpreter, branding, visual communication, UI/UX, freelance designer',
  authors: [{ name: 'Eda Saner' }],
  openGraph: {
    title: 'Eda Saner - Grafik Tasarımcı & Tercüman Adayı',
    description: 'Yaratıcı grafik tasarımcı ve tercüman adayı. Görsel iletişim, marka kimliği ve çok dilli tasarım çözümlerinde uzman.',
    url: 'https://edasaner.com',
    siteName: 'Eda Saner Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Eda Saner Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eda Saner - Grafik Tasarımcı & Tercüman Adayı',
    description: 'Yaratıcı grafik tasarımcı ve tercüman adayı. Görsel iletişim, marka kimliği ve çok dilli tasarım çözümlerinde uzman.',
    images: ['/og-image.jpg'],
  },
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}