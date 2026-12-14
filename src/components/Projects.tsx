import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, ChevronDown, ChevronUp } from 'lucide-react';

interface Project {
  title: string;
  org: string;
  period: string;
  description: string;
  bullets: string[];
  tech: string[];
  github?: string;
  demo?: string;
  highlight?: boolean;
}

const projects: Project[] = [
  {
    title: 'Dataerai',
    org: 'AI Engineer',
    period: 'Oct 2025 – Present',
    description: 'The AI layer of a research data platform: natural-language search, agentic AI chat, embedding maps, model fine-tuning and model inference hosting.',
    bullets: [
      'AI search: an LLM turns plain-English questions into structured queries, fused with CLIP semantic search over pgvector using reciprocal rank fusion, behind per-org AI policy gates',
      'AI chat: tool-calling agent with streamed answers and source citations, served from a self-hosted LLM on vLLM with hosted-provider failover and permission-aware data access',
      'Embedding visualization: zoomable 2D thumbnail maps of collections and search results (PCA / t-SNE / UMAP) rendered in PixiJS, plus an embeddings admin dashboard',
      'Fine-tuning: built a LoRA fine-tuning pipeline for OpenCLIP on domain image–caption pairs (PEFT + InfoNCE), with promotion gated on nDCG@10 against a held-out benchmark, plus an eval harness and model bake-off',
      'Model inference hosting: users run their own models as inference services on their GPU runners, with metadata-based rules triggering realtime to nightly runs, scale-to-zero serving, and results written back as embeddings and predictions',
      'Built on a platform that moves and migrates large research datasets: Django API, Temporal workflows, Go transfer workers, React and Electron apps',
    ],
    tech: ['Python', 'PyTorch', 'OpenCLIP', 'LoRA / PEFT', 'vLLM', 'pgvector', 'Django', 'Temporal', 'React', 'PixiJS', 'Go', 'Kubernetes'],
    highlight: true,
  },
  {
    title: 'Ledger',
    org: 'Personal Project',
    period: 'Oct 2026 – Present',
    description: 'Self-hosted personal finance app that imports Indian bank statements and categorizes every transaction.',
    bullets: [
      'Imports CSV, Excel, text and scanned PDF statements with column mapping, exact paise amounts and duplicate detection',
      'Categorization rules, transfer and refund matching, income/expense summaries, and JSON/CSV export',
      'Next.js front end over a NestJS API and PostgreSQL, with Better Auth (password + Google), invite-only sign-up and per-user data isolation',
      'Runs as a Docker Compose stack behind Caddy, with scripted backups and restore checks',
    ],
    tech: ['TypeScript', 'Next.js', 'React', 'NestJS', 'PostgreSQL', 'Better Auth', 'Docker', 'Caddy'],
    github: 'https://github.com/chirayupatel9/ledger',
    highlight: true,
  },
  {
    title: 'Spine',
    org: 'Personal Project',
    period: 'Nov 2026 – Present',
    description: 'Self-hosted album viewer that shows a music collection as a row of album spines on a wall display.',
    bullets: [
      'Pulls albums from Spotify, YouTube Music, a local music folder or a demo shelf; tap a spine to open the album and start playing',
      'Finds cover art automatically from embedded tags, album folders, iTunes Search and MusicBrainz',
      'FastAPI server with Google and Spotify sign-in and a separate shelf for each user; installable PWA plus a native Android app',
      'Audio visualizers, colour-sorted shelves, drag-to-reorder and a fullscreen wall mode for a mounted screen',
    ],
    tech: ['Python', 'FastAPI', 'JavaScript', 'PWA', 'Kotlin', 'Android', 'Spotify API', 'YouTube API', 'Docker'],
    github: 'https://github.com/chirayupatel9/spine',
  },
  {
    title: 'Drop',
    org: 'Personal Project',
    period: 'Aug 2026 – Present',
    description: 'Private file-transfer app and photo gallery for me and the people I invite, self-hosted on a home server.',
    bullets: [
      'Resumable uploads into a plain folder that is the source of truth; a SQLite index rebuilds itself from disk',
      'Photo and video gallery with thumbnails, 720p video copies, a map view, comments, stars and share links',
      'Fastify + React app with its own accounts, served over Tailscale, with nightly verified snapshot backups',
    ],
    tech: ['Node.js', 'Fastify', 'React', 'Vite', 'Tailwind CSS', 'SQLite', 'tus', 'Tailscale'],
  },
  {
    title: 'AI Dental Assistant',
    org: 'Personal Project',
    period: '2025 – Present',
    description: 'Production RAG pipeline over OpenDental records with LangGraph agents and a local LLM.',
    bullets: [
      'LangGraph agents orchestrating retrieval over MariaDB schema with pgvector semantic search',
      'Local qwen3:14b LLM on RTX 5090 via SSH tunnel, served through FastAPI chat UI',
      'Full Docker Compose stack — end-to-end ownership from data layer to user interface',
    ],
    tech: ['LangGraph', 'Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'MariaDB', 'Docker', 'React'],
    github: 'https://github.com/chirayupatel9',
  },
  {
    title: 'Embedding Visualization Platform',
    org: 'Drexel University',
    period: 'Nov 2024 – Jun 2025',
    description: 'GPU-accelerated pipeline embedding 1M+ microscopy images with an interactive WebGL explorer.',
    bullets: [
      'cuML UMAP/t-SNE compression achieving ~10× faster processing than CPU baselines',
      'FastAPI backend with clustering, active learning, and real-time QC endpoints',
      'React + PixiJS WebGL front-end rendering 50k+ points with lasso selection',
    ],
    tech: ['Python', 'FastAPI', 'React', 'PixiJS', 'cuML', 'UMAP', 'LMDB', 'MongoDB', 'Docker', 'AWS'],
    github: 'https://github.com/chirayupatel9',
  },
];

export const Projects: React.FC = () => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="projects" className="py-24 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto">

      <motion.p
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="text-xs font-mono tracking-widest text-gray-400 uppercase mb-3"
      >
        Projects
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-950 dark:text-white mb-12"
      >
        Things I've built.
      </motion.h2>

      <div className="space-y-3">
        {projects.map((project, i) => {
          const isOpen = expanded === project.title;
          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={`border rounded-xl overflow-hidden transition-colors ${
                project.highlight
                  ? 'border-gray-200 dark:border-gray-700'
                  : 'border-gray-100 dark:border-gray-800'
              } bg-white dark:bg-gray-900/50`}
            >
              {/* Header row */}
              <button
                onClick={() => setExpanded(isOpen ? null : project.title)}
                className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 group"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-base font-medium text-gray-900 dark:text-white">
                      {project.title}
                    </span>
                    {project.highlight && (
                      <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900 px-2 py-0.5 rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-gray-400 font-mono">
                    <span>{project.org}</span>
                    <span>·</span>
                    <span>{project.period}</span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{project.description}</p>
                </div>
                <div className="shrink-0 mt-1 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-200 transition-colors">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {/* Expanded content */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 border-t border-gray-100 dark:border-gray-800 pt-4">
                      <ul className="space-y-2 mb-5">
                        {project.bullets.map((b, j) => (
                          <li key={j} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <span className="text-gray-300 dark:text-gray-600 mt-0.5">→</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.tech.map(t => (
                          <span
                            key={t}
                            className="text-xs font-mono text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 px-2 py-0.5 rounded-md"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex gap-3">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" /> GitHub
                          </a>
                        )}
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
};