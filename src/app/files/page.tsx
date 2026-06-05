'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Download, FileText, File, Image, Film, Archive, FileSpreadsheet, EyeOff, X, ExternalLink } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import type { FileItem } from '@/lib/types';

const fileIcons: Record<string, React.ReactNode> = {
  pdf: <FileText size={32} className="text-red-400" />,
  doc: <FileText size={32} className="text-blue-400" />,
  docx: <FileText size={32} className="text-blue-400" />,
  xls: <FileSpreadsheet size={32} className="text-green-400" />,
  xlsx: <FileSpreadsheet size={32} className="text-green-400" />,
  zip: <Archive size={32} className="text-yellow-400" />,
  rar: <Archive size={32} className="text-yellow-400" />,
  jpg: <Image size={32} className="text-purple-400" />,
  jpeg: <Image size={32} className="text-purple-400" />,
  png: <Image size={32} className="text-purple-400" />,
  gif: <Image size={32} className="text-purple-400" />,
  mp4: <Film size={32} className="text-pink-400" />,
  mov: <Film size={32} className="text-pink-400" />,
  avi: <Film size={32} className="text-pink-400" />,
  default: <File size={32} className="text-gray-400" />,
};

const getFileIcon = (type: string) => {
  const ext = type.split('/').pop()?.toLowerCase() || '';
  return fileIcons[ext] || fileIcons.default;
};

const formatSize = (bytes: number) => {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
};

export default function FilesPage() {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [previewFile, setPreviewFile] = useState<FileItem | null>(null);
  const { isAdmin } = useAuth();

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    let query = supabase.from('files').select('*');
    if (!isAdmin) query = query.eq('visibility', 'public');
    query = query.order('created_at', { ascending: false });
    const { data } = await query;
    if (data) setFiles(data);
  };

  const incrementDownload = async (file: FileItem) => {
    await supabase.from('files').update({ downloads: file.downloads + 1 }).eq('id', file.id);
    setFiles((prev) => prev.map((f) => f.id === file.id ? { ...f, downloads: f.downloads + 1 } : f));
  };

  const filtered = files.filter((f) => {
    const matchesSearch = f.title.toLowerCase().includes(search.toLowerCase()) ||
      f.description?.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || f.file_type.startsWith(typeFilter);
    return matchesSearch && matchesType;
  });

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="section-title">Files</h1>
          <p className="section-subtitle">Browse and download available resources</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search files..."
              className="input-field pl-10"
            />
          </div>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="input-field md:w-44">
            <option value="all">All Types</option>
            <option value="application/pdf">PDF</option>
            <option value="application/">Documents</option>
            <option value="image/">Images</option>
            <option value="video/">Videos</option>
          </select>
        </motion.div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filtered.map((file) => (
              <motion.div
                key={file.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="glass-card p-5 group"
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0">{getFileIcon(file.file_type)}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-display font-semibold text-white truncate group-hover:text-gold transition-colors">
                      {file.title}
                    </h3>
                    {file.description && (
                      <p className="text-gray-400 text-xs mt-1 line-clamp-2">{file.description}</p>
                    )}
                    <div className="flex items-center gap-3 mt-3 text-xs text-gray-500">
                      <span>{formatSize(file.size)}</span>
                      <span>{file.downloads} downloads</span>
                      {file.visibility === 'private' && <EyeOff size={12} className="text-red-400" />}
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => setPreviewFile(file)}
                        className="text-xs px-3 py-1.5 rounded-lg bg-gold/10 text-gold hover:bg-gold/20 transition-all"
                      >
                        Preview
                      </button>
                      <a
                        href={file.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => incrementDownload(file)}
                        className="text-xs px-3 py-1.5 rounded-lg bg-emerald/10 text-emerald hover:bg-emerald/20 transition-all flex items-center gap-1"
                      >
                        <Download size={12} /> Download
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-500"><p>No files found</p></div>
        )}

        {/* Preview Modal */}
        <AnimatePresence>
          {previewFile && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setPreviewFile(null)} />
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative glass-card p-6 w-full max-w-lg"
              >
                <button
                  onClick={() => setPreviewFile(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
                >
                  <X size={18} />
                </button>
                <div className="text-center mb-4">
                  <div className="flex justify-center mb-3">{getFileIcon(previewFile.file_type)}</div>
                  <h2 className="text-xl font-display font-bold gold-text">{previewFile.title}</h2>
                  {previewFile.description && <p className="text-gray-400 text-sm mt-1">{previewFile.description}</p>}
                  <p className="text-xs text-gray-500 mt-2">{formatSize(previewFile.size)} | {previewFile.downloads} downloads</p>
                </div>
                {previewFile.file_type.startsWith('image/') && (
                  <img src={previewFile.file_url} alt={previewFile.title} className="w-full rounded-xl max-h-64 object-contain" />
                )}
                <div className="flex gap-3 mt-4">
                  <a
                    href={previewFile.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex-1 text-center text-sm flex items-center justify-center gap-2"
                    onClick={() => incrementDownload(previewFile)}
                  >
                    <Download size={16} /> Download
                  </a>
                  <a
                    href={previewFile.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary flex-1 text-center text-sm flex items-center justify-center gap-2"
                  >
                    <ExternalLink size={16} /> Open
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
