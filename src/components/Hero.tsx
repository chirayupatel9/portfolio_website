import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

const roles = [
  'Full-Stack AI Engineer',
  'LangGraph · RAG Pipelines',
  'FastAPI · React · Python',
  'Open to Opportunities',
];

export const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    if (!deleting && charIndex < current.length) {
      const t = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex + 1));
        setCharIndex(c => c + 1);
      }, 55);
      return () => clearTimeout(t);
    } else if (!deleting && charIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), 2200);
      return () => clearTimeout(t);
    } else if (deleting && charIndex > 0) {
      const t = setTimeout(() => {
        setDisplayed(current.slice(0, charIndex - 1));
        setCharIndex(c => c - 1);
      }, 28);
      return () => clearTimeout(t);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setRoleIndex(r => (r + 1) % roles.length);
    }
  }, [charIndex, deleting, roleIndex]);

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
  };

  return (
    <section id="home" className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-20 pb-12 max-w-5xl mx-auto">
      <motion.div variants={container} initial="hidden" animate="show">

        {/* Status pill */}
        <motion.div variants={item} className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-mono tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Open to opportunities · Mumbai, India
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1 variants={item} className="text-5xl md:text-7xl font-semibold tracking-tight text-gray-950 dark:text-white mb-4 leading-[1.08]">
          Chirayu Patel
        </motion.h1>

        {/* Typewriter role */}
        <motion.div variants={item} className="h-10 mb-6">
          <span className="text-xl md:text-2xl font-mono text-gray-400 dark:text-gray-500">
            {displayed}
            <span className="animate-pulse">|</span>
          </span>
        </motion.div>

        {/* One-liner */}
        <motion.p variants={item} className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mb-10 leading-relaxed font-light">
          I build AI agents, RAG pipelines, and full-stack applications. Currently an{' '}
          <span className="text-gray-900 dark:text-gray-200 font-medium">AI Engineer at Dataerai</span>
          {' '}and pursuing my{' '}
          <span className="text-gray-900 dark:text-gray-200 font-medium">MS in ML Engineering at Drexel</span>
          , previously at{' '}
          <span className="text-gray-900 dark:text-gray-200 font-medium">Oak Ridge National Laboratory</span>.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="flex flex-wrap gap-3 mb-14">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-gray-950 dark:bg-white text-white dark:text-gray-950 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
          >
            View Projects <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 px-5 py-2.5 rounded-lg text-sm font-medium hover:border-gray-400 dark:hover:border-gray-500 transition-colors"
          >
            Get in Touch
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div variants={item} className="flex items-center gap-5">
          {[
            { href: 'https://github.com/chirayupatel9', icon: <Github className="w-4 h-4" />, label: 'GitHub' },
            { href: 'https://linkedin.com/in/chirayupatel9', icon: <Linkedin className="w-4 h-4" />, label: 'LinkedIn' },
            { href: 'mailto:hello@chirayupatel.dev', icon: <Mail className="w-4 h-4" />, label: 'Email' },
          ].map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              {icon}
              <span>{label}</span>
            </a>
          ))}
        </motion.div>

      </motion.div>
    </section>
  );
};