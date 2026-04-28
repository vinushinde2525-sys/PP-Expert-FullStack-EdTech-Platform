import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Zap, Users, BookOpen, ArrowRight, Heart } from 'lucide-react';

const values = [
  { icon: Target, title: 'Practical First', desc: 'Every lesson is built around real-world problems. We teach you to build things, not just memorize theory.' },
  { icon: Zap, title: 'Learn by Doing', desc: 'Projects, quizzes, and exercises in every course ensure you actually retain what you learn.' },
  { icon: Users, title: 'Community Driven', desc: 'Join thousands of learners who are on the same journey. Share, compete, and grow together.' },
  { icon: Heart, title: 'Always Free to Start', desc: 'Core learning content is always accessible. We believe knowledge should have no gatekeepers.' },
];

const team = [
  { name: 'Priya Sharma', role: 'Founder & Lead Instructor', initials: 'PS', color: 'from-brand-600 to-cyan-500' },
  { name: 'Arjun Mehta', role: 'Curriculum Designer', initials: 'AM', color: 'from-purple-600 to-pink-500' },
  { name: 'Neha Joshi', role: 'Frontend Engineering Lead', initials: 'NJ', color: 'from-accent-600 to-brand-500' },
  { name: 'Rahul Gupta', role: 'Backend & DevOps', initials: 'RG', color: 'from-orange-500 to-red-500' },
];

export default function About() {
  return (
    <div className="page-enter max-w-4xl mx-auto space-y-16">
      {/* Hero */}
      <section className="text-center">
        <span className="badge bg-brand-600/20 text-brand-300 border border-brand-500/30 mb-4 inline-flex">Our Story</span>
        <h1 className="section-title text-4xl mb-4">
          We exist to make{' '}
          <span className="text-gradient">coding accessible</span>
        </h1>
        <p className="text-surface-400 text-lg leading-relaxed max-w-2xl mx-auto">
          PP Expert was founded with a simple belief: anyone can learn to code with the right guidance,
          the right structure, and enough practice. We're building the platform we wish existed when we were learning.
        </p>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        {[
          { value: '2023', label: 'Founded' },
          { value: '40K+', label: 'Students' },
          { value: '10+', label: 'Courses' },
          { value: '4.8★', label: 'Avg Rating' },
        ].map(({ value, label }) => (
          <div key={label} className="card p-5">
            <p className="text-2xl font-display font-extrabold text-gradient">{value}</p>
            <p className="text-sm text-surface-400">{label}</p>
          </div>
        ))}
      </section>

      {/* Mission */}
      <section className="card p-8 md:p-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/5 to-accent-500/5 pointer-events-none" />
        <BookOpen size={32} className="text-brand-400 mx-auto mb-4" />
        <h2 className="text-2xl font-display font-bold text-white mb-4">Our Mission</h2>
        <p className="text-surface-300 text-lg leading-relaxed max-w-2xl mx-auto">
          To transform aspiring programmers into confident, job-ready developers through
          hands-on, project-based education — one lesson at a time.
        </p>
      </section>

      {/* Values */}
      <section>
        <h2 className="text-2xl font-display font-bold text-white mb-6 text-center">What We Stand For</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card card-hover p-5 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-600/15 border border-brand-500/20 flex items-center justify-center flex-shrink-0">
                <Icon size={18} className="text-brand-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white mb-1">{title}</h3>
                <p className="text-sm text-surface-400 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section>
        <h2 className="text-2xl font-display font-bold text-white mb-6 text-center">Meet the Team</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {team.map(({ name, role, initials, color }) => (
            <div key={name} className="card card-hover p-5 text-center">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white font-bold text-lg mx-auto mb-3 shadow-md`}>
                {initials}
              </div>
              <p className="text-sm font-semibold text-white">{name}</p>
              <p className="text-xs text-surface-400 mt-1">{role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center pb-4">
        <h2 className="text-2xl font-display font-bold text-white mb-3">Ready to join us?</h2>
        <p className="text-surface-400 mb-6">Start your learning journey today — no credit card required.</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/courses" className="btn-primary flex items-center gap-2">Browse Courses <ArrowRight size={15} /></Link>
          <Link to="/contact" className="btn-secondary">Get in Touch</Link>
        </div>
      </section>
    </div>
  );
}
