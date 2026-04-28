import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, CheckCircle, FileText, Save, ArrowLeft } from 'lucide-react';
import { coursesData, staticCourseDetails } from '../data/courses';
import VideoPlayer from '../components/course/VideoPlayer';
import { useApp } from '../context/AppContext';

function generateLessons(course) {
  const content = staticCourseDetails[course.name] || '';
  const modules = content.split('## Module').filter(Boolean);
  const lessons = [];
  modules.forEach((mod, mIdx) => {
    const modTitleMatch = mod.match(/^\s*\d+[^:\n]*/);
    const modTitle = modTitleMatch ? modTitleMatch[0].trim() : `Module ${mIdx + 1}`;
    const lines = mod.split('\n').filter(l => l.trim().startsWith('- '));
    lines.forEach((line, lIdx) => {
      const raw = line.replace(/^-\s*\*\*/, '').replace(/\*\*.*/, '').replace(/^-\s*/, '').trim();
      lessons.push({
        id: `m${mIdx + 1}_l${lIdx + 1}`,
        title: raw.length > 3 ? raw : `Lesson ${lIdx + 1}`,
        moduleIndex: mIdx,
        moduleTitle: `Module ${mIdx + 1}: ${modTitle}`,
        duration: `${5 + (lIdx % 3) * 3}:${String(lIdx * 7 % 60).padStart(2, '0')}`,
        lessonIndex: lessons.length,
        content: raw,
      });
    });
  });
  return lessons.slice(0, course.lessons);
}

export default function Lesson() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const { completeLesson, isLessonComplete, saveNote, getNote, addPoints } = useApp();

  const course = coursesData.find(c => c.id === courseId);
  const lessons = course ? generateLessons(course) : [];
  const lessonIdx = parseInt(lessonId, 10);
  const lesson = lessons[lessonIdx];

  const [note, setNote] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('content'); // 'content' | 'notes'

  useEffect(() => {
    if (lesson) setNote(getNote(courseId, lesson.id));
  }, [lesson, courseId, getNote]);

  if (!course || !lesson) {
    return (
      <div className="text-center py-20 page-enter">
        <p className="text-surface-400 mb-4">Lesson not found.</p>
        <Link to={`/courses/${courseId}`} className="btn-primary">Back to Course</Link>
      </div>
    );
  }

  const isDone = isLessonComplete(courseId, lessonIdx);
  const hasPrev = lessonIdx > 0;
  const hasNext = lessonIdx < lessons.length - 1;

  const handleComplete = () => {
    completeLesson(courseId, lessonIdx);
    addPoints(10);
  };

  const handleSaveNote = () => {
    saveNote(courseId, lesson.id, note);
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  };

  const goNext = () => hasNext && navigate(`/courses/${courseId}/lesson/${lessonIdx + 1}`);
  const goPrev = () => hasPrev && navigate(`/courses/${courseId}/lesson/${lessonIdx - 1}`);

  return (
    <div className="page-enter max-w-5xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link to={`/courses/${courseId}`} className="p-2 rounded-lg hover:bg-white/10 text-surface-400 hover:text-white transition-colors">
          <ArrowLeft size={18} />
        </Link>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-surface-500 truncate">{course.name} · {lesson.moduleTitle}</p>
          <h1 className="text-lg font-display font-bold text-white truncate">{lesson.title}</h1>
        </div>
        {isDone && (
          <span className="flex items-center gap-1.5 text-xs text-accent-400 font-semibold flex-shrink-0">
            <CheckCircle size={14} className="fill-accent-400/20" /> Completed
          </span>
        )}
      </div>

      {/* Video player */}
      <VideoPlayer lesson={lesson} courseId={courseId} lessonIndex={lessonIdx} onComplete={handleComplete} />

      {/* Tabs: Content / Notes */}
      <div className="card overflow-hidden">
        <div className="flex border-b border-white/8">
          {['content', 'notes'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-sm font-medium capitalize transition-colors flex items-center justify-center gap-2 ${activeTab === tab ? 'text-brand-300 border-b-2 border-brand-500' : 'text-surface-400 hover:text-white'}`}
            >
              {tab === 'notes' && <FileText size={14} />}
              {tab}
            </button>
          ))}
        </div>

        <div className="p-5">
          {activeTab === 'content' ? (
            <div>
              <h3 className="text-base font-semibold text-white mb-3">{lesson.title}</h3>
              <p className="text-surface-400 text-sm leading-relaxed mb-4">
                In this lesson, you'll learn about <strong className="text-white">{lesson.content || lesson.title}</strong>.
                Follow along with the video above and complete the exercises to reinforce your understanding.
              </p>
              <div className="p-4 rounded-xl bg-brand-600/8 border border-brand-500/20">
                <p className="text-xs text-brand-300 font-semibold mb-1">💡 Pro Tip</p>
                <p className="text-xs text-surface-400">
                  Pause the video and practice in your code editor as you follow along. Active coding is far more effective than passive watching.
                </p>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-xs text-surface-400 mb-3">Your notes for this lesson (saved locally)</p>
              <textarea
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="Take notes here... (Markdown supported)"
                rows={8}
                className="input resize-none font-mono text-sm mb-3"
              />
              <button onClick={handleSaveNote} className="btn-secondary flex items-center gap-2 text-sm">
                <Save size={14} />
                {noteSaved ? 'Saved! ✓' : 'Save Notes'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Navigation footer */}
      <div className="flex items-center justify-between pt-2 pb-4">
        <button onClick={goPrev} disabled={!hasPrev} className="btn-secondary flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed">
          <ChevronLeft size={16} /> Previous
        </button>

        <span className="text-xs text-surface-500">{lessonIdx + 1} / {lessons.length}</span>

        {hasNext ? (
          <button onClick={goNext} className="btn-primary flex items-center gap-2">
            Next <ChevronRight size={16} />
          </button>
        ) : (
          <Link to={`/courses/${courseId}`} className="btn-primary flex items-center gap-2">
            Finish <CheckCircle size={16} />
          </Link>
        )}
      </div>
    </div>
  );
}
