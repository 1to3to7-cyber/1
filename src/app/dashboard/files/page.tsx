'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, Eye, EyeOff, X, Save, Upload } from 'lucide-react';
import { adminApi } from '@/lib/admin-api';
import type { FileItem } from '@/lib/types';

export default function DashboardFiles() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<FileItem | null>(null);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', visibility: 'public' as 'public' | 'private' });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [existingUrl, setExistingUrl] = useState('');

  useEffect(() => { fetchFiles(); }, []);

  const fetchFiles = async () => {
    const data = await adminApi.get('/api/admin/files');
    setFiles(data);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setSelectedFile(e.target.files[0]);
  };

  const uploadFileToServer = async (file: File): Promise<string | null> => {
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      return data.url || null;
    } catch { return null; }
  };

  const saveFile = async () => {
    if (!form.title) return alert('Title is required');
    if (!editing && !selectedFile && !existingUrl) return alert('Please select a file or provide a URL');

    let fileUrl = existingUrl;
    let fileType = '';
    let fileSize = 0;

    if (selectedFile) {
      setUploading(true);
      const url = await uploadFileToServer(selectedFile);
      if (!url) { alert('Upload failed'); setUploading(false); return; }
      fileUrl = url;
      fileType = selectedFile.type;
      fileSize = selectedFile.size;
      setUploading(false);
    }

    if (editing) {
      const updatePayload: Record<string, string | number | boolean> = { title: form.title, description: form.description, visibility: form.visibility };
      if (fileUrl && fileUrl !== editing.file_url) {
        updatePayload.file_url = fileUrl;
        updatePayload.file_type = fileType;
        updatePayload.size = fileSize;
      }
      await adminApi.put(`/api/admin/files/${editing.id}`, updatePayload);
    } else {
      await adminApi.post('/api/admin/files', { title: form.title, description: form.description, file_url: fileUrl, file_type: fileType, size: fileSize, visibility: form.visibility });
    }

    setShowForm(false);
    setEditing(null);
    setForm({ title: '', description: '', visibility: 'public' });
    setSelectedFile(null);
    setExistingUrl('');
    fetchFiles();
  };

  const editFile = (file: FileItem) => {
    setEditing(file);
    setForm({ title: file.title, description: file.description || '', visibility: file.visibility });
    setExistingUrl(file.file_url);
    setShowForm(true);
  };

  const deleteFile = async (id: string) => {
    if (!confirm('Delete this file?')) return;
    await adminApi.delete(`/api/admin/files/${id}`);
    fetchFiles();
  };

  const toggleVisibility = async (file: FileItem) => {
    const newVis = file.visibility === 'public' ? 'private' : 'public';
    await adminApi.put(`/api/admin/files/${file.id}`, { visibility: newVis });
    fetchFiles();
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-bold gold-text">Manage Files</h1>
        <button onClick={() => { setEditing(null); setForm({ title: '', description: '', visibility: 'public' }); setSelectedFile(null); setExistingUrl(''); setShowForm(true); }} className="btn-primary flex items-center gap-2 text-sm">
          <Plus size={16} /> Upload File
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
            className="glass-card p-6 w-full max-w-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-display font-bold gold-text">{editing ? 'Edit File' : 'Upload File'}</h2>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Title *</label>
                <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="input-field resize-none" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Visibility</label>
                <select value={form.visibility} onChange={(e) => setForm({ ...form, visibility: e.target.value as 'public' | 'private' })} className="input-field">
                  <option value="public">Public</option>
                  <option value="private">Private</option>
                </select>
              </div>
              {!editing && (
                <>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Upload File (any type)</label>
                    <label className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-dashed border-white/10 cursor-pointer hover:border-gold/30 transition-all">
                      <Upload size={18} className="text-gold" />
                      <span className="text-sm text-gray-400">{selectedFile ? selectedFile.name : 'Choose file'}</span>
                      <input type="file" onChange={handleFileSelect} className="hidden" disabled={uploading} />
                    </label>
                  </div>
                  <div className="text-center text-xs text-gray-500">- OR -</div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">External File URL</label>
                    <input type="url" value={existingUrl} onChange={(e) => setExistingUrl(e.target.value)} placeholder="https://example.com/file.pdf" className="input-field" />
                  </div>
                </>
              )}
              <button onClick={saveFile} disabled={uploading} className="btn-primary w-full flex items-center justify-center gap-2">
                <Save size={16} /> {uploading ? 'Uploading...' : editing ? 'Update File' : 'Upload File'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      <div className="space-y-3">
        {files.map((file) => (
          <motion.div
            key={file.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-4 flex items-center justify-between gap-4"
          >
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-white truncate">{file.title}</h3>
              <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                <span>{formatSize(file.size)}</span>
                <span>{file.file_type}</span>
                <span>{file.downloads} downloads</span>
                <span>{new Date(file.created_at).toLocaleDateString()}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => toggleVisibility(file)} className={`p-2 rounded-lg transition-all ${file.visibility === 'public' ? 'text-emerald bg-emerald/10' : 'text-red-400 bg-red-400/10'}`}>
                {file.visibility === 'public' ? <Eye size={14} /> : <EyeOff size={14} />}
              </button>
              <button onClick={() => editFile(file)} className="p-2 rounded-lg text-blue-400 bg-blue-400/10 hover:bg-blue-400/20 transition-all">
                <Edit2 size={14} />
              </button>
              <button onClick={() => deleteFile(file.id)} className="p-2 rounded-lg text-red-400 bg-red-400/10 hover:bg-red-400/20 transition-all">
                <Trash2 size={14} />
              </button>
            </div>
          </motion.div>
        ))}
        {files.length === 0 && <p className="text-gray-500 text-center py-10">No files yet.</p>}
      </div>
    </div>
  );
}
