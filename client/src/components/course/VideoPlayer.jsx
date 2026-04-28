import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, CheckCircle } from 'lucide-react';

export default function VideoPlayer({ lesson, courseId, lessonIndex, onComplete }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [completed, setCompleted] = useState(false);

  // Since we don't have real videos, simulate with a placeholder
  const handleComplete = () => {
    if (!completed) {
      setCompleted(true);
      onComplete && onComplete();
    }
  };

  return (
    <div className="card overflow-hidden animate-fade-in">
      {/* Video screen area */}
      <div className="relative bg-black aspect-video flex items-center justify-center group">
        {/* Placeholder "video" */}
        <div className="absolute inset-0 bg-gradient-to-br from-surface-900 via-brand-950 to-surface-950 flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-brand-600/20 border-2 border-brand-500/40 flex items-center justify-center mx-auto mb-4 animate-pulse-slow">
              <Play size={32} className="text-brand-400 ml-1" />
            </div>
            <p className="text-surface-300 text-sm font-medium">{lesson.title}</p>
            <p className="text-surface-500 text-xs mt-1">{lesson.duration}</p>
          </div>
        </div>

        {/* Play overlay */}
        <button
          onClick={() => setPlaying(!playing)}
          className="relative z-10 w-16 h-16 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-all duration-200 backdrop-blur-sm border border-white/20 group-hover:scale-110"
        >
          {playing ? <Pause size={24} className="text-white" /> : <Play size={24} className="text-white ml-0.5" />}
        </button>

        {/* Duration badge */}
        <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/60 text-xs text-white font-mono">
          {lesson.duration}
        </div>
      </div>

      {/* Controls bar */}
      <div className="p-4 border-t border-white/8 flex items-center gap-3 bg-surface-900/50">
        <button onClick={() => setPlaying(!playing)} className="p-2 rounded-lg hover:bg-white/10 text-surface-300 hover:text-white transition-colors">
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>

        {/* Fake progress bar */}
        <div className="flex-1 h-1.5 bg-surface-700 rounded-full overflow-hidden cursor-pointer">
          <div className="h-full bg-gradient-to-r from-brand-600 to-accent-500 w-0 hover:w-1/3 transition-all duration-300" />
        </div>

        <button onClick={() => setMuted(!muted)} className="p-2 rounded-lg hover:bg-white/10 text-surface-300 hover:text-white transition-colors">
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        <button className="p-2 rounded-lg hover:bg-white/10 text-surface-300 hover:text-white transition-colors">
          <Maximize size={16} />
        </button>

        {!completed ? (
          <button
            onClick={handleComplete}
            className="btn-primary flex items-center gap-1.5 text-xs py-1.5"
          >
            <CheckCircle size={14} /> Mark Done
          </button>
        ) : (
          <span className="flex items-center gap-1.5 text-xs text-accent-400 font-semibold">
            <CheckCircle size={14} className="fill-accent-400" /> Completed
          </span>
        )}
      </div>
    </div>
  );
}
