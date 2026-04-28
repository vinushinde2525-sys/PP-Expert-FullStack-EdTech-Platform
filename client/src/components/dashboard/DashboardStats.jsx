import React from 'react';
import { Zap, BookOpen, Trophy, Target } from 'lucide-react';

const STAT_CONFIG = [
  {
    key:     'points',
    label:   'Total Points',
    icon:    Zap,
    bg:      'rgba(51,102,255,0.1)',
    border:  'rgba(51,102,255,0.2)',
    iconCls: 'text-brand-400',
    valCls:  'text-brand-300',
  },
  {
    key:     'lessons',
    label:   'Lessons Done',
    icon:    BookOpen,
    bg:      'rgba(16,185,129,0.1)',
    border:  'rgba(16,185,129,0.2)',
    iconCls: 'text-emerald-400',
    valCls:  'text-emerald-300',
  },
  {
    key:     'badges',
    label:   'Badges Earned',
    icon:    Trophy,
    bg:      'rgba(234,179,8,0.1)',
    border:  'rgba(234,179,8,0.2)',
    iconCls: 'text-yellow-400',
    valCls:  'text-yellow-300',
  },
  {
    key:     'courses',
    label:   'Courses Active',
    icon:    Target,
    bg:      'rgba(168,85,247,0.1)',
    border:  'rgba(168,85,247,0.2)',
    iconCls: 'text-purple-400',
    valCls:  'text-purple-300',
  },
];

export default function DashboardStats({ stats }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {STAT_CONFIG.map(({ key, label, icon: Icon, bg, border, iconCls, valCls }) => (
        <div
          key={key}
          className="rounded-2xl p-4 transition-all duration-300 animate-slide-up"
          style={{ background: bg, border: `1px solid ${border}` }}
        >
          <Icon size={18} className={`${iconCls} mb-3`} />
          <p className={`text-xl md:text-2xl font-display font-bold ${valCls}`}>
            {typeof stats[key] === 'number' ? stats[key].toLocaleString() : stats[key]}
          </p>
          <p className="text-xs text-slate-400 mt-1">{label}</p>
        </div>
      ))}
    </div>
  );
}
