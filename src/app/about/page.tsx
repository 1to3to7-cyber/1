'use client';

import { motion } from 'framer-motion';
import { FOUNDER } from '@/lib/constants';
import { MapPin, GraduationCap, Wrench, Heart, Target, Phone, Mail, Globe, ChevronRight } from 'lucide-react';

const timeline = [
  { year: 'Education', title: 'A2 Certificate in Automobile Technology', description: 'Ecole Technique de Kabgayi', icon: GraduationCap },
  { year: 'Skills', title: 'Vehicle Diagnostics & Electrical Systems', description: 'Specialized in EV technology and advanced diagnostics', icon: Wrench },
  { year: 'Digital', title: 'AI & Web Development', description: 'Self-taught in AI prompt engineering, web development, and digital innovation', icon: Globe },
  { year: 'Vision', title: 'Technology Entrepreneurship', description: 'Building advanced AI systems and professional digital platforms', icon: Target },
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="w-32 h-32 rounded-full mx-auto mb-6 glass-card p-1">
            <div className="w-full h-full rounded-full bg-gradient-to-br from-gold/30 to-emerald/30 flex items-center justify-center">
              <span className="text-4xl font-display font-bold gold-text">BF</span>
            </div>
          </div>
          <h1 className="section-title">About {FOUNDER.name}</h1>
          <p className="section-subtitle">Rwandan innovator shaping the future through technology and automotive expertise</p>
        </motion.div>

        {/* Quick Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 md:p-8 mb-12"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <MapPin size={20} className="text-gold shrink-0 mt-1" />
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Location</p>
                <p className="text-white font-medium">{FOUNDER.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Globe size={20} className="text-gold shrink-0 mt-1" />
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Languages</p>
                <p className="text-white font-medium">{FOUNDER.languages.join(', ')}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone size={20} className="text-gold shrink-0 mt-1" />
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Phone</p>
                <p className="text-white font-medium">{FOUNDER.contact.phone[0]}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail size={20} className="text-gold shrink-0 mt-1" />
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">Email</p>
                <p className="text-white font-medium break-all">{FOUNDER.contact.email}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Biography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-display font-bold mb-6">
            <span className="gold-text">My Story</span>
          </h2>
          <div className="glass-card p-8">
            <p className="text-gray-300 leading-relaxed mb-4">
              I am {FOUNDER.name}, a proud Rwandan technologist and innovator based in the heart of Kigali. 
              My journey began at Ecole Technique de Kabgayi, where I earned my A2 Certificate in Automobile Technology, 
              laying the foundation for a career that bridges the mechanical and the digital.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              As an Electrical Vehicle Technician and automotive specialist, I bring hands-on expertise in vehicle 
              diagnostics and electrical system maintenance. But my vision extends far beyond the garage. I am 
              deeply passionate about artificial intelligence, web development, and digital innovation — fields 
              where I am continuously learning and creating.
            </p>
            <p className="text-gray-300 leading-relaxed">
              My goal is to become a technology entrepreneur who builds advanced AI systems and professional 
              digital platforms that showcase African talent on the global stage. Every project I undertake 
              reflects my commitment to excellence, innovation, and the power of combining traditional skills 
              with cutting-edge technology.
            </p>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-display font-bold mb-8 text-center">
            <span className="gold-text">My Journey</span>
          </h2>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/50 via-emerald/30 to-gold/50 transform md:-translate-x-1/2" />
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex items-start gap-6 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} hidden md:block`}>
                    <div className="glass-card p-6 inline-block">
                      <p className="text-gold text-sm font-mono mb-1">{item.year}</p>
                      <h3 className="text-lg font-display font-semibold text-white">{item.title}</h3>
                      <p className="text-gray-400 text-sm mt-1">{item.description}</p>
                    </div>
                  </div>
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-8 h-8 rounded-full gold-gradient flex items-center justify-center">
                      <item.icon size={16} className="text-dark" />
                    </div>
                  </div>
                  <div className="flex-1 md:hidden">
                    <div className="glass-card p-4">
                      <p className="text-gold text-xs font-mono mb-1">{item.year}</p>
                      <h3 className="text-base font-display font-semibold text-white">{item.title}</h3>
                      <p className="text-gray-400 text-xs mt-1">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Skills & Interests */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Wrench size={24} className="text-gold" />
              <h3 className="text-xl font-display font-bold gold-text">Skills</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {FOUNDER.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-gold/10 text-gold border border-gold/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Heart size={24} className="text-emerald" />
              <h3 className="text-xl font-display font-bold emerald-gradient bg-clip-text text-transparent">Interests</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {FOUNDER.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald/10 text-emerald border border-emerald/20"
                >
                  {interest}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-display font-bold mb-8 text-center">
            <span className="gold-text">Goals & Vision</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {FOUNDER.goals.map((goal, i) => (
              <motion.div
                key={goal}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 text-center group hover:border-emerald/30"
              >
                <Target size={24} className="mx-auto mb-3 text-emerald group-hover:scale-110 transition-transform" />
                <p className="text-gray-300 text-sm">{goal}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-display font-bold mb-4">
            <span className="gold-text">Let&apos;s Connect</span>
          </h2>
          <p className="text-gray-400 mb-6">Have a project, idea, or collaboration in mind?</p>
          <a href="/messages" className="btn-primary inline-flex items-center gap-2">
            Send a Message <ChevronRight size={16} />
          </a>
        </motion.div>
      </div>
    </div>
  );
}
