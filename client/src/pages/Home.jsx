import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, BookOpen, Trophy, Users, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { coursesData } from '../data/courses';
import CourseCard from '../components/course/CourseCard';
import { useApp } from '../context/AppContext';

const carouselSlides = [
  {
    badge: 'Trusted by 40,000+ students',
    title: 'Master Modern',
    highlight: 'Web Development',
    sub: 'From zero to job-ready in months. Expert-crafted courses in React, Node.js, Python, and more.',
    cta: 'Browse Courses',
    ctaLink: '/courses',
    accent: 'from-brand-500 to-cyan-400',
  },
  {
    badge: 'Project-based learning',
    title: 'Build Real',
    highlight: 'World Projects',
    sub: 'Every course includes hands-on projects and quizzes to reinforce your skills.',
    cta: 'View Dashboard',
    ctaLink: '/dashboard',
    accent: 'from-accent-500 to-brand-400',
  },
  {
    badge: 'Earn while you learn',
    title: 'Collect Badges &',
    highlight: 'Certificates',
    sub: 'Gamified learning paths with badges, points, and shareable completion certificates.',
    cta: 'See Leaderboard',
    ctaLink: '/leaderboard',
    accent: 'from-yellow-500 to-orange-400',
  },
];

const stats = [
  { label: 'Students', value: '40K+', icon: Users },
  { label: 'Courses', value: '10+', icon: BookOpen },
  { label: 'Lessons', value: '400+', icon: Zap },
  { label: 'Avg Rating', value: '4.8★', icon: Star },
];

export default function Home() {
  const { user, getCourseProgress } = useApp();
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % carouselSlides.length), 5000);
    return () => clearInterval(t);
  }, []);

  // Find in-progress courses
  const inProgress = coursesData.filter(c => getCourseProgress(c.id, c.lessons) > 0 && getCourseProgress(c.id, c.lessons) < 100);
  // Featured = top 4 by students
  const featured = [...coursesData].sort((a, b) => b.students - a.students).slice(0, 4);

  const s = carouselSlides[slide];

  return (
    <div className="space-y-16 page-enter">
      {/* Hero carousel */}
      <section className="relative rounded-3xl overflow-hidden min-h-[360px] md:min-h-[400px] flex items-center"
        style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #111c3a 60%, #0a1628 100%)' }}
      >
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-brand-600/10 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-accent-500/8 blur-3xl" />
        </div>

        <div className="relative z-10 flex-1 p-8 md:p-14 max-w-2xl">
          <span className={`badge bg-gradient-to-r ${s.accent} text-white mb-5 inline-flex`}>{s.badge}</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white leading-tight mb-3">
            {s.title}<br />
            <span className={`text-gradient`}>{s.highlight}</span>
          </h1>
          <p className="text-surface-400 text-base md:text-lg mb-8 leading-relaxed">{s.sub}</p>
          <div className="flex flex-wrap gap-3">
            <Link to={s.ctaLink} className="btn-primary flex items-center gap-2">
              {s.cta} <ArrowRight size={16} />
            </Link>
            {user.points > 0 && (
              <Link to="/dashboard" className="btn-ghost flex items-center gap-2">
                <Zap size={14} className="text-brand-400" /> {user.points} pts
              </Link>
            )}
          </div>
        </div>

        {/* Carousel controls */}
        <div className="absolute bottom-5 left-8 md:left-14 flex items-center gap-3">
          {carouselSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`rounded-full transition-all duration-300 ${i === slide ? 'w-6 h-2 bg-brand-400' : 'w-2 h-2 bg-surface-600 hover:bg-surface-400'}`}
            />
          ))}
        </div>

        <button onClick={() => setSlide(s => (s - 1 + carouselSlides.length) % carouselSlides.length)}
          className="absolute right-14 bottom-4 p-1.5 rounded-full bg-white/8 hover:bg-white/15 text-white transition-colors hidden md:flex">
          <ChevronLeft size={16} />
        </button>
        <button onClick={() => setSlide(s => (s + 1) % carouselSlides.length)}
          className="absolute right-4 bottom-4 p-1.5 rounded-full bg-white/8 hover:bg-white/15 text-white transition-colors hidden md:flex">
          <ChevronRight size={16} />
        </button>
      </section>

      {/* Stats row */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="card p-4 text-center hover:border-brand-500/30 transition-colors">
            <Icon size={20} className="text-brand-400 mx-auto mb-2" />
            <p className="text-2xl font-display font-bold text-white">{value}</p>
            <p className="text-xs text-surface-400">{label}</p>
          </div>
        ))}
      </section>

      {/* Continue learning (if in progress) */}
      {inProgress.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="section-title text-2xl">Continue Learning</h2>
            <Link to="/dashboard" className="btn-ghost text-xs flex items-center gap-1">
              Dashboard <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {inProgress.map(c => <CourseCard key={c.id} course={c} showProgress />)}
          </div>
        </section>
      )}

      {/* Featured courses */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="section-title text-2xl mb-1">Popular Courses</h2>
            <p className="text-sm text-surface-400">Most enrolled by our students</p>
          </div>
          <Link to="/courses" className="btn-secondary flex items-center gap-2 text-xs">
            View All <ArrowRight size={13} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {featured.map(c => <CourseCard key={c.id} course={c} showProgress />)}
        </div>
      </section>

      {/* CTA banner */}
      <section className="rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, rgba(51,102,255,0.15) 0%, rgba(16,185,129,0.1) 100%)' }}
      >
        <div className="absolute inset-0 border border-brand-500/20 rounded-2xl pointer-events-none" />
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-3">Ready to start coding?</h2>
        <p className="text-surface-400 mb-6 max-w-xl mx-auto">Join thousands of developers who've transformed their careers with PP Expert.</p>
        <Link to="/courses" className="btn-primary inline-flex items-center gap-2 px-8 py-3 text-base">
          Start Learning Free <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}
