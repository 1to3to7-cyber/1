'use client';

import { motion } from 'framer-motion';
import { Download, Play, FileCode, Package } from 'lucide-react';
import type { FileItem } from '@/lib/types';

interface FileExecutorProps {
  file: FileItem;
  onExecute?: (fileId: string) => void;
}

export default function FileExecutor({ file, onExecute }: FileExecutorProps) {
  const getFileIcon = (filename: string) => {
    if (filename.endsWith('.exe')) return <Package size={20} />;
    if (filename.endsWith('.py')) return <FileCode size={20} />;
    if (filename.endsWith('.js') || filename.endsWith('.ts')) return <FileCode size={20} />;
    return <Download size={20} />;
  };

  const isExecutable = (filename: string) =>
    filename.endsWith('.exe') ||
    filename.endsWith('.bat') ||
    filename.endsWith('.sh') ||
    filename.endsWith('.py');

  const handleExecute = async () => {
    if (onExecute) {
      await onExecute(file.id);
    }
    // Open file (download or run)
    if (file.file_url) {
      window.open(file.file_url, '_blank');
    }
  };

  return (
    <motion.div
      whileHover={{ x: 4 }}
      className="glass-card p-4 rounded-xl border border-gold/10 group cursor-pointer"
      onClick={handleExecute}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          <div className="p-3 rounded-lg bg-gold/10 text-gold group-hover:bg-gold/20 transition-all">
            {getFileIcon(file.title)}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-white line-clamp-1">{file.title}</h4>
            <p className="text-sm text-gray-400">{file.file_type}</p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className={`ml-4 px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all ${
            isExecutable(file.title)
              ? 'bg-gold/20 text-gold hover:bg-gold/30 border border-gold/30'
              : 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 border border-blue-500/30'
          }`}
        >
          {isExecutable(file.title) ? (
            <>
              <Play size={16} />
              Execute
            </>
          ) : (
            <>
              <Download size={16} />
              Download
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}
