import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, Zap, Target, TrendingUp, CheckCircle } from 'lucide-react';
import { RadialBarChart, RadialBar, ResponsiveContainer, Tooltip } from 'recharts';
import { coursesData } from '../data/courses';
import { useApp } from '../context/AppContext';
import DashboardStats from '../components/dashboard/DashboardStats';
import ProgressBar from '../components/ui/ProgressBar';
import CourseCard from '../components/course/CourseCard';

export default function Dashboard() {
  const { user, getCourseProgress, BADGES_CONFIG } = useApp();

  const totalLessons   = Object.keys(user.completedLessons || {}).length;
  const totalBadges    = (user.badges || []).length;
  const completedCourses = user.completedCourses || [];

  const inProgressCourses = coursesData.filter(c => {
    const p = getCourseProgress(c.id, c.lessons);
    return p > 0 && p < 100;
  });

  const recommended = coursesData
    .filter(c => getCourseProgress(c.id, c.lessons) === 0)
    .slice(0, 4);

  const stats = {
    points:  user.points,
    lessons: totalLessons,
    badges:  totalBadges,
    courses: completedCourses.length + inProgressCourses.length,
  };

  const quizScores    = Object.entries(user.quizScores || {});
  const avgQuizScore  = quizScores.length > 0
    ? Math.round(quizScores.reduce((sum, [, s]) => sum + (s.score / s.total) * 100, 0) / quizScores.length)
    : 0;

  const chartData = [{ name: 'Score', value: avgQuizScore, fill: '#3366ff' }];

  return (
    <div className="page-enter space-y-6 md:space-y-8">

      {/* ── Welcome header ─────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 text-sm mt-0.5">
            Welcome back, <span className="text-white font-medium">{user.name}</span>
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-xl
                        bg-brand-600/10 border border-brand-500/20 w-fit">
          <Zap size={16} className="text-brand-400" />
          <span className="text-sm font-bold text-brand-300">{user.points.toLocaleString()} pts</span>
        </div>
      </div>

      {/* ── Stats grid ─────────────────────────────────── */}
      <DashboardStats stats={stats} />

      {/* ── Main two-column layout ─────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Left / main column */}
        <div className="xl:col-span-2 space-y-6">

          {/* In-progress courses */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-display font-bold text-white flex items-center gap-2">
                <Target size={17} className="text-brand-400" /> In Progress
              </h2>
              {inProgressCourses.length > 0 && (
                <Link to="/courses" className="text-xs text-brand-400 hover:text-brand-300 transition-colors">
                  Browse more →
                </Link>
              )}
            </div>

            {inProgressCourses.length === 0 ? (
              <div className="card p-8 text-center">
                <BookOpen size={36} className="text-slate-600 mx-auto mb-3" />
                <p className="text-slate-400 text-sm mb-4">No courses in progress yet.</p>
                <Link to="/courses" className="btn-primary inline-flex items-center gap-2">
                  Browse Courses <ArrowRight size={14} />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {inProgressCourses.map(course => {
                  const progress = getCourseProgress(course.id, course.lessons);
                  return (
                    <Link
                      key={course.id}
                      to={`/courses/${course.id}`}
                      className="card p-4 flex items-center gap-3 group hover:border-brand-500/40 transition-all duration-200"
                      style={{ transition: 'border-color 0.2s, transform 0.2s' }}
                    >
                      {/* Logo */}
                      <div className="w-11 h-11 rounded-xl bg-slate-800 border border-white/8
                                      flex items-center justify-center flex-shrink-0">
                        <img
                          src={course.image} alt={course.name}
                          width={28} height={28} decoding="async"
                          className="w-7 h-7 object-contain"
                          onError={e => {
                            e.target.src = `https://placehold.co/28x28/1e293b/598eff?text=${course.name.charAt(0)}`;
                          }}
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white group-hover:text-brand-300
                                      transition-colors truncate leading-snug mb-1.5">
                          {course.name}
                        </p>
                        <ProgressBar value={progress} size="sm" showLabel={false} />
                        <p className="text-xs text-slate-500 mt-1">{progress}% complete</p>
                      </div>

                      <ArrowRight
                        size={15}
                        className="text-slate-600 group-hover:text-brand-400 transition-colors flex-shrink-0"
                      />
                    </Link>
                  );
                })}
              </div>
            )}
          </section>

          {/* Completed courses */}
          {completedCourses.length > 0 && (
            <section>
              <h2 className="text-base font-display font-bold text-white flex items-center gap-2 mb-3">
                <Award size={17} className="text-yellow-400" /> Completed Courses
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {completedCourses.map(id => {
                  const c = coursesData.find(x => x.id === id);
                  if (!c) return null;
                  return (
                    <div key={id} className="card p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20
                                      flex items-center justify-center flex-shrink-0">
                        <CheckCircle size={18} className="text-emerald-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{c.name}</p>
                        <p className="text-xs text-emerald-400">Completed · +200 pts</p>
                      </div>
                      <Link
                        to={`/certificate/${id}`}
                        className="text-xs text-brand-400 hover:text-brand-300 transition-colors whitespace-nowrap flex-shrink-0"
                      >
                        Certificate →
                      </Link>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* ── Right sidebar ──────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-4 xl:gap-4 self-start">

          {/* Quiz performance */}
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <TrendingUp size={16} className="text-brand-400" /> Quiz Performance
            </h3>

            {quizScores.length === 0 ? (
              <div className="text-center py-4">
                <p className="text-xs text-slate-400">No quizzes taken yet.</p>
                <p className="text-xs text-slate-500 mt-1">Take a quiz to see your score!</p>
              </div>
            ) : (
              <>
                <div className="relative h-28">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart
                      cx="50%" cy="50%"
                      innerRadius="55%" outerRadius="80%"
                      data={chartData} startAngle={90} endAngle={-270}
                    >
                      <RadialBar dataKey="value" cornerRadius={8} background={{ fill: '#1e293b' }} />
                      <Tooltip
                        formatter={(v) => [`${v}%`, 'Avg Score']}
                        contentStyle={{
                          background: '#1e293b',
                          border: '1px solid rgba(51,102,255,0.2)',
                          borderRadius: 8,
                          fontSize: 12,
                        }}
                      />
                    </RadialBarChart>
                  </ResponsiveContainer>
                  {/* Centered label inside the radial chart */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-xl font-display font-bold text-brand-300">{avgQuizScore}%</span>
                    <span className="text-[10px] text-slate-500">avg score</span>
                  </div>
                </div>

                <div className="mt-3 space-y-2 max-h-32 overflow-y-auto no-scrollbar">
                  {quizScores.map(([id, s]) => {
                    const c = coursesData.find(x => x.id === id);
                    const pct = Math.round((s.score / s.total) * 100);
                    return (
                      <div key={id} className="flex items-center gap-2 text-xs">
                        <div className="flex-1 min-w-0">
                          <p className="text-slate-400 truncate">{c?.name || id}</p>
                          <div className="h-1 rounded-full bg-slate-700 mt-1 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-brand-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                        <span className="text-brand-300 font-semibold flex-shrink-0">
                          {s.score}/{s.total}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Badges */}
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-white mb-1">Badges & Achievements</h3>
            <p className="text-xs text-slate-500 mb-4">
              {totalBadges}/{BADGES_CONFIG.length} earned
            </p>
            <div className="grid grid-cols-4 gap-2">
              {BADGES_CONFIG.map(badge => {
                const earned = (user.badges || []).includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    title={`${badge.label}${!earned ? ' (Locked)' : ''}`}
                    className={`aspect-square rounded-xl flex items-center justify-center text-xl
                                transition-all duration-200 cursor-default
                                ${earned
                                  ? 'bg-brand-600/15 border border-brand-500/30'
                                  : 'bg-slate-800 border border-slate-700 opacity-30 grayscale'
                                }`}
                  >
                    {badge.icon}
                  </div>
                );
              })}
            </div>
            {totalBadges === 0 && (
              <p className="text-xs text-slate-500 text-center mt-3">
                Complete lessons to earn badges!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ── Recommended courses ────────────────────────── */}
      {recommended.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-display font-bold text-white flex items-center gap-2">
              <Zap size={17} className="text-brand-400" /> Recommended for You
            </h2>
            <Link to="/courses" className="text-xs text-brand-400 hover:text-brand-300 transition-colors">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {recommended.map(c => <CourseCard key={c.id} course={c} />)}
          </div>
        </section>
      )}
    </div>
  );
}
