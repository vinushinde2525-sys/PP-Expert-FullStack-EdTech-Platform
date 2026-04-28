import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Star, Users, Clock, BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import ProgressBar from '../ui/ProgressBar';

export default function CourseCard({ course, showProgress = false }) {
  const { toggleBookmark, isBookmarked, getCourseProgress, user } = useApp();
  const bookmarked = isBookmarked(course.id);
  const progress = getCourseProgress(course.id, course.lessons);
  const userRating = user.courseRatings?.[course.id];

  const levelColor = {
    Beginner:     'text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
    Intermediate: 'text-brand-400 bg-brand-500/10 border-brand-500/25',
    Advanced:     'text-red-400 bg-red-500/10 border-red-500/25',
  }[course.level] || 'text-slate-400 bg-slate-700 border-slate-600';

  return (
    <div className="card card-hover flex flex-col group overflow-hidden animate-fade-in">
      {/* Gradient top strip */}
      <div className={`h-1.5 bg-gradient-to-r ${course.color} opacity-80`} />

      <div className="p-5 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-14 h-14 rounded-xl bg-slate-800 border border-white/8 flex items-center justify-center flex-shrink-0 overflow-hidden">
            <img
              src={course.image}
              alt={course.name}
              width={40}
              height={40}
              decoding="async"
              className="w-10 h-10 object-contain"
              onError={(e) => {
                e.target.src = `https://placehold.co/40x40/1e293b/598eff?text=${course.name.charAt(0)}`;
              }}
            />
          </div>
          <button
            onClick={(e) => { e.preventDefault(); toggleBookmark(course.id); }}
            className={`p-1.5 rounded-lg transition-all duration-200 flex-shrink-0 ${
              bookmarked ? 'text-brand-400 bg-brand-500/15' : 'text-slate-500 hover:text-brand-400'
            }`}
            aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark course'}
          >
            {bookmarked ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
          </button>
        </div>

        <h3 className="font-display font-bold text-base text-white mb-1.5 leading-snug group-hover:text-brand-300 transition-colors">
          {course.name}
        </h3>
        <p className="text-sm text-slate-400 mb-4 line-clamp-2 flex-1">{course.description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`badge border ${levelColor}`}>{course.level}</span>
          <span className="badge bg-slate-800 text-slate-300 border border-slate-700">
            <BookOpen size={11} />{course.category}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
          <span className="flex items-center gap-1"><Clock size={12} />{course.duration}</span>
          <span className="flex items-center gap-1"><BookOpen size={12} />{course.lessons} lessons</span>
          <span className="flex items-center gap-1"><Users size={12} />{course.students.toLocaleString()}</span>
        </div>

        <div className="flex items-center gap-1.5 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} size={13}
              className={star <= Math.round(userRating || course.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'}
            />
          ))}
          <span className="text-xs text-slate-400 ml-1">{(userRating || course.rating).toFixed(1)}</span>
        </div>

        {showProgress && progress > 0 && (
          <div className="mb-4">
            <ProgressBar value={progress} label={`${progress}% complete`} />
          </div>
        )}

        <Link to={`/courses/${course.id}`} className="btn-primary text-center mt-auto">
          {progress > 0 ? 'Continue Course' : 'View Course'}
        </Link>
      </div>
    </div>
  );
}
