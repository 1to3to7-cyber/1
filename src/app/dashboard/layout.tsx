'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, FolderKanban, FileText, MessageSquare, BarChart3,
  Cpu, Database, LogOut, Menu, X, ChevronRight, Globe,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import LoginModal from '@/components/LoginModal';

const sidebarLinks = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/projects', label: 'Projects', icon: FolderKanban },
  { href: '/dashboard/files', label: 'Files', icon: FileText },
  { href: '/dashboard/messages', label: 'Messages', icon: MessageSquare },
  { href: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/dashboard/connections', label: 'AI Connections', icon: Cpu },
  { href: '/dashboard/database', label: 'Database', icon: Database },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isAdmin, logout, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    if (!loading && !isAdmin) {
      setLoginOpen(true);
    }
  }, [loading, isAdmin]);

  if (loading) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-2 border-gold border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="pt-24 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <Globe size={64} className="mx-auto mb-6 text-gold/50" />
          <h1 className="text-3xl font-display font-bold gold-text mb-4">Admin Dashboard</h1>
          <p className="text-gray-400 mb-8">Please log in to access the admin dashboard.</p>
          <button onClick={() => setLoginOpen(true)} className="btn-primary">Login</button>
        </div>
        <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen flex">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={sidebarOpen ? 'open' : 'closed'}
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 lg:transform-none ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-full glass border-r border-gold/10 p-4 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center">
                <span className="text-dark font-black text-xs">BF</span>
              </div>
              <span className="font-display font-bold text-sm gold-text">Dashboard</span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
            >
              <X size={16} />
            </button>
          </div>

          <nav className="flex-1 space-y-1">
            {sidebarLinks.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'text-gold bg-gold/10 border border-gold/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon size={16} />
                  {label}
                  {isActive && <ChevronRight size={14} className="ml-auto text-gold" />}
                </Link>
              );
            })}
          </nav>

          <button
            onClick={() => { logout(); router.push('/'); }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-400/10 transition-all mt-4"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 min-h-screen">
        <div className="lg:hidden fixed top-16 left-0 right-0 z-30 glass border-b border-gold/10 px-4 py-2 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-lg text-gray-400 hover:text-gold hover:bg-white/5">
            <Menu size={20} />
          </button>
          <span className="text-sm text-gray-400">Dashboard</span>
          <div className="w-9" />
        </div>
        <div className="p-4 md:p-6 lg:p-8 pt-20 lg:pt-8">
          {children}
        </div>
      </div>
    </div>
  );
}
