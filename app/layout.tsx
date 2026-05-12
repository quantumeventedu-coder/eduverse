import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/marketing/SiteHeader';
import { SiteFooter } from '@/components/marketing/SiteFooter';

export const metadata: Metadata = {
  title: 'AquinTutor — The Virtual University',
  description:
    'A full-scale, AI-tutored university. Six schools, dozens of departments, courses you actually finish — because there is a tutor in every one.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://aquintutor.ai'),
  openGraph: {
    title: 'AquinTutor — The Virtual University',
    description: 'A full-scale, AI-tutored university. Six schools. Courses you actually finish.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen grain">
        <SiteHeader />
        <main className="relative z-10">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
