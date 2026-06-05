'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Lock, LogIn } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function AdminAccessLink() {
  const { isAdmin, logout } = useAuth();

  if (isAdmin) {
    return (
      <div className="fixed bottom-6 right-6 z-40 flex gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={logout}
          className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 transition-all text-sm font-medium flex items-center gap-2"
        >
          <Lock size={16} />
          Logout
        </motion.button>
        <Link href="/dashboard">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 rounded-lg bg-gold/20 hover:bg-gold/30 text-gold border border-gold/30 transition-all text-sm font-medium flex items-center gap-2"
          >
            <LogIn size={16} />
            Dashboard
          </motion.button>
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 right-6 z-40"
    >
      <Link href="/?login=required">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 rounded-lg bg-gold/20 hover:bg-gold/30 text-gold border border-gold/30 transition-all text-sm font-medium flex items-center gap-2 backdrop-blur-md"
        >
          <LogIn size={16} />
          Admin Access
        </motion.button>
      </Link>
    </motion.div>
  );
}
