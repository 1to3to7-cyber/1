'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderKanban, FileText, MessageSquare, Eye, Activity, Users } from 'lucide-react';
import { adminApi } from '@/lib/admin-api';
import { FOUNDER, APP_NAME } from '@/lib/constants';

export default function DashboardPage() {
  const [stats, setStats] = useState({ projects: 0, files: 0, messages: 0, visitors: 0, comments: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [projects, files, messages, visitors, comments] = await Promise.all([
          adminApi.get('/api/admin/projects'),
          adminApi.get('/api/admin/files'),
          adminApi.get('/api/admin/messages'),
          adminApi.get('/api/admin/visitors?limit=1'),
          adminApi.get('/api/admin/comments'),
        ]);
        setStats({
          projects: projects?.length || 0,
          files: files?.length || 0,
          messages: messages?.length || 0,
          visitors: visitors?.length || 0,
          comments: comments?.length || 0,
        });
      } catch {}
    };
    fetchStats();
  }, []);

  const kpis = [
    { label: 'Projects', value: stats.projects, icon: FolderKanban, color: 'text-gold', bg: 'bg-gold/10' },
    { label: 'Files', value: stats.files, icon: FileText, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'Messages', value: stats.messages, icon: MessageSquare, color: 'text-emerald', bg: 'bg-emerald/10' },
    { label: 'Visitors', value: stats.visitors, icon: Eye, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { label: 'Comments', value: stats.comments, icon: Users, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  ];

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center">
            <span className="text-dark font-black text-sm">BF</span>
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold gold-text">Welcome back, Admin</h1>
            <p className="text-gray-400 text-sm">{APP_NAME} Dashboard — {FOUNDER.name}</p>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-8">
        {kpis.map((kpi, i) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }} className="glass-card p-5">
            <div className={`w-10 h-10 rounded-xl ${kpi.bg} flex items-center justify-center mb-3`}>
              <kpi.icon size={20} className={kpi.color} />
            </div>
            <div className={`text-2xl font-display font-bold ${kpi.color}`}>{kpi.value}</div>
            <div className="text-gray-400 text-xs mt-1">{kpi.label}</div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-8 grid md:grid-cols-3 gap-4">
        {[
          { href: '/dashboard/projects', label: 'Manage Projects', desc: 'Add, edit, or remove projects', icon: FolderKanban },
          { href: '/dashboard/files', label: 'Manage Files', desc: 'Upload and organize files', icon: FileText },
          { href: '/dashboard/connections', label: 'AI Connections', desc: 'Configure AI service integrations', icon: Activity },
        ].map((item) => (
          <a key={item.href} href={item.href} className="glass-card p-6 group hover:border-gold/30">
            <item.icon size={24} className="text-gold mb-3 group-hover:scale-110 transition-transform" />
            <h3 className="font-display font-semibold text-white group-hover:text-gold transition-colors">{item.label}</h3>
            <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
          </a>
        ))}
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-8 glass-card p-6">
        <h3 className="text-lg font-display font-semibold text-white mb-4 flex items-center gap-2">
          <Activity size={18} className="text-gold" /> Quick Overview
        </h3>
        <div className="space-y-3">
          <p className="text-gray-400 text-sm">
            Total projects: <span className="text-white font-medium">{stats.projects}</span> |
            Total files: <span className="text-white font-medium">{stats.files}</span> |
            Messages: <span className="text-white font-medium">{stats.messages}</span>
          </p>
          <p className="text-gray-500 text-xs">Use the sidebar to navigate between sections.</p>
        </div>
      </motion.div>
    </div>
  );
}
