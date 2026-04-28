import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Home, BookOpen, LayoutDashboard, Trophy, Info, Mail, X, Zap, Star } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const navItems = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/courses', label: 'Courses', icon: BookOpen },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { to: '/about', label: 'About', icon: Info },
  { to: '/contact', label: 'Contact', icon: Mail },
];

export default function Sidebar({ mobile, onClose }) {
  const { user, BADGES_CONFIG, getBadgeConfig } = useApp();
  const earnedBadges = user.badges || [];
  const totalLessons = Object.keys(user.completedLessons || {}).length;

  return (
    <div className={`h-full flex flex-col bg-surface-900/95 border-r border-white/8 ${mobile ? 'pt-4' : 'pt-4'}`}>
      {mobile && (
        <div className="flex items-center justify-between px-4 mb-4">
          <Link to="/" onClick={onClose} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">PP</span>
            </div>
            <span className="font-display font-bold text-lg text-gradient">PP Expert</span>
          </Link>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10 text-surface-400 hover:text-white transition-colors">
            <X size={18} />
          </button>
        </div>
      )}

      {/* User stats mini card */}
      <div className="mx-3 mb-4 p-3 rounded-xl bg-brand-600/10 border border-brand-500/20">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {user.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">{user.name}</p>
            <p className="text-xs text-surface-400">{totalLessons} lessons done</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Zap size={12} className="text-brand-400 flex-shrink-0" />
          <span className="text-xs text-brand-300 font-semibold">{user.points.toLocaleString()} pts</span>
          {earnedBadges.length > 0 && (
            <>
              <span className="text-surface-600">·</span>
              <Star size={12} className="text-yellow-400 flex-shrink-0" />
              <span className="text-xs text-yellow-300">{earnedBadges.length} badges</span>
            </>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-3 space-y-1 flex-1">
        <p className="text-xs font-semibold text-surface-500 uppercase tracking-widest px-3 mb-2">Navigation</p>
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onClose}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Badges strip */}
      {earnedBadges.length > 0 && (
        <div className="px-3 py-3 border-t border-white/8">
          <p className="text-xs text-surface-500 uppercase tracking-widest mb-2 px-1">Badges</p>
          <div className="flex flex-wrap gap-1.5 px-1">
            {earnedBadges.map(id => {
              const b = getBadgeConfig(id);
              return b ? (
                <span key={id} title={b.label} className="text-lg cursor-default">{b.icon}</span>
              ) : null;
            })}
          </div>
        </div>
      )}

      <div className="px-3 py-3 border-t border-white/8">
        <p className="text-xs text-surface-500 text-center">© 2025 PP Expert</p>
      </div>
    </div>
  );
}
