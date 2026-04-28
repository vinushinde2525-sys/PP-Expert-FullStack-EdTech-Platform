import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BookOpen, Clock, Users, Star, Bookmark, BookmarkCheck, Play, CheckCircle, Award, ChevronDown, ChevronUp } from 'lucide-react';
import { coursesData, staticCourseDetails, quizData } from '../data/courses';
import { useApp } from '../context/AppContext';
import ProgressBar from '../components/ui/ProgressBar';
import QuizComponent from '../components/quiz/QuizComponent';

// Generate lesson list from course data
function generateLessons(course) {
  const content = staticCourseDetails[course.name] || '';
  const modules = content.split('## Module').filter(Boolean);
  const lessons = [];
  modules.forEach((mod, mIdx) => {
    const lines = mod.split('\n').filter(l => l.trim().startsWith('- '));
    lines.forEach((line, lIdx) => {
      const title = line.replace(/^-\s*\*\*/, '').replace(/\*\*.*/, '').replace(/^-\s*/, '').trim();
      lessons.push({
        id: `m${mIdx + 1}_l${lIdx + 1}`,
        title: title.length > 3 ? title : `Lesson ${lIdx + 1}`,
        moduleIndex: mIdx,
        moduleTitle: `Module ${mIdx + 1}`,
        duration: `${5 + (lIdx % 3) * 3}:${String(lIdx * 7 % 60).padStart(2, '0')}`,
        lessonIndex: lessons.length,
      });
    });
  });
  return lessons.slice(0, course.lessons);
}

export default function CourseDetail() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { toggleBookmark, isBookmarked, getCourseProgress, isLessonComplete, rateCourse, user, markCourseComplete } = useApp();
  const [expandedModules, setExpandedModules] = useState([0]);
  const [showQuiz, setShowQuiz] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);

  const course = coursesData.find(c => c.id === courseId);
  if (!course) return (
    <div className="text-center py-20 page-enter">
      <p className="text-surface-400 mb-4">Course not found.</p>
      <Link to="/courses" className="btn-primary">Back to Courses</Link>
    </div>
  );

  const lessons = generateLessons(course);
  const progress = getCourseProgress(courseId, lessons.length);
  const bookmarked = isBookmarked(courseId);
  const userRating = user.courseRatings?.[courseId] || 0;
  const quizQuestions = quizData[courseId] || quizData['javascript'];
  const completedCount = lessons.filter((_, i) => isLessonComplete(courseId, i)).length;

  // Group lessons by module
  const modules = lessons.reduce((acc, lesson) => {
    const key = lesson.moduleTitle;
    if (!acc[key]) acc[key] = [];
    acc[key].push(lesson);
    return acc;
  }, {});

  const toggleModule = (idx) => {
    setExpandedModules(prev =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  const handleStartCourse = () => {
    navigate(`/courses/${courseId}/lesson/0`);
  };

  const handleMarkComplete = () => {
    markCourseComplete(courseId);
  };

  return (
    <div className="page-enter space-y-8">
      {/* Breadcrumb */}
      <nav className="text-xs text-surface-500 flex items-center gap-2">
        <Link to="/courses" className="hover:text-white transition-colors">Courses</Link>
        <span>/</span>
        <span className="text-surface-300">{course.name}</span>
      </nav>

      {/* Course header */}
      <div className={`rounded-2xl p-6 md:p-8 bg-gradient-to-br ${course.color} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center">
          <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center flex-shrink-0">
            <img src={course.image} alt={course.name} width={48} height={48} decoding="async"
              className="w-12 h-12 object-contain"
              onError={e => { e.target.src = `https://placehold.co/48x48/1e293b/ffffff?text=${course.name.charAt(0)}`; }} />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="badge bg-white/15 text-white border border-white/20">{course.level}</span>
              <span className="badge bg-white/15 text-white border border-white/20">{course.category}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-2">{course.name}</h1>
            <p className="text-white/80 text-sm mb-3">{course.description}</p>
            <div className="flex flex-wrap gap-4 text-xs text-white/70">
              <span className="flex items-center gap-1"><Clock size={12} />{course.duration}</span>
              <span className="flex items-center gap-1"><BookOpen size={12} />{course.lessons} lessons</span>
              <span className="flex items-center gap-1"><Users size={12} />{course.students.toLocaleString()} students</span>
              <span className="flex items-center gap-1"><Star size={12} className="fill-yellow-400 text-yellow-400" />{course.rating}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 w-full md:w-auto">
            <button onClick={handleStartCourse} className="btn-primary flex items-center gap-2 justify-center">
              <Play size={15} /> {progress > 0 ? 'Continue' : 'Start Course'}
            </button>
            <button
              onClick={() => toggleBookmark(courseId)}
              className={`btn-secondary flex items-center gap-2 justify-center ${bookmarked ? 'text-brand-300' : ''}`}
            >
              {bookmarked ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
              {bookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      {progress > 0 && (
        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-white">Your Progress</span>
            <span className="text-xs text-surface-400">{completedCount} / {lessons.length} lessons</span>
          </div>
          <ProgressBar value={progress} size="lg" />
          {progress === 100 && (
            <div className="mt-3 flex items-center gap-3">
              <span className="text-accent-400 text-sm font-semibold flex items-center gap-1"><CheckCircle size={14} /> Course Complete!</span>
              <Link to={`/certificate/${courseId}`} className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">
                <Award size={12} /> Get Certificate
              </Link>
              {!user.completedCourses.includes(courseId) && (
                <button onClick={handleMarkComplete} className="text-xs btn-primary py-1 px-3">Claim Completion</button>
              )}
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lesson list */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-lg font-display font-bold text-white">Course Content</h2>
          {Object.entries(modules).map(([modTitle, modLessons], mIdx) => (
            <div key={modTitle} className="card overflow-hidden">
              <button
                onClick={() => toggleModule(mIdx)}
                className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-brand-600/20 border border-brand-500/30 text-brand-400 text-xs font-bold flex items-center justify-center">
                    {mIdx + 1}
                  </span>
                  <span className="text-sm font-semibold text-white">{modTitle}</span>
                  <span className="text-xs text-surface-500">({modLessons.length} lessons)</span>
                </div>
                {expandedModules.includes(mIdx) ? <ChevronUp size={16} className="text-surface-400" /> : <ChevronDown size={16} className="text-surface-400" />}
              </button>
              {expandedModules.includes(mIdx) && (
                <div className="border-t border-white/8">
                  {modLessons.map((lesson) => {
                    const done = isLessonComplete(courseId, lesson.lessonIndex);
                    return (
                      <Link
                        key={lesson.id}
                        to={`/courses/${courseId}/lesson/${lesson.lessonIndex}`}
                        className="flex items-center gap-3 p-3 pl-14 hover:bg-white/5 transition-colors border-b border-white/5 last:border-0 group"
                      >
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${done ? 'bg-accent-500/20 border border-accent-500/40' : 'bg-surface-800 border border-surface-700 group-hover:border-brand-500/40'}`}>
                          {done ? <CheckCircle size={12} className="text-accent-400 fill-accent-400/20" /> : <Play size={10} className="text-surface-400 group-hover:text-brand-400 ml-0.5" />}
                        </div>
                        <span className={`text-sm flex-1 truncate ${done ? 'text-surface-400 line-through decoration-surface-600' : 'text-surface-300 group-hover:text-white'}`}>
                          {lesson.title}
                        </span>
                        <span className="text-xs text-surface-500 font-mono">{lesson.duration}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Sidebar: rating + quiz */}
        <div className="space-y-4">
          {/* Rate this course */}
          <div className="card p-4">
            <h3 className="text-sm font-semibold text-white mb-3">Rate this Course</h3>
            <div className="flex items-center gap-1 mb-2">
              {[1,2,3,4,5].map(star => (
                <button
                  key={star}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => rateCourse(courseId, star)}
                  className="transition-transform hover:scale-110"
                >
                  <Star size={22} className={`transition-colors ${star <= (hoverRating || userRating) ? 'text-yellow-400 fill-yellow-400' : 'text-surface-600'}`} />
                </button>
              ))}
            </div>
            {userRating > 0 && <p className="text-xs text-surface-400">You rated this {userRating}/5</p>}
          </div>

          {/* Quiz section */}
          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-white">Course Quiz</h3>
              <span className="text-xs text-surface-500">{quizQuestions.length} questions</span>
            </div>
            <p className="text-xs text-surface-400 mb-3">Test your knowledge and earn points!</p>
            {!showQuiz ? (
              <button onClick={() => setShowQuiz(true)} className="btn-primary w-full text-sm">Start Quiz</button>
            ) : (
              <QuizComponent courseId={courseId} questions={quizQuestions} />
            )}
          </div>

          {/* Certificate link */}
          {user.completedCourses.includes(courseId) && (
            <Link to={`/certificate/${courseId}`} className="card p-4 flex items-center gap-3 hover:border-brand-500/40 transition-colors group">
              <Award size={24} className="text-yellow-400 group-hover:scale-110 transition-transform" />
              <div>
                <p className="text-sm font-semibold text-white">View Certificate</p>
                <p className="text-xs text-surface-400">You completed this course</p>
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
