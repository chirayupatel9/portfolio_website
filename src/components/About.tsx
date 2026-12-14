import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  { category: 'AI & Agents', items: ['LangGraph', 'LangChain', 'RAG Pipelines', 'pgvector', 'Ollama', 'PyTorch', 'TensorFlow'] },
  { category: 'Backend', items: ['Python', 'FastAPI', 'Rust', 'PostgreSQL', 'MongoDB', 'Elasticsearch', 'SQL'] },
  { category: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'] },
  { category: 'Infra & DevOps', items: ['Docker', 'Kubernetes', 'GitHub Actions', 'CI/CD', 'AWS', 'Azure'] },
];

const timeline = [
  {
    period: 'Oct 2025–Present',
    role: 'AI Engineer',
    org: 'Dataerai',
    detail: 'AI search, agentic chat, embedding maps, CLIP fine-tuning and model inference hosting for a research data platform.',
  },
  {
    period: 'Jun–Sep 2025',
    role: 'Graduate Research Intern',
    org: 'Oak Ridge National Laboratory',
    detail: 'Rust-based data platform services, distributed systems, HPC workflows.',
  },
  {
    period: 'Jun 2024–Jun 2025',
    role: 'Research Assistant',
    org: 'Drexel University CCI',
    detail: 'Full-stack AI app with LLM-powered RAG over scientific data, React + FastAPI.',
  },
  {
    period: 'Dec 2022–Aug 2023',
    role: 'Senior Software Developer',
    org: 'It Idol Technologies',
    detail: 'Led team of 6, delivered e-commerce analytics platform, +18% MAU.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto">

      {/* Section label */}
      <motion.p
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="text-xs font-mono tracking-widest text-gray-400 uppercase mb-3"
      >
        About
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-950 dark:text-white mb-10"
      >
        Building at the intersection of<br className="hidden md:block" /> AI and full-stack engineering.
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-16">

        {/* Bio */}
        <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>
            I'm a graduate student at <span className="text-gray-900 dark:text-gray-200 font-medium">Drexel University</span> (MS in ML Engineering, expected 2027), with a background spanning AI research, distributed systems, and full-stack development.
          </p>
          <p>
            I'm currently a remote AI Engineer at <span className="text-gray-900 dark:text-gray-200 font-medium">Dataerai</span>, based in Mumbai, building the AI layer of a research data platform: natural-language search, AI chat, embedding maps, model fine-tuning and model inference hosting.
          </p>
          <p>
            Before that, at <span className="text-gray-900 dark:text-gray-200 font-medium">Oak Ridge National Laboratory</span>, I built high-performance backend services in Rust and Python for scientific data management. At Drexel's CCI lab, I shipped a production RAG pipeline with LangGraph agents over enterprise database records.
          </p>
          <p>
            I like owning things end-to-end — from database schema to UI — and I'm most at home in small, fast-moving teams where decisions have real weight.
          </p>
          <p className="text-sm font-mono text-emerald-600 dark:text-emerald-400">
            → Open to interesting AI/ML engineering opportunities.
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-6">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex gap-4"
            >
              <div className="flex flex-col items-center">
                <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600 mt-1.5 shrink-0" />
                {i < timeline.length - 1 && (
                  <div className="w-px flex-1 bg-gray-100 dark:bg-gray-800 mt-1" />
                )}
              </div>
              <div className="pb-6">
                <p className="text-xs font-mono text-gray-400 mb-0.5">{item.period}</p>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{item.role}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{item.org}</p>
                <p className="text-xs text-gray-400 mt-1">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="mt-16 pt-12 border-t border-gray-100 dark:border-gray-800">
        <p className="text-xs font-mono tracking-widest text-gray-400 uppercase mb-6">Skills</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <p className="text-xs font-mono text-gray-400 mb-3">{group.category}</p>
              <ul className="space-y-1.5">
                {group.items.map(skill => (
                  <li key={skill} className="text-sm text-gray-700 dark:text-gray-300">{skill}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

    </section>
  );
};