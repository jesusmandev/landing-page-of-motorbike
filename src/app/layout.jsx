import { Suspense } from 'react';
import './globals.css';

export const metadata = {
  title: 'Kawasaki Ninja H2R | The Ultimate Hyperbike',
  description: 'Discover the Kawasaki Ninja H2R - engineered without compromise. A masterpiece of engineering, power, and precision.',
  keywords: 'Kawasaki, H2R, Ninja, Hyperbike, Motorcycle, Superbike, Performance',
  authors: [{ name: 'Kawasaki Premium' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  ogImage: '/og-image.jpg',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-black-pure text-white-pure">
        <Suspense fallback={<div className="w-full h-screen bg-black-pure" />}>
          {children}
        </Suspense>
      </body>
    </html>
  );
}
