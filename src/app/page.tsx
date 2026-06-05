'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Code, Users, ChevronDown, ExternalLink, Folder, Eye, User } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { FOUNDER } from '@/lib/constants';
import StatCounter from '@/components/StatCounter';
import ProfileSection from '@/components/ProfileSection';
import AdminAccessLink from '@/components/AdminAccessLink';
import type { Project } from '@/lib/types';

export default function HomePage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [stats, setStats] = useState({ projects: 0, files: 0, messages: 0, visitors: 0 });

  useEffect(() => {
    const fetchData = async () => {
      const { data: proj } = await supabase.from('projects').select('*').eq('visibility', 'public').limit(3);
      if (proj) setProjects(proj);

      const { count: pCount } = await supabase.from('projects').select('*', { count: 'exact', head: true }).eq('visibility', 'public').maybeSingle();
      const { count: fCount } = await supabase.from('files').select('*', { count: 'exact', head: true }).eq('visibility', 'public').maybeSingle();
      setStats({
        projects: (pCount as number) ?? 0,
        files: (fCount as number) ?? 0,
        messages: 0,
        visitors: 0,
      });
    };
    fetchData();
  }, []);

  return (
    <div className="relative">
      <AdminAccessLink />
      
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-gold/5 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative inline-block mb-8"
          >
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full mx-auto relative overflow-hidden glass-card p-1">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-gold/20 via-dark to-emerald/20 flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-gold/30 to-emerald/30 flex items-center justify-center">
                  <span className="text-5xl md:text-6xl font-display font-bold gold-text">BF</span>
                </div>
              </div>
            </div>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-2 rounded-full border border-gold/20"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-4 rounded-full border border-emerald/10"
              style={{ borderStyle: 'dashed' }}
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-7xl lg:text-8xl font-display font-bold mb-4"
          >
            <span className="gold-text">{FOUNDER.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto"
          >
            Rwandan innovator | AI Engineer | Automobile Technologist | Digital Creator
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link href="/projects" className="btn-primary flex items-center gap-2">
              <Folder size={18} />
              View Projects
              <ArrowRight size={16} />
            </Link>
            <Link href="/about" className="btn-secondary flex items-center gap-2">
              <User size={18} />
              About Me
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-16 flex flex-wrap justify-center gap-4"
          >
            {FOUNDER.skills.slice(0, 5).map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4 + i * 0.1 }}
                className="px-4 py-2 rounded-full text-xs font-medium glass border-gold/10 text-gray-300"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <ChevronDown size={24} className="text-gold/50 animate-bounce" />
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCounter end={stats.projects} label="Projects" icon={<Folder size={24} />} />
            <StatCounter end={stats.files} label="Files" icon={<Code size={24} />} />
            <StatCounter end={stats.messages} label="Messages" icon={<Users size={24} />} />
            <StatCounter end={stats.visitors} label="Visitors" icon={<Eye size={24} />} />
          </div>
        </div>
      </section>

      <section className="py-20">
        <ProfileSection />
      </section>

      {projects.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">Showcasing innovation and technical excellence</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {projects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="glass-card p-6 group"
                >
                  {project.cover_images?.[0] && (
                    <div className="w-full h-40 rounded-xl overflow-hidden mb-4">
                      <img src={project.cover_images[0]} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                  )}
                  <h3 className="text-lg font-display font-semibold text-white group-hover:text-gold transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mt-2 line-clamp-2">{project.description}</p>
                  {project.project_link && (
                    <a href={project.project_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gold text-sm mt-4 hover:underline">
                      View Project <ExternalLink size={14} />
                    </a>
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-8"
            >
              <Link href="/projects" className="btn-secondary inline-flex items-center gap-2">
                View All Projects <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:w-1/3"
            >
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-2xl mx-auto overflow-hidden glass-card p-1">
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-gold/20 via-dark to-emerald/20 flex items-center justify-center">
                  <span className="text-6xl font-display font-bold gold-text">BF</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:w-2/3 text-center md:text-left"
            >
              <h2 className="text-3xl font-display font-bold gold-text mb-4">From Kigali to the World</h2>
              <p className="text-gray-300 mb-4">
                I am {FOUNDER.name}, a passionate Rwandan innovator based in Kigali, combining
                automotive expertise with cutting-edge AI and web development to build solutions
                that make a difference.
              </p>
              <p className="text-gray-400 text-sm mb-6">{FOUNDER.education}</p>
              <Link href="/about" className="btn-primary inline-flex items-center gap-2">
                Read Full Story <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
