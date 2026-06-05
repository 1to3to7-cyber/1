'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LogIn, Maximize2 } from 'lucide-react';

export default function ProfileSection() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="relative w-full max-w-2xl mx-auto px-4 py-12"
    >
      <div className="glass-card p-8 rounded-3xl border border-gold/20">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Profile Image - Responsive */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex-shrink-0"
          >
            <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden border-4 border-gold/40 shadow-lg shadow-gold/20">
              <Image
                src="/profile.jpg"
                alt="BIZIMANA FILS - Profile"
                fill
                className="object-cover"
                priority
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/0 to-gold/30 opacity-0 hover:opacity-100 transition-opacity duration-300" />
            </div>
          </motion.div>

          {/* Profile Info */}
          <div className="flex-1 text-center md:text-left">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl md:text-4xl font-display font-bold gold-text mb-2"
            >
              BIZIMANA FILS
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg text-gray-300 mb-4 leading-relaxed"
            >
              Rwandan innovator combining automotive expertise with AI and web development.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-3 mb-6"
            >
              <div className="flex items-center gap-3 text-gray-400">
                <div className="w-2 h-2 rounded-full bg-gold" />
                <span>Electrical Vehicle Technician</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <div className="w-2 h-2 rounded-full bg-gold" />
                <span>AI & Automation Engineer</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <div className="w-2 h-2 rounded-full bg-gold" />
                <span>Digital Solutions Builder</span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <Link href="/projects" className="btn-primary flex items-center justify-center gap-2">
                <Maximize2 size={18} />
                View Projects
              </Link>
              <Link href="/?login=required" className="btn-primary-outline flex items-center justify-center gap-2">
                <LogIn size={18} />
                Admin Access
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
