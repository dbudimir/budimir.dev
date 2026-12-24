import type { Metadata } from 'next';
import XmasCard from './xmas-card';

export const metadata: Metadata = {
  title: 'Merry Christmas Amy',
};

export default function Xmas2026Page() {
  return <XmasCard />;
}
