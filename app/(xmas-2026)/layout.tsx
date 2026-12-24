import type { Metadata } from 'next';
import { DM_Sans, Fraunces, Mountains_of_Christmas } from 'next/font/google';
import './xmas.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const mountainsOfChristmas = Mountains_of_Christmas({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-christmas',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Xmas 2026',
};

export default function Xmas2026Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} ${mountainsOfChristmas.variable}`}>
      <body>{children}</body>
    </html>
  );
}
