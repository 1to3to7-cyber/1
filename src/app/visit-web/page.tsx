'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Monitor, Globe, Smartphone, Activity, Download } from 'lucide-react';
import { adminApi } from '@/lib/admin-api';
import { useAuth } from '@/context/AuthContext';
import LoginModal from '@/components/LoginModal';
import type { Visitor } from '@/lib/types';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

export default function VisitWebPage() {
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const { isAdmin, loading } = useAuth();

  useEffect(() => {
    if (isAdmin) fetchVisitors();
  }, [isAdmin]);

  const fetchVisitors = async () => {
    try {
      const data = await adminApi.get('/api/admin/visitors?limit=500');
      setVisitors(data);
    } catch {}
  };

  if (loading) return <div className="pt-24 text-center text-gray-500">Loading...</div>;

  if (!isAdmin) {
    return (
      <div className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-20">
            <BarChart3 size={64} className="mx-auto mb-6 text-gold/50" />
            <h1 className="section-title">Visitor Analytics</h1>
            <p className="section-subtitle mb-8">This page tracks anonymous visitor data for analytics purposes.</p>
            <button onClick={() => setIsLoginOpen(true)} className="btn-primary">Admin Login to View Analytics</button>
          </motion.div>
          <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
        </div>
      </div>
    );
  }

  const totalVisitors = visitors.length;
  const today = new Date().toDateString();
  const todayVisitors = visitors.filter((v) => new Date(v.timestamp).toDateString() === today).length;

  const browsers = visitors.reduce<Record<string, number>>((acc, v) => {
    const b = v.browser || 'Unknown';
    acc[b] = (acc[b] || 0) + 1;
    return acc;
  }, {});

  const devices = visitors.reduce<Record<string, number>>((acc, v) => {
    const d = v.device || 'Unknown';
    acc[d] = (acc[d] || 0) + 1;
    return acc;
  }, {});

  const browserData = Object.entries(browsers).map(([name, value]) => ({ name, value }));
  const deviceData = Object.entries(devices).map(([name, value]) => ({ name, value }));

  const dailyVisits = visitors.reduce<Record<string, number>>((acc, v) => {
    const day = new Date(v.timestamp).toLocaleDateString();
    acc[day] = (acc[day] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(dailyVisits).slice(-14).map(([date, count]) => ({ date, visitors: count }));

  const COLORS = ['#D4AF37', '#50C878', '#3B82F6', '#EF4444', '#8B5CF6', '#F59E0B'];

  const exportCSV = () => {
    const headers = 'IP,Device,Browser,Location,Path,Timestamp\n';
    const rows = visitors.map((v) => `${v.ip},${v.device},${v.browser},${v.location},${v.path},${v.timestamp}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'visitors.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-title text-left">Analytics Dashboard</h1>
            <p className="section-subtitle text-left">Visitor tracking and insights</p>
          </div>
          <button onClick={exportCSV} className="btn-secondary flex items-center gap-2 text-sm">
            <Download size={16} /> Export CSV
          </button>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-5 text-center">
            <Globe size={24} className="mx-auto mb-2 text-gold" />
            <div className="text-2xl font-display font-bold gold-text">{totalVisitors}</div>
            <div className="text-gray-400 text-xs">Total Visitors</div>
          </div>
          <div className="glass-card p-5 text-center">
            <Activity size={24} className="mx-auto mb-2 text-emerald" />
            <div className="text-2xl font-display font-bold text-emerald">{todayVisitors}</div>
            <div className="text-gray-400 text-xs">Today</div>
          </div>
          <div className="glass-card p-5 text-center">
            <Monitor size={24} className="mx-auto mb-2 text-blue-400" />
            <div className="text-2xl font-display font-bold text-blue-400">{browserData.length}</div>
            <div className="text-gray-400 text-xs">Browsers</div>
          </div>
          <div className="glass-card p-5 text-center">
            <Smartphone size={24} className="mx-auto mb-2 text-purple-400" />
            <div className="text-2xl font-display font-bold text-purple-400">{deviceData.length}</div>
            <div className="text-gray-400 text-xs">Devices</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="glass-card p-6">
            <h3 className="text-lg font-display font-semibold text-white mb-4">Visitors (Last 14 Days)</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="date" tick={{ fill: '#999', fontSize: 10 }} />
                <YAxis tick={{ fill: '#999', fontSize: 10 }} />
                <Tooltip contentStyle={{ background: '#1C1C1C', border: '1px solid rgba(212,175,55,0.2)', borderRadius: '8px' }} labelStyle={{ color: '#D4AF37' }} />
                <Line type="monotone" dataKey="visitors" stroke="#D4AF37" strokeWidth={2} dot={{ fill: '#D4AF37' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-lg font-display font-semibold text-white mb-4">Browsers</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                <Pie data={browserData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label={({ name, percent }: any) => `${name || ''} ${((percent || 0) * 100).toFixed(0)}%`}>
                  {browserData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#1C1C1C', border: '1px solid rgba(212,175,55,0.2)', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card overflow-hidden">
          <div className="p-4 border-b border-gold/10">
            <h3 className="text-lg font-display font-semibold text-white">Recent Visitors</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-400 border-b border-gold/10">
                  <th className="text-left p-3 font-medium">IP</th>
                  <th className="text-left p-3 font-medium">Device</th>
                  <th className="text-left p-3 font-medium">Browser</th>
                  <th className="text-left p-3 font-medium">Location</th>
                  <th className="text-left p-3 font-medium">Path</th>
                  <th className="text-left p-3 font-medium">Time</th>
                </tr>
              </thead>
              <tbody>
                {visitors.slice(0, 50).map((v) => (
                  <tr key={v.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-3 text-gray-300 font-mono text-xs">{v.ip}</td>
                    <td className="p-3 text-gray-300 text-xs">{v.device}</td>
                    <td className="p-3 text-gray-300 text-xs">{v.browser}</td>
                    <td className="p-3 text-gray-300 text-xs">{v.location}</td>
                    <td className="p-3 text-gray-300 text-xs">{v.path}</td>
                    <td className="p-3 text-gray-500 text-xs">{new Date(v.timestamp).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
