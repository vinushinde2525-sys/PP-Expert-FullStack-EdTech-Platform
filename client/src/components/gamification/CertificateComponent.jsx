import React, { useRef } from 'react';
import { Award, Download, Share2 } from 'lucide-react';

export default function CertificateComponent({ course, user, completedDate }) {
  const certRef = useRef(null);

  const handleDownload = () => {
    // In a real app, you'd use html2canvas + jsPDF here
    alert('In a production app, this would download a PDF certificate. Install html2canvas and jsPDF to enable this feature.');
  };

  return (
    <div className="animate-fade-in">
      {/* Certificate card */}
      <div
        ref={certRef}
        className="relative max-w-2xl mx-auto rounded-2xl overflow-hidden border-2 border-brand-500/40 shadow-glow-brand"
        style={{
          background: 'linear-gradient(135deg, #0a0f1e 0%, #111c3a 50%, #0a1628 100%)',
        }}
      >
        {/* Decorative corner accents */}
        <div className="absolute top-3 left-3 w-12 h-12 border-t-2 border-l-2 border-brand-500/60 rounded-tl-lg" />
        <div className="absolute top-3 right-3 w-12 h-12 border-t-2 border-r-2 border-brand-500/60 rounded-tr-lg" />
        <div className="absolute bottom-3 left-3 w-12 h-12 border-b-2 border-l-2 border-brand-500/60 rounded-bl-lg" />
        <div className="absolute bottom-3 right-3 w-12 h-12 border-b-2 border-r-2 border-brand-500/60 rounded-br-lg" />

        {/* Background grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'linear-gradient(rgba(51,102,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(51,102,255,0.5) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative z-10 p-8 md:p-12 text-center">
          {/* Logo/badge */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-600 to-accent-500 flex items-center justify-center mx-auto mb-6 shadow-glow-brand">
            <Award size={36} className="text-white" />
          </div>

          <p className="text-xs font-semibold text-brand-400 uppercase tracking-[0.3em] mb-2">Certificate of Completion</p>
          <p className="text-surface-400 text-sm mb-4">This certifies that</p>

          <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-2" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
            {user.name}
          </h2>

          <p className="text-surface-400 text-sm mb-3">has successfully completed</p>

          <h3 className="text-xl md:text-2xl font-display font-bold text-gradient mb-6">
            {course.name}
          </h3>

          {/* Course details */}
          <div className="flex items-center justify-center gap-6 mb-6 text-xs text-surface-400">
            <span>{course.lessons} lessons</span>
            <span className="text-surface-600">·</span>
            <span>{course.duration}</span>
            <span className="text-surface-600">·</span>
            <span>{course.level}</span>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />
            <div className="w-2 h-2 rounded-full bg-brand-500" />
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />
          </div>

          <div className="flex items-center justify-between text-xs text-surface-500">
            <div className="text-left">
              <p className="text-surface-300 font-semibold">PP Expert</p>
              <p>Authorized Issuer</p>
            </div>
            <div className="text-center">
              <p className="text-surface-300 font-semibold font-mono">{user.points}pts</p>
              <p>Earned Points</p>
            </div>
            <div className="text-right">
              <p className="text-surface-300 font-semibold">{completedDate}</p>
              <p>Completed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center justify-center gap-3 mt-6">
        <button onClick={handleDownload} className="btn-primary flex items-center gap-2">
          <Download size={16} /> Download PDF
        </button>
        <button
          onClick={() => navigator.share?.({ title: `${course.name} Certificate`, text: `I completed ${course.name} on PP Expert!` })}
          className="btn-secondary flex items-center gap-2"
        >
          <Share2 size={16} /> Share
        </button>
      </div>
    </div>
  );
}
