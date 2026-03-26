import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Curtain Calc - Measurement & Calculation Tool',
  description: 'Professional measurement and calculation tool for curtains business',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
