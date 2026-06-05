'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ExternalLink } from 'lucide-react';
import type { Project } from '@/lib/types';

interface ProjectCardProps {
  project: Project;
  onFollow?: (projectId: string) => void;
  isFollowing?: boolean;
}

export default function ProjectCard({ project, onFollow, isFollowing = false }: ProjectCardProps) {
  const [followed, setFollowed] = useState(isFollowing);
  const [loading, setLoading] = useState(false);

  const handleFollow = async () => {
    if (!onFollow) return;
    setLoading(true);
    try {
      await onFollow(project.id);
      setFollowed(!followed);
      // Store in localStorage
      const follows = JSON.parse(localStorage.getItem('projectFollows') || '[]');
      if (followed) {
        const index = follows.indexOf(project.id);
        if (index > -1) follows.splice(index, 1);
      } else {
        if (!follows.includes(project.id)) follows.push(project.id);
      }
      localStorage.setItem('projectFollows', JSON.stringify(follows));
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-card rounded-2xl overflow-hidden border border-gold/10 group"
    >
      {/* Project Image */}
      {project.cover_images && project.cover_images[0] && (
        <div className="relative h-48 overflow-hidden bg-black/50">
          <Image
            src={project.cover_images[0]}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      )}

      <div className="p-6">
        {/* Title and Category */}
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-xl font-display font-bold gold-text line-clamp-2">
            {project.title}
          </h3>
          <span className="px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-medium whitespace-nowrap">
            {project.category || 'Project'}
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-400 text-sm line-clamp-2 mb-4">
          {project.description}
        </p>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div className="flex gap-2">
            {project.project_link && (
              <Link href={project.project_link} target="_blank">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-gold transition-all"
                  title="Visit Project"
                >
                  <ExternalLink size={18} />
                </motion.button>
              </Link>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleFollow}
            disabled={loading}
            className={`px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all ${
              followed
                ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30'
                : 'bg-gold/20 text-gold hover:bg-gold/30 border border-gold/30'
            }`}
          >
            <Heart size={16} fill={followed ? 'currentColor' : 'none'} />
            {followed ? 'Following' : 'Follow'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
