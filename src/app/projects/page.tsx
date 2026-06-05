'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ExternalLink, X, ChevronLeft, ChevronRight, Eye, EyeOff, Calendar, User } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import type { Project, Comment } from '@/lib/types';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [selected, setSelected] = useState<Project | null>(null);
  const [imageIdx, setImageIdx] = useState(0);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentForm, setCommentForm] = useState({ name: '', email: '', content: '' });
  const { isAdmin } = useAuth();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    let query = supabase.from('projects').select('*');
    if (!isAdmin) query = query.eq('visibility', 'public');
    query = query.order('created_at', { ascending: false });
    const { data } = await query;
    if (data) setProjects(data);
  };

  const filtered = projects.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || p.category === category;
    return matchesSearch && matchesCategory;
  });

  const categories = Array.from(new Set(projects.map((p) => p.category)));

  const openProject = async (project: Project) => {
    setSelected(project);
    setImageIdx(0);
    const { data } = await supabase.from('comments').select('*').eq('project_id', project.id).eq('is_approved', true);
    if (data) setComments(data);
  };

  const submitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !commentForm.name || !commentForm.email || !commentForm.content) return;
    await supabase.from('comments').insert({
      project_id: selected.id,
      ...commentForm,
      is_approved: false,
    });
    setCommentForm({ name: '', email: '', content: '' });
    alert('Comment submitted for approval!');
  };

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="section-title">Projects</h1>
          <p className="section-subtitle">Explore my work in AI, automotive tech, and digital innovation</p>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="input-field pl-10"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-field md:w-48"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => openProject(project)}
                className="glass-card p-5 cursor-pointer group"
              >
                {project.cover_images?.[0] && (
                  <div className="w-full h-44 rounded-xl overflow-hidden mb-4">
                    <img
                      src={project.cover_images[0]}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-display font-semibold text-white group-hover:text-gold transition-colors">
                    {project.title}
                  </h3>
                  {project.visibility === 'private' && (
                    <EyeOff size={14} className="text-red-400 shrink-0 mt-1" />
                  )}
                  {project.visibility === 'public' && (
                    <Eye size={14} className="text-emerald shrink-0 mt-1" />
                  )}
                </div>
                <p className="text-gray-400 text-sm mt-2 line-clamp-2">{project.description}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-gold bg-gold/10 px-2 py-1 rounded">{project.category}</span>
                  <span className="text-xs text-gray-500">{new Date(project.created_at).toLocaleDateString()}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p>No projects found</p>
          </div>
        )}

        {/* Project Modal */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setSelected(null)} />
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="relative glass-card p-6 md:p-8 w-full max-w-3xl max-h-[90vh] overflow-y-auto"
              >
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all z-10"
                >
                  <X size={18} />
                </button>

                {/* Image Gallery */}
                {selected.cover_images && selected.cover_images.length > 0 && (
                  <div className="relative h-56 md:h-72 rounded-xl overflow-hidden mb-6">
                    <img
                      src={selected.cover_images[imageIdx]}
                      alt={selected.title}
                      className="w-full h-full object-cover"
                    />
                    {selected.cover_images.length > 1 && (
                      <>
                        <button
                          onClick={() => setImageIdx((i) => (i === 0 ? selected.cover_images.length - 1 : i - 1))}
                          className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70"
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          onClick={() => setImageIdx((i) => (i === selected.cover_images.length - 1 ? 0 : i + 1))}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70"
                        >
                          <ChevronRight size={18} />
                        </button>
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                          {selected.cover_images.map((_, i) => (
                            <button
                              key={i}
                              onClick={() => setImageIdx(i)}
                              className={`w-2 h-2 rounded-full transition-all ${i === imageIdx ? 'bg-gold w-4' : 'bg-white/50'}`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}

                <h2 className="text-2xl font-display font-bold gold-text mb-2">{selected.title}</h2>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs text-gold bg-gold/10 px-2 py-1 rounded">{selected.category}</span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Calendar size={12} /> {new Date(selected.created_at).toLocaleDateString()}
                  </span>
                  {selected.visibility === 'private' && (
                    <span className="text-xs text-red-400 flex items-center gap-1"><EyeOff size={12} /> Private</span>
                  )}
                </div>
                <p className="text-gray-300 leading-relaxed mb-4">{selected.description}</p>

                {selected.project_link && (
                  <a
                    href={selected.project_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center gap-2 text-sm mb-8"
                  >
                    <ExternalLink size={16} /> Visit Project
                  </a>
                )}

                {/* Comments */}
                <div className="border-t border-gold/10 pt-6">
                  <h3 className="text-lg font-display font-semibold text-white mb-4">Comments</h3>
                  {comments.length === 0 && <p className="text-gray-500 text-sm mb-4">No comments yet.</p>}
                  <div className="space-y-3 mb-6">
                    {comments.map((c) => (
                      <div key={c.id} className="glass p-3 rounded-lg">
                        <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                          <User size={12} /> {c.name}
                        </div>
                        <p className="text-gray-300 text-sm">{c.content}</p>
                      </div>
                    ))}
                  </div>

                  <form onSubmit={submitComment} className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={commentForm.name}
                        onChange={(e) => setCommentForm({ ...commentForm, name: e.target.value })}
                        placeholder="Your Name"
                        className="input-field text-sm"
                        required
                      />
                      <input
                        type="email"
                        value={commentForm.email}
                        onChange={(e) => setCommentForm({ ...commentForm, email: e.target.value })}
                        placeholder="Your Email"
                        className="input-field text-sm"
                        required
                      />
                    </div>
                    <textarea
                      value={commentForm.content}
                      onChange={(e) => setCommentForm({ ...commentForm, content: e.target.value })}
                      placeholder="Write a comment..."
                      rows={3}
                      className="input-field text-sm resize-none"
                      required
                    />
                    <button type="submit" className="btn-primary text-sm">Submit Comment</button>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
