import type { Metadata } from 'next';
import { Inter, Playfair_Display, JetBrains_Mono } from 'next/font/google';
import './globals.css'; 

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  title: 'PT Mitra Solusi Nusantara (MSN)',
  description: 'Konsultan Bisnis Terpercaya',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable} ${jetbrains.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-surface text-on-surface overflow-x-hidden selection:bg-secondary selection:text-on-secondary" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
