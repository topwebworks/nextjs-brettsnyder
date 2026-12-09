import { Metadata } from 'next';
import { shareImage } from '@/lib/profile';
import ToolsPage from './ToolsPageClient';

export const metadata: Metadata = {
  alternates: { canonical: '/tools' },
  title: 'Web Development Tools & Workflow',
  description:
    'The software, hardware, and workflow tools Brett Snyder uses for development, design, and productivity.',
  openGraph: {
    siteName: 'Brett Snyder',
    title: 'Web Development Tools & Workflow | Brett Snyder',
    description:
      'The software, hardware, and workflow tools Brett Snyder uses for development, design, and productivity.',
    type: 'website',
    images: [shareImage],
  },
};

export default function Page() {
  return <ToolsPage />;
}
