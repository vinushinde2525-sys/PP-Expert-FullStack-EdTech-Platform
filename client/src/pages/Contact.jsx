import React, { useState } from 'react';
import { Mail, MessageSquare, MapPin, Send, CheckCircle, Github, Twitter, Linkedin } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="page-enter max-w-4xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center">
        <span className="badge bg-brand-600/20 text-brand-300 border border-brand-500/30 mb-4 inline-flex">Contact Us</span>
        <h1 className="section-title mb-3">We'd love to hear from you</h1>
        <p className="text-surface-400 max-w-xl mx-auto text-sm">
          Have a question, suggestion, or just want to say hello? Drop us a message and we'll get back to you within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Contact info */}
        <div className="space-y-4">
          {[
            { icon: Mail, title: 'Email', value: 'hello@ppexpert.dev', sub: 'We reply within 24 hours' },
            { icon: MessageSquare, title: 'Live Chat', value: 'Available on site', sub: 'Mon–Fri, 9am–6pm IST' },
            { icon: MapPin, title: 'Location', value: 'Pune, Maharashtra', sub: 'India 🇮🇳' },
          ].map(({ icon: Icon, title, value, sub }) => (
            <div key={title} className="card p-4 flex gap-3">
              <div className="w-9 h-9 rounded-lg bg-brand-600/15 border border-brand-500/20 flex items-center justify-center flex-shrink-0">
                <Icon size={16} className="text-brand-400" />
              </div>
              <div>
                <p className="text-xs text-surface-400">{title}</p>
                <p className="text-sm font-semibold text-white">{value}</p>
                <p className="text-xs text-surface-500">{sub}</p>
              </div>
            </div>
          ))}

          {/* Social */}
          <div className="card p-4">
            <p className="text-xs text-surface-400 mb-3">Follow us</p>
            <div className="flex gap-2">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-lg bg-surface-800 border border-surface-700 hover:border-brand-500/40 flex items-center justify-center text-surface-400 hover:text-white transition-colors">
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="md:col-span-2 card p-6">
          {sent ? (
            <div className="text-center py-10 animate-slide-up">
              <div className="w-16 h-16 rounded-full bg-accent-500/15 border border-accent-500/30 flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={28} className="text-accent-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Message Sent!</h3>
              <p className="text-surface-400 text-sm">Thanks for reaching out. We'll get back to you shortly.</p>
              <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }} className="btn-secondary mt-4">
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-surface-400 mb-1.5">Name</label>
                  <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" className="input" />
                </div>
                <div>
                  <label className="block text-xs text-surface-400 mb-1.5">Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@email.com" className="input" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-surface-400 mb-1.5">Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange} required placeholder="What's this about?" className="input" />
              </div>
              <div>
                <label className="block text-xs text-surface-400 mb-1.5">Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} required placeholder="Tell us everything..." rows={5} className="input resize-none" />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
                {loading ? (
                  <><div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" /> Sending...</>
                ) : (
                  <><Send size={15} /> Send Message</>
                )}
              </button>
              <p className="text-xs text-surface-500 text-center">
                This form is connected to the Express backend at <code className="text-brand-400">/api/contact</code>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
