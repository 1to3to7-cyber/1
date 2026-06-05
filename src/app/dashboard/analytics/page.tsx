'use client';

import { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import { adminApi } from '@/lib/admin-api';
import type { Visitor } from '@/lib/types';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, BarChart, Bar } from 'recharts';

export default function DashboardAnalytics() {
  const [visitors, setVisitors] = useState<Visitor[]>([]);

  useEffect(() => {
    const fetchVisitors = async () => {
      const data = await adminApi.get('/api/admin/visitors?limit=1000');
      setVisitors(data);
    };
    fetchVisitors();
  }, []);

  const total = visitors.length;
  const browsers = visitors.reduce<Record<string, number>>((acc, v) => {
    acc[v.browser || 'Unknown'] = (acc[v.browser || 'Unknown'] || 0) + 1;
    return acc;
  }, {});
  const devices = visitors.reduce<Record<string, number>>((acc, v) => {
    acc[v.device || 'Unknown'] = (acc[v.device || 'Unknown'] || 0) + 1;
    return acc;
  }, {});

  const dailyVisits = visitors.reduce<Record<string, number>>((acc, v) => {
    const d = new Date(v.timestamp).toLocaleDateString();
    acc[d] = (acc[d] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(dailyVisits).slice(-30).map(([date, count]) => ({ date, visitors: count }));
  const browserData = Object.entries(browsers).map(([name, value]) => ({ name, value }));
  const deviceData = Object.entries(devices).map(([name, value]) => ({ name, value }));
  const COLORS = ['#D4AF37', '#50C878', '#3B82F6', '#EF4444', '#8B5CF6', '#F59E0B', '#EC4899'];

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
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold gold-text">Analytics</h1>
        <button onClick={exportCSV} className="btn-secondary flex items-center gap-2 text-sm">
          <Download size={16} /> Export CSV
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="glass-card p-4 text-center">
          <div className="text-3xl font-display font-bold gold-text">{total}</div>
          <div className="text-gray-400 text-xs">Total Visits</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-3xl font-display font-bold text-emerald">{Object.keys(browsers).length}</div>
          <div className="text-gray-400 text-xs">Browsers</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-3xl font-display font-bold text-blue-400">{Object.keys(devices).length}</div>
          <div className="text-gray-400 text-xs">Devices</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-3xl font-display font-bold text-purple-400">{visitors.filter((v) => new Date(v.timestamp).toDateString() === new Date().toDateString()).length}</div>
          <div className="text-gray-400 text-xs">Today</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="glass-card p-6">
          <h3 className="text-white font-display font-semibold mb-4">Visits Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333" />
              <XAxis dataKey="date" tick={{ fill: '#999', fontSize: 10 }} />
              <YAxis tick={{ fill: '#999', fontSize: 10 }} />
              <Tooltip contentStyle={{ background: '#1C1C1C', border: '1px solid rgba(212,175,55,0.2)', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="visitors" stroke="#D4AF37" strokeWidth={2} dot={{ fill: '#D4AF37' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="glass-card p-6">
          <h3 className="text-white font-display font-semibold mb-4">Browsers</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              <Pie data={browserData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, percent }: any) => `${name || ''} ${((percent || 0) * 100).toFixed(0)}%`}>
                {browserData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1C1C1C', border: '1px solid rgba(212,175,55,0.2)', borderRadius: '8px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-white font-display font-semibold mb-4">Devices</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={deviceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis dataKey="name" tick={{ fill: '#999' }} />
            <YAxis tick={{ fill: '#999' }} />
            <Tooltip contentStyle={{ background: '#1C1C1C', border: '1px solid rgba(212,175,55,0.2)', borderRadius: '8px' }} />
            <Bar dataKey="value" fill="#50C878" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
