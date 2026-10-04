import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Horizon Acquisition — HEAV3NS Broadcast',
  description: 'A field transmission from Utah. The HEAV3NS motion system in one continuous score.',
};

export default function BroadcastLayout({ children }: { children: React.ReactNode }) {
  return children;
}
