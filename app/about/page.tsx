import React from 'react';
import AboutClient from './AboutClient';
import { OG_BASE } from '../lib/site';

export const metadata = {
  title: 'About Us',
  alternates: { canonical: '/about' },
  openGraph: { ...OG_BASE, url: '/about' },
  description:
    'Lodgely combines technology with professional facility management to create transparent, efficient and well-managed communities across Africa.',
};

export default function AboutPage() {
  return <AboutClient />;
}
