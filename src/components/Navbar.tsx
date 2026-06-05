'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Shield, Home, User, Folder, FileText, MessageSquare, BarChart3, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import LoginModal from './LoginModal';
import { APP_NAME } from '@/lib/constants';

const links = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/about', label: 'About', icon: User },
  { href: '/projects', label: 'Projects', icon: Folder },
  { href: '/files', label: 'Files', icon: FileText },
  { href: '/messages', label: 'Messages', icon: MessageSquare },
  { href: '/visit-web', label: 'Analytics', icon: BarChart3 },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const pathname = usePathname();
  const { isAdmin, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/80 backdrop-blur-xl border-b border-gold/10 shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 rounded-lg overflow-hidden bg-gradient-to-br from-gold to-yellow-600 flex items-center justify-center">
                <Image 
                  src="/logo.png" 
                  alt="BIZIMANA FILS" 
                  width={40} 
                  height={40} 
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <span className="font-display font-bold text-lg gold-text tracking-wider">
                {APP_NAME}
              </span>
            </Link>

            <div className="hidden md:flex items-center space-x-1">
              {links.map(({ href, label, icon: Icon }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-1.5 ${
                      isActive
                        ? 'text-gold bg-gold/10'
                        : 'text-gray-400 hover:text-gold hover:bg-white/5'
                    }`}
                  >
                    <Icon size={14} />
                    {label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-2 right-2 h-0.5 gold-gradient rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
              {isAdmin && (
                <Link
                  href="/dashboard"
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-1.5 ${
                    pathname.startsWith('/dashboard')
                      ? 'text-emerald bg-emerald/10'
                      : 'text-gray-400 hover:text-emerald hover:bg-white/5'
                  }`}
                >
                  <Shield size={14} />
                  Dashboard
                </Link>
              )}
              <div className="flex items-center gap-2 ml-4 pl-4 border-l border-gray-700">
                {isAdmin ? (
                  <button
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-400/10 transition-all flex items-center gap-1.5"
                  >
                    <LogOut size={14} />
                    Logout
                  </button>
                ) : (
                  <button
                    onClick={() => setLoginModalOpen(true)}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-gold hover:text-gold hover:bg-gold/10 transition-all flex items-center gap-1.5"
                  >
                    <Shield size={14} />
                    Admin Login
                  </button>
                )}
              </div>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg text-gray-400 hover:text-gold hover:bg-white/5 transition-all"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => setMobileOpen(false)} />
            <div className="relative z-10 flex flex-col items-center justify-center h-full space-y-6">
              {links.map(({ href, label, icon: Icon }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`text-xl font-medium flex items-center gap-3 transition-all ${
                      isActive ? 'text-gold' : 'text-gray-400 hover:text-gold'
                    }`}
                  >
                    <Icon size={20} />
                    {label}
                  </Link>
                );
              })}
              {isAdmin && (
                <Link
                  href="/dashboard"
                  className={`text-xl font-medium flex items-center gap-3 transition-all ${
                    pathname.startsWith('/dashboard') ? 'text-emerald' : 'text-gray-400 hover:text-emerald'
                  }`}
                >
                  <Shield size={20} />
                  Dashboard
                </Link>
              )}
              <div className="border-t border-gray-700 pt-4 w-full flex justify-center">
                {isAdmin ? (
                  <button
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                    className="px-6 py-2 rounded-lg text-lg font-medium text-red-400 hover:text-red-300 hover:bg-red-400/10 transition-all flex items-center gap-2"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setLoginModalOpen(true);
                      setMobileOpen(false);
                    }}
                    className="px-6 py-2 rounded-lg text-lg font-medium text-gold hover:bg-gold/10 transition-all flex items-center gap-2"
                  >
                    <Shield size={18} />
                    Admin Login
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <LoginModal isOpen={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
    </>
  );
}
