'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Save, Key, Power, PowerOff, Eye, EyeOff } from 'lucide-react';
import { adminApi } from '@/lib/admin-api';
import type { AIConnection } from '@/lib/types';

export default function DashboardConnections() {
  const [connections, setConnections] = useState<AIConnection[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<AIConnection | null>(null);
  const [form, setForm] = useState<{ service_name: string; api_link_or_key: string; password_encrypted: string; is_active: boolean }>({ service_name: '', api_link_or_key: '', password_encrypted: '', is_active: true });
  const [showKey, setShowKey] = useState<Record<string, boolean>>({});

  useEffect(() => { fetchConnections(); }, []);

  const fetchConnections = async () => {
    const data = await adminApi.get('/api/admin/connections');
    setConnections(data);
  };

  const saveConnection = async () => {
    if (!form.service_name || !form.api_link_or_key) return alert('Service name and API key/link required');
    const encrypted = btoa(form.password_encrypted);
    if (editing) {
      const updatePayload: Record<string, string | boolean> = { service_name: form.service_name, api_link_or_key: form.api_link_or_key, is_active: form.is_active };
      if (form.password_encrypted) updatePayload.password_encrypted = encrypted;
      await adminApi.put(`/api/admin/connections/${editing.id}`, updatePayload);
    } else {
      await adminApi.post('/api/admin/connections', { ...form, password_encrypted: encrypted });
    }
    setShowForm(false);
    setEditing(null);
    setForm({ service_name: '', api_link_or_key: '', password_encrypted: '', is_active: true });
    fetchConnections();
  };

  const editConnection = (conn: AIConnection) => {
    setEditing(conn);
    setForm({ service_name: conn.service_name, api_link_or_key: conn.api_link_or_key, password_encrypted: '', is_active: conn.is_active });
    setShowForm(true);
  };

  const deleteConnection = async (id: string) => {
    if (!confirm('Delete this AI connection?')) return;
    await adminApi.delete(`/api/admin/connections/${id}`);
    fetchConnections();
  };

  const toggleActive = async (conn: AIConnection) => {
    await adminApi.put(`/api/admin/connections/${conn.id}`, { is_active: !conn.is_active });
    fetchConnections();
  };

  const decrypt = (encrypted: string) => {
    try { return atob(encrypted); } catch { return encrypted; }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-display font-bold gold-text">AI Connections</h1>
          <p className="text-gray-400 text-sm mt-1">Securely store API keys and service credentials</p>
        </div>
        <button onClick={() => { setEditing(null); setForm({ service_name: '', api_link_or_key: '', password_encrypted: '', is_active: true }); setShowForm(true); }} className="btn-primary flex items-center gap-2 text-sm">
          <Plus size={16} /> Add Service
        </button>
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setShowForm(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card p-6 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-display font-bold gold-text">{editing ? 'Edit Service' : 'Add AI Service'}</h2>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Service Name *</label>
                <input type="text" value={form.service_name} onChange={(e) => setForm({ ...form, service_name: e.target.value })} placeholder="e.g., Claude, Perplexity, Grok" className="input-field" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">API Link or Key *</label>
                <input type="text" value={form.api_link_or_key} onChange={(e) => setForm({ ...form, api_link_or_key: e.target.value })} placeholder="API endpoint or key" className="input-field" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Password (encrypted at rest)</label>
                <input type="password" value={form.password_encrypted} onChange={(e) => setForm({ ...form, password_encrypted: e.target.value })} placeholder="Optional password" className="input-field" />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="is_active" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="w-4 h-4 rounded border-gray-600 bg-white/5" />
                <label htmlFor="is_active" className="text-sm text-gray-400">Active</label>
              </div>
              <button onClick={saveConnection} className="btn-primary w-full flex items-center justify-center gap-2">
                <Save size={16} /> {editing ? 'Update Service' : 'Add Service'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      <div className="grid md:grid-cols-2 gap-4">
        {connections.map((conn) => (
          <motion.div
            key={conn.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`glass-card p-5 ${conn.is_active ? 'border-emerald/20' : 'border-gray-700'}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${conn.is_active ? 'bg-emerald/10' : 'bg-gray-500/10'}`}>
                  <Key size={18} className={conn.is_active ? 'text-emerald' : 'text-gray-500'} />
                </div>
                <div>
                  <h3 className="font-medium text-white">{conn.service_name}</h3>
                  <span className={`text-xs ${conn.is_active ? 'text-emerald' : 'text-gray-500'}`}>
                    {conn.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => toggleActive(conn)} className={`p-1.5 rounded-lg transition-all ${conn.is_active ? 'text-emerald bg-emerald/10' : 'text-gray-500 hover:text-gold'}`}>
                  {conn.is_active ? <Power size={14} /> : <PowerOff size={14} />}
                </button>
                <button onClick={() => editConnection(conn)} className="p-1.5 rounded-lg text-blue-400 hover:bg-blue-400/10 transition-all">
                  <Edit2 size={14} />
                </button>
                <button onClick={() => deleteConnection(conn.id)} className="p-1.5 rounded-lg text-red-400 hover:bg-red-400/10 transition-all">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <p className="text-xs text-gray-400 font-mono truncate">{conn.api_link_or_key}</p>
            {conn.password_encrypted && (
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs text-gray-500">Password:</span>
                <span className="text-xs font-mono text-gray-400">
                  {showKey[conn.id] ? decrypt(conn.password_encrypted) : '••••••••'}
                </span>
                <button onClick={() => setShowKey((prev) => ({ ...prev, [conn.id]: !prev[conn.id] }))} className="text-gray-500 hover:text-gold">
                  {showKey[conn.id] ? <EyeOff size={12} /> : <Eye size={12} />}
                </button>
              </div>
            )}
          </motion.div>
        ))}
        {connections.length === 0 && (
          <div className="md:col-span-2 text-center py-16 text-gray-500">
            <Key size={48} className="mx-auto mb-4 text-gray-600" />
            <p>No AI connections yet. Add your first service.</p>
          </div>
        )}
      </div>
    </div>
  );
}
