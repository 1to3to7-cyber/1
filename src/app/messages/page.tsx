'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, MessageSquare, CheckCircle, Clock, Trash2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import { FOUNDER } from '@/lib/constants';
import type { Message } from '@/lib/types';

export default function MessagesPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const { isAdmin } = useAuth();

  useEffect(() => {
    if (isAdmin) fetchMessages();
  }, [isAdmin]);

  const fetchMessages = async () => {
    const { data } = await supabase.from('messages').select('*').order('created_at', { ascending: false });
    if (data) setMessages(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    await supabase.from('messages').insert({
      name: form.name,
      email: form.email,
      subject: form.subject || 'New Message',
      message: form.message,
    });
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const markRead = async (id: string) => {
    await supabase.from('messages').update({ is_read: true }).eq('id', id);
    fetchMessages();
  };

  const deleteMessage = async (id: string) => {
    await supabase.from('messages').delete().eq('id', id);
    fetchMessages();
  };

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="section-title">Get in Touch</h1>
          <p className="section-subtitle">Have a question, project idea, or collaboration? I&apos;d love to hear from you.</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="space-y-4">
            <div className="glass-card p-5 flex items-start gap-4">
              <Mail size={20} className="text-gold shrink-0 mt-1" />
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Email</p>
                <a href={`mailto:${FOUNDER.contact.email}`} className="text-white text-sm hover:text-gold transition-colors">
                  {FOUNDER.contact.email}
                </a>
              </div>
            </div>
            <div className="glass-card p-5 flex items-start gap-4">
              <Phone size={20} className="text-gold shrink-0 mt-1" />
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Phone</p>
                {FOUNDER.contact.phone.map((p) => (
                  <p key={p} className="text-white text-sm">{p}</p>
                ))}
              </div>
            </div>
            <div className="glass-card p-5 flex items-start gap-4">
              <MapPin size={20} className="text-gold shrink-0 mt-1" />
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider">Location</p>
                <p className="text-white text-sm">{FOUNDER.location}</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-10 text-center"
              >
                <CheckCircle size={48} className="text-emerald mx-auto mb-4" />
                <h2 className="text-2xl font-display font-bold gold-text mb-2">Message Sent!</h2>
                <p className="text-gray-400 mb-6">Thank you for reaching out. I&apos;ll get back to you soon.</p>
                <button onClick={() => setSubmitted(false)} className="btn-secondary">
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="input-field"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Subject</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Message *</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    className="input-field resize-none"
                    required
                  />
                </div>
                <button type="submit" className="btn-primary flex items-center gap-2">
                  <Send size={16} /> Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Admin: Messages Panel */}
        {isAdmin && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-12"
          >
            <h2 className="text-2xl font-display font-bold gold-text mb-6 flex items-center gap-2">
              <MessageSquare size={24} /> Messages ({messages.length})
            </h2>
            <div className="space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`glass-card p-4 ${!msg.is_read ? 'border-gold/30' : ''}`}
                  onClick={() => !msg.is_read && markRead(msg.id)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-white">{msg.name}</span>
                        <span className="text-xs text-gray-500">{new Date(msg.created_at).toLocaleString()}</span>
                        {!msg.is_read && <span className="text-xs text-gold flex items-center gap-1"><Clock size={10} /> New</span>}
                      </div>
                      <p className="text-xs text-gray-400">{msg.email} {msg.subject && `| ${msg.subject}`}</p>
                      <p className="text-gray-300 text-sm mt-2">{msg.message}</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); deleteMessage(msg.id); }}
                      className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition-all shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
              {messages.length === 0 && <p className="text-gray-500 text-center py-8">No messages yet.</p>}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
