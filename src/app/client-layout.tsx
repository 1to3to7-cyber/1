'use client';

import { ReactNode } from 'react';
import { AuthProvider } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AdminAccessLink from '@/components/AdminAccessLink';
import ParticleBackground from '@/components/ParticleBackground';
import VisitorTracker from '@/components/VisitorTracker';

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <ParticleBackground />
      <Navbar />
      <VisitorTracker />
      <AdminAccessLink />
      <main className="relative z-10 min-h-screen">{children}</main>
      <Footer />
    </AuthProvider>
  );
}
