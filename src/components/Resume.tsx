import React from 'react';
import { motion } from 'framer-motion';
import { Download, Award, BookOpen, Briefcase } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.06, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export const Resume: React.FC = () => {
  const experience = [
    {
      title: 'AI Engineer',
      company: 'Dataerai',
      location: 'Mumbai, India',
      period: 'October 2025 - Present',
      description: [
        'Build the AI layer of a research data platform: natural-language search, agentic AI chat, embedding visualization, model fine-tuning and model inference hosting.',
        'Built "Ask AI" search, where an LLM turns plain-English questions into structured queries, fused with CLIP semantic search over pgvector via reciprocal rank fusion, with per-org AI policy gates and audit logging.',
        'Built an agentic AI chat with tool calling, streamed answers and source citations, served from a self-hosted LLM on vLLM with hosted-provider failover.',
        'Shipped interactive embedding maps (PCA / t-SNE / UMAP) of collections and search results in PixiJS, backed by Temporal workflows, plus an embeddings admin dashboard.',
        'Built a LoRA fine-tuning pipeline for OpenCLIP on domain image–caption pairs, with promotion gated on nDCG@10 against a held-out benchmark, plus the evaluation harness and model bake-off behind it.',
        'Led model inference hosting: users run their own models as inference services on their GPU runners, with metadata-based rules that trigger realtime to nightly batch runs, scale-to-zero serving, and results written back to Postgres as embeddings and predictions.',
        'Also work across the Django API, Go transfer workers and React/Electron apps, shipped through GitLab CI and Helm on Kubernetes.',
      ],
    },
    {
      title: 'Graduate Research Intern',
      company: 'Oak Ridge National Laboratory',
      location: 'Oak Ridge, Tennessee',
      period: 'June 2025 - September 2025',
      description: [
        'Designed and developed AI-powered data platform services using Python and Rust, building agent-driven pipelines for automated scientific data ingestion and retrieval.',
        'Built scalable backend APIs and distributed services integrated with CI/CD workflows (GitHub Actions), enabling reliable, automated deployments across HPC environments.',
        'Collaborated cross-functionally with senior researchers to drive technical strategy, own system components end-to-end, and improve platform reliability.',
      ],
    },
    {
      title: 'Research Assistant',
      company: 'College of Computing and Informatics, Drexel University',
      location: 'Philadelphia, PA',
      period: 'June 2024 - June 2025',
      description: [
        'Worked with Docker containers and managed a Docker Data Fed and Globus instance.',
        'Assisted with research for designing, implementing, and testing the storage adapter from Globus to DCS Store.',
        'Built a drag-and-drop UI for automating the uploading of instrument data to a Data Fed instance.',
      ],
    },
    {
      title: 'Senior Software Developer',
      company: 'IT Idol Technologies',
      location: 'Valsad, Gujarat, India',
      period: 'December 2022 - August 2023',
      description: [
        'Oversaw Agile teams and applied Agile techniques to accelerate development cycles and meet project deadlines.',
        'Encouraged team members to reach objectives, standards, and creative solutions.',
        'Led cross-functional initiatives to discover and incorporate cutting-edge solutions.',
      ],
    },
    {
      title: 'Software Developer',
      company: 'Grace and Faith Ministries',
      location: 'Surat, India',
      period: 'June 2021 - December 2022',
      description: [
        'Developed and implemented novel software solutions for clients, resulting in increased customer satisfaction ratings.',
        'Utilized machine learning algorithms to create predictive models that improved the accuracy of sales forecasts, enabling more efficient resource allocation.',
      ],
    },
  ];

  const education = [
    {
      degree: 'M.S. in Machine Learning Engineering',
      school: 'Drexel University, Philadelphia, PA',
      period: 'September 2025 - Present',
      focus: 'Specialization in AI and Machine Learning',
    },
    {
      degree: 'M.S. in Data Science',
      school: 'Drexel University, Philadelphia, PA',
      period: 'September 2023 - June 2025',
      focus: 'Specialization in Data Science',
    },
    {
      degree: 'B.Tech in Computer Science',
      school: 'Birla Vishwakarma Mahavidyalaya, Anand, India',
      period: 'August 2017 - July 2021',
      focus: 'Minor in Mathematics',
    },
  ];

  const certifications = [
    'Microsoft Azure Fundamentals - Microsoft (Sept 2022)',
    'End-to-End Machine Learning with TensorFlow on GCP - Coursera (Oct 2021)',
  ];

  return (
    <section id="resume" className="py-24 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-xs font-mono tracking-widest text-gray-400 uppercase mb-3"
      >
        Resume
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-950 dark:text-white">
          Experience & education.
        </h2>
        <motion.a
          href="./resume_chirayu_patel.pdf"
          download
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 shrink-0 bg-gray-950 dark:bg-white text-white dark:text-gray-950 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download PDF
        </motion.a>
      </motion.div>

      <div className="space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-lg font-semibold tracking-tight text-gray-950 dark:text-white">Experience</h3>
          </div>
          <div className="space-y-4">
            {experience.map((job, index) => (
              <motion.div
                key={`${job.title}-${job.company}`}
                custom={index}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 bg-white/80 dark:bg-gray-900/40 backdrop-blur-sm"
              >
                <h4 className="text-base font-medium text-gray-900 dark:text-white mb-1">{job.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{job.company}</p>
                <p className="text-xs font-mono text-gray-400 mt-2 mb-4">{job.period}</p>
                <ul className="space-y-2">
                  {job.description.map((line, j) => (
                    <li key={j} className="flex gap-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      <span className="text-gray-300 dark:text-gray-600 mt-0.5 shrink-0">→</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-lg font-semibold tracking-tight text-gray-950 dark:text-white">Education</h3>
          </div>
          <div className="space-y-4">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                custom={index}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 bg-white/80 dark:bg-gray-900/40 backdrop-blur-sm"
              >
                <h4 className="text-base font-medium text-gray-900 dark:text-white mb-1">{edu.degree}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">{edu.school}</p>
                <p className="text-xs font-mono text-gray-400 mt-2 mb-2">{edu.period}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{edu.focus}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-lg font-semibold tracking-tight text-gray-950 dark:text-white">Certifications</h3>
          </div>
          <motion.div
            variants={fadeUp}
            custom={0}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="border border-gray-200 dark:border-gray-700 rounded-xl p-6 bg-white/80 dark:bg-gray-900/40 backdrop-blur-sm"
          >
            <ul className="space-y-3">
              {certifications.map((cert, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
