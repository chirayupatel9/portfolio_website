import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, Loader2, CheckCircle, XCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

const socials = [
  {
    label: 'Email',
    value: 'hello@chirayupatel.dev',
    href: 'mailto:hello@chirayupatel.dev',
    icon: <Mail className="w-4 h-4" />,
  },
  {
    label: 'GitHub',
    value: 'github.com/chirayupatel9',
    href: 'https://github.com/chirayupatel9',
    icon: <Github className="w-4 h-4" />,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/chirayupatel9',
    href: 'https://linkedin.com/in/chirayupatel9',
    icon: <Linkedin className="w-4 h-4" />,
  },
];

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const EMAILJS_SERVICE_ID = 'service_gip4tnm';
  const EMAILJS_TEMPLATE_ID = 'template_k0o1i6p';
  const EMAILJS_PUBLIC_KEY = 'LGJIxe9IW2fjYymT5';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    try {
      emailjs.init(EMAILJS_PUBLIC_KEY);
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: 'hello@chirayupatel.dev',
      });
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputClass =
    'w-full px-3.5 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-white focus:border-transparent transition-all';

  return (
    <section id="contact" className="py-24 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto">

      <motion.p
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="text-xs font-mono tracking-widest text-gray-400 uppercase mb-3"
      >
        Contact
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-950 dark:text-white mb-4"
      >
        Let's talk.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-gray-500 dark:text-gray-400 mb-12 max-w-lg"
      >
        I'm always open to interesting AI/ML engineering opportunities. If you're hiring, building something cool, or just want to connect, I'd love to hear from you.
      </motion.p>

      <div className="grid md:grid-cols-2 gap-12">

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.4 }}
          className="space-y-4"
        >
          {socials.map(({ label, value, href, icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="flex items-center gap-3 group"
            >
              <div className="w-9 h-9 rounded-lg border border-gray-100 dark:border-gray-800 flex items-center justify-center text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white group-hover:border-gray-300 dark:group-hover:border-gray-600 transition-colors">
                {icon}
              </div>
              <div>
                <p className="text-xs text-gray-400 font-mono">{label}</p>
                <p className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">{value}</p>
              </div>
            </a>
          ))}
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.4 }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1.5">Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="Your name" className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1.5">Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="you@company.com" className={inputClass} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1.5">Message</label>
            <textarea name="message" value={formData.message} onChange={handleChange} required rows={5} placeholder="What's on your mind?" className={inputClass} />
          </div>

          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isSubmitting
                  ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-950 dark:bg-white text-white dark:text-gray-950 hover:bg-gray-800 dark:hover:bg-gray-100'
              }`}
            >
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {isSubmitting ? 'Sending…' : 'Send Message'}
            </button>

            {submitStatus === 'success' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400">
                <CheckCircle className="w-4 h-4" /> Sent!
              </motion.div>
            )}
            {submitStatus === 'error' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1.5 text-sm text-red-500">
                <XCircle className="w-4 h-4" /> Failed — try emailing directly.
              </motion.div>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
};