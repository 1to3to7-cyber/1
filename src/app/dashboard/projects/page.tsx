'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, Eye, EyeOff, X, Save, ImagePlus } from 'lucide-react';
import { adminApi } from '@/lib/admin-api';
import type { Project } from '@/lib/types';

export default function DashboardProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Project | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', project_link: '', category: 'Web', visibility: 'public' as 'public' | 'private',
    hidden_password: '', cover_images: [] as string[],
  });
  const [uploading, setUploading] = useState(false);

  useEffect(() => { fetchProjects(); }, []);

  const fetchProjects = async () => {
    const data = await adminApi.get('/api/admin/projects');
    setProjects(data);
  };

  const uploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.url) setForm((prev) => ({ ...prev, cover_images: [...prev.cover_images, data.url] }));
      else alert('Upload failed');
    } catch { alert('Upload failed'); }
    setUploading(false);
  };

  const removeImage = (index: number) => {
    setForm((prev) => ({ ...prev, cover_images: prev.cover_images.filter((_, i) => i !== index) }));
  };

  const saveProject = async () => {
    if (!form.title || !form.description) return alert('Title and description required');
    if (editing) {
      await adminApi.put(`/api/admin/projects/${editing.id}`, form);
    } else {
      await adminApi.post('/api/admin/projects', form);
    }
    setShowForm(false);
    setEditing(null);
    setForm({ title: '', description: '', project_link: '', category: 'Web', visibility: 'public', hidden_password: '', cover_images: [] });
    fetchProjects();
  };

  const editProject = (project: Project) => {
    setEditing(project);
    setForm({
      title: project.title, description: project.description, project_link: project.project_link || '',
      category: project.category, visibility: project.visibility, hidden_password: project.hidden_password || '',
      cover_images: project.cover_images || [],
    });
    setShowForm(true);
  };

  const deleteProject = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    await adminApi.delete(`/api/admin/projects/${id}`);
    fetchProjects();
  };

  const toggleVisibility = async (project: Project) => {
    const newVis = project.visibility === 'public' ? 'private' : 'public';
    await adminApi.put(`/api/admin/projects/${project.id}`, { visibility: newVis });
    fetchProjects();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold gold-text">Manage Projects</h1>
        <button onClick={() => { setEditing(null); setForm({ title: '', description: '', project_link: '', category: 'Web', visibility: 'public', hidden_password: '', cover_images: [] }); setShowForm(true); }} className="btn-primary flex items-center gap-2 text-sm">
          <Plus size={16} /> New Project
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
            className="glass-card p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-display font-bold gold-text">{editing ? 'Edit Project' : 'New Project'}</h2>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Title *</label>
                <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Description *</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} className="input-field resize-none" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Project Link</label>
                <input type="url" value={form.project_link} onChange={(e) => setForm({ ...form, project_link: e.target.value })} className="input-field" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input-field">
                    {['Web', 'AI', 'Automotive', 'Mobile', 'Design', 'Other'].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Visibility</label>
                  <select value={form.visibility} onChange={(e) => setForm({ ...form, visibility: e.target.value as 'public' | 'private' })} className="input-field">
                    <option value="public">Public</option>
                    <option value="private">Private</option>
                  </select>
                </div>
              </div>
              {form.visibility === 'private' && (
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Password (optional)</label>
                  <input type="text" value={form.hidden_password} onChange={(e) => setForm({ ...form, hidden_password: e.target.value })} className="input-field" />
                </div>
              )}
              <div>
                <label className="block text-xs text-gray-400 mb-1">Cover Images</label>
                <label className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-dashed border-white/10 cursor-pointer hover:border-gold/30 transition-all">
                  <ImagePlus size={18} className="text-gold" />
                  <span className="text-sm text-gray-400">{uploading ? 'Uploading...' : 'Add Image'}</span>
                  <input type="file" accept="image/*" onChange={uploadImage} className="hidden" disabled={uploading} />
                </label>
                {form.cover_images.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {form.cover_images.map((url, i) => (
                      <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden group">
                        <img src={url} alt="" className="w-full h-full object-cover" />
                        <button onClick={() => removeImage(i)} className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <X size={14} className="text-red-400" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <button onClick={saveProject} className="btn-primary w-full flex items-center justify-center gap-2">
                <Save size={16} /> {editing ? 'Update Project' : 'Create Project'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      <div className="space-y-3">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-4 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 flex-1 min-w-0">
              {project.cover_images?.[0] && (
                <img src={project.cover_images[0]} alt="" className="w-12 h-12 rounded-lg object-cover shrink-0" />
              )}
              <div className="min-w-0">
                <h3 className="text-sm font-medium text-white truncate">{project.title}</h3>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>{project.category}</span>
                  <span>{new Date(project.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => toggleVisibility(project)} className={`p-2 rounded-lg transition-all ${project.visibility === 'public' ? 'text-emerald bg-emerald/10' : 'text-red-400 bg-red-400/10'}`} title={project.visibility}>
                {project.visibility === 'public' ? <Eye size={14} /> : <EyeOff size={14} />}
              </button>
              <button onClick={() => editProject(project)} className="p-2 rounded-lg text-blue-400 bg-blue-400/10 hover:bg-blue-400/20 transition-all">
                <Edit2 size={14} />
              </button>
              <button onClick={() => deleteProject(project.id)} className="p-2 rounded-lg text-red-400 bg-red-400/10 hover:bg-red-400/20 transition-all">
                <Trash2 size={14} />
              </button>
            </div>
          </motion.div>
        ))}
        {projects.length === 0 && <p className="text-gray-500 text-center py-10">No projects yet.</p>}
      </div>
    </div>
  );
}
