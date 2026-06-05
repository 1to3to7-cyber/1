'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FOUNDER, APP_NAME } from '@/lib/constants';
import { Globe, Mail, Phone, MapPin, Link as LinkIcon, MessageCircle, Camera, Music, Video, Tv } from 'lucide-react';

const socialLinks = [
  { icon: LinkIcon, href: FOUNDER.social.linkedin, label: 'LinkedIn' },
  { icon: MessageCircle, href: FOUNDER.social.x, label: 'X' },
  { icon: Camera, href: FOUNDER.social.instagram, label: 'Instagram' },
  { icon: Music, href: FOUNDER.social.tiktok, label: 'TikTok' },
  { icon: Video, href: FOUNDER.social.threads, label: 'Threads' },
  { icon: Tv, href: FOUNDER.social.twitch, label: 'Twitch' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-gold/10 bg-black/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-lg overflow-hidden bg-gradient-to-br from-gold to-yellow-600 flex items-center justify-center">
                <Image 
                  src="/logo.png" 
                  alt="BIZIMANA FILS" 
                  width={40} 
                  height={40} 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-display font-bold text-lg gold-text">{APP_NAME}</span>
            </Link>
            <p className="text-gray-400 text-sm max-w-md mb-4">
              African innovation meets global technology. Building the future through AI, 
              automotive expertise, and creative digital solutions from Kigali, Rwanda.
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/30 transition-all"
                  title={label}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-gold mb-4">Quick Links</h4>
            <div className="space-y-3">
              {['/', '/about', '/projects', '/files'].map((href) => (
                <Link
                  key={href}
                  href={href}
                  className="block text-sm text-gray-400 hover:text-gold transition-colors"
                >
                  {href === '/' ? 'Home' : href.slice(1).charAt(0).toUpperCase() + href.slice(2)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-gold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-gold shrink-0" />
                <span>Kigali, Rwanda</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-gold shrink-0" />
                <a href={`mailto:${FOUNDER.contact.email}`} className="hover:text-gold transition-colors">
                  {FOUNDER.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-gold shrink-0" />
                <span>{FOUNDER.contact.phone[0]}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={14} className="text-gold shrink-0" />
                <span>Kinyarwanda, English</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gold/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Built with passion in Kigali, Rwanda 🇷🇼
          </p>
        </div>
      </div>
    </footer>
  );
}
