'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Mail, MailOpen } from 'lucide-react';
import { adminApi } from '@/lib/admin-api';
import type { Message } from '@/lib/types';

export default function DashboardMessages() {
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => { fetchMessages(); }, []);

  const fetchMessages = async () => {
    const data = await adminApi.get('/api/admin/messages');
    setMessages(data);
  };

  const markRead = async (id: string) => {
    await adminApi.put(`/api/admin/messages/${id}`, { is_read: true });
    fetchMessages();
  };

  const markUnread = async (id: string) => {
    await adminApi.put(`/api/admin/messages/${id}`, { is_read: false });
    fetchMessages();
  };

  const deleteMessage = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    await adminApi.delete(`/api/admin/messages/${id}`);
    fetchMessages();
  };

  return (
    <div>
      <h1 className="text-2xl font-display font-bold gold-text mb-6">Messages</h1>
      <div className="space-y-3">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`glass-card p-5 ${!msg.is_read ? 'border-gold/30' : ''}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-white">{msg.name}</span>
                  <span className="text-xs text-gray-500">{new Date(msg.created_at).toLocaleString()}</span>
                  {!msg.is_read && <span className="w-2 h-2 rounded-full bg-gold" />}
                </div>
                <p className="text-xs text-gray-400">{msg.email} {msg.subject && `| ${msg.subject}`}</p>
                <p className="text-gray-300 text-sm mt-3 whitespace-pre-wrap">{msg.message}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {msg.is_read ? (
                  <button onClick={() => markUnread(msg.id)} className="p-2 rounded-lg text-gray-500 hover:text-gold hover:bg-gold/10 transition-all" title="Mark unread">
                    <Mail size={14} />
                  </button>
                ) : (
                  <button onClick={() => markRead(msg.id)} className="p-2 rounded-lg text-emerald bg-emerald/10 hover:bg-emerald/20 transition-all" title="Mark read">
                    <MailOpen size={14} />
                  </button>
                )}
                <button onClick={() => deleteMessage(msg.id)} className="p-2 rounded-lg text-red-400 bg-red-400/10 hover:bg-red-400/20 transition-all">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
        {messages.length === 0 && <p className="text-gray-500 text-center py-10">No messages yet.</p>}
      </div>
    </div>
  );
}
