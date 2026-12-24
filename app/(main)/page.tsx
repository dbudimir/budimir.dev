import type { Metadata } from 'next';
import Content from '../../components/home/content';

export const metadata: Metadata = {
  title: 'David Budimir',
  description: 'David Budimir is a software engineer, designer, and SaaS marketing expert.',
  openGraph: {
    description: 'David Budimir is a software engineer, designer, and SaaS marketing expert.',
    images: ['https://www.budimir.dev/static/images/og-image.webp'],
  },
  twitter: {
    images: ['https://www.budimir.dev/static/images/og-image.webp'],
  },
};

export default function Page() {
  return (
    <div className="page-shell">
      <Content />
    </div>
  );
}
