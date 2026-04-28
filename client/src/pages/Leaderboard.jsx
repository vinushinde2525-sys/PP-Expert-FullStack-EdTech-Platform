import React from 'react';
import { Trophy, Crown, Zap, Star, Medal, TrendingUp } from 'lucide-react';
import { sampleLeaderboard } from '../data/courses';
import { useApp } from '../context/AppContext';

export default function Leaderboard() {
  const { user } = useApp();

  // Build combined board with current user inserted
  const userEntry = {
    name:    user.name + ' (You)',
    points:  user.points,
    badges:  (user.badges || []).length,
    avatar:  (user.name.charAt(0) + (user.name.charAt(1) || 'U')).toUpperCase(),
    isUser:  true,
  };

  const combined = [...sampleLeaderboard, userEntry]
    .sort((a, b) => b.points - a.points)
    .map((e, i) => ({ ...e, rank: i + 1 }));

  const top3 = combined.slice(0, 3);
  // podium order: 2nd | 1st | 3rd
  const podiumOrder = [top3[1], top3[0], top3[2]].filter(Boolean);

  const podiumStyles = {
    0: { // 2nd place
      barH:   'h-20 md:h-24',
      barBg:  'bg-slate-700/60 border border-slate-600/40',
      label:  'bg-slate-700 text-slate-300',
      crown:  <Medal size={18} className="text-slate-300" />,
      ring:   'ring-2 ring-slate-500/40',
    },
    1: { // 1st place
      barH:   'h-28 md:h-36',
      barBg:  'bg-yellow-500/10 border border-yellow-500/30',
      label:  'bg-yellow-500/20 text-yellow-300',
      crown:  <Crown size={22} className="text-yellow-400" />,
      ring:   'ring-2 ring-yellow-500/50',
    },
    2: { // 3rd place
      barH:   'h-16 md:h-20',
      barBg:  'bg-amber-700/10 border border-amber-600/30',
      label:  'bg-amber-700/20 text-amber-400',
      crown:  <Medal size={16} className="text-amber-500" />,
      ring:   'ring-2 ring-amber-600/40',
    },
  };

  const earnTips = [
    { label: 'Complete a lesson',   pts: '+10 pts' },
    { label: 'Correct quiz answer', pts: '+20 pts' },
    { label: 'Complete a course',   pts: '+200 pts' },
    { label: 'First lesson done',   pts: 'Badge 🎯' },
  ];

  return (
    <div className="page-enter w-full max-w-2xl mx-auto space-y-6 md:space-y-8 px-0">

      {/* ── Header ──────────────────────────────────────── */}
      <div className="text-center">
        <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-500
                        flex items-center justify-center mx-auto mb-3 shadow-lg">
          <Trophy size={26} className="text-white" />
        </div>
        <h1 className="text-2xl md:text-3xl font-display font-bold text-white mb-1">Leaderboard</h1>
        <p className="text-slate-400 text-sm">Top learners ranked by points earned</p>
      </div>

      {/* ── Podium ──────────────────────────────────────── */}
      <div className="card p-4 md:p-6">
        <div className="flex items-end justify-center gap-2 sm:gap-4 md:gap-6">
          {podiumOrder.map((entry, i) => {
            const s = podiumStyles[i];
            const realRank = i === 0 ? 2 : i === 1 ? 1 : 3;
            return (
              <div
                key={entry.rank}
                className="flex flex-col items-center flex-1 max-w-[110px]"
              >
                {/* Avatar */}
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center
                                 text-xs md:text-sm font-bold mb-1.5 ${s.ring}
                                 ${entry.isUser
                                   ? 'bg-gradient-to-br from-brand-500 to-emerald-500 text-white'
                                   : 'bg-slate-700 text-white'
                                 }`}>
                  {entry.avatar}
                </div>

                {/* Name */}
                <p className="text-xs text-white font-semibold text-center leading-tight mb-0.5
                               w-full truncate px-1">
                  {entry.isUser ? 'You' : entry.name.split(' ')[0]}
                </p>

                {/* Points */}
                <p className="text-[10px] md:text-xs text-slate-400 mb-2 font-mono">
                  {entry.points.toLocaleString()}
                </p>

                {/* Podium bar */}
                <div className={`w-full ${s.barH} rounded-t-xl flex items-center justify-center ${s.barBg}`}>
                  {s.crown}
                </div>

                {/* Rank label */}
                <div className={`w-full py-1 md:py-1.5 text-center text-xs font-bold rounded-b-lg ${s.label}`}>
                  #{realRank}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Full table ──────────────────────────────────── */}
      <div className="card overflow-hidden">
        {/* Table header */}
        <div className="hidden sm:grid grid-cols-[2rem_2.5rem_1fr_auto] gap-3 px-4 py-2.5
                        border-b border-white/8 text-xs text-slate-500 font-semibold uppercase tracking-wider">
          <span>#</span>
          <span />
          <span>Student</span>
          <span className="text-right">Points</span>
        </div>

        {combined.map((entry) => (
          <div
            key={entry.rank}
            className={`flex items-center gap-3 px-4 py-3 border-b border-white/5 last:border-0
                        transition-colors
                        ${entry.isUser
                          ? 'border-l-2 border-l-brand-500 pl-3.5'
                          : 'hover:bg-white/[0.025]'
                        }`}
            style={entry.isUser ? { backgroundColor: 'rgba(51,102,255,0.05)' } : {}}
          >
            {/* Rank medal / number */}
            <div className="w-7 text-center flex-shrink-0">
              {entry.rank <= 3 ? (
                <span className="text-base leading-none">
                  {['🥇','🥈','🥉'][entry.rank - 1]}
                </span>
              ) : (
                <span className={`text-xs font-mono font-bold
                                  ${entry.isUser ? 'text-brand-400' : 'text-slate-500'}`}>
                  {entry.rank}
                </span>
              )}
            </div>

            {/* Avatar */}
            <div className={`w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center
                             text-xs font-bold flex-shrink-0
                             ${entry.isUser
                               ? 'bg-gradient-to-br from-brand-500 to-emerald-500 text-white'
                               : 'bg-slate-700 text-slate-200'
                             }`}>
              {entry.avatar}
            </div>

            {/* Name + badges */}
            <div className="flex-1 min-w-0">
              <p className={`text-sm font-semibold truncate
                             ${entry.isUser ? 'text-brand-300' : 'text-white'}`}>
                {entry.name}
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <Star size={10} className="text-yellow-400 flex-shrink-0" />
                <span className="text-[11px] text-slate-500">{entry.badges} badge{entry.badges !== 1 ? 's' : ''}</span>
                {entry.isUser && (
                  <span className="ml-1 text-[10px] font-semibold text-brand-400 bg-brand-500/15
                                   px-1.5 py-0.5 rounded-full">
                    You
                  </span>
                )}
              </div>
            </div>

            {/* Points */}
            <div className="flex items-center gap-1 flex-shrink-0">
              <Zap size={12} className="text-brand-400" />
              <span className={`text-sm font-bold tabular-nums
                               ${entry.isUser ? 'text-brand-300' : 'text-white'}`}>
                {entry.points.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ── Your rank callout ───────────────────────────── */}
      {(() => {
        const me = combined.find(e => e.isUser);
        if (!me) return null;
        const above = me.rank - 1;
        const next  = combined[me.rank - 2]; // entry ranked one above
        return (
          <div className="card p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-600/15 border border-brand-500/20
                            flex items-center justify-center flex-shrink-0">
              <TrendingUp size={18} className="text-brand-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">
                You're ranked <span className="text-brand-300">#{me.rank}</span>
              </p>
              {next ? (
                <p className="text-xs text-slate-400 mt-0.5">
                  {next.points - me.points > 0
                    ? <>Earn <span className="text-white font-semibold">{(next.points - me.points).toLocaleString()} more pts</span> to overtake {next.name.split(' ')[0]}</>
                    : "You're at the top! Keep it up 🎉"
                  }
                </p>
              ) : (
                <p className="text-xs text-slate-400 mt-0.5">You're at the top of the board! 🎉</p>
              )}
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-xs text-slate-500">Your points</p>
              <p className="text-lg font-display font-bold text-brand-300 tabular-nums">
                {me.points.toLocaleString()}
              </p>
            </div>
          </div>
        );
      })()}

      {/* ── How to earn points ──────────────────────────── */}
      <div className="card p-4 md:p-5">
        <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <Zap size={14} className="text-brand-400" /> How to Earn Points
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {earnTips.map(({ label, pts }) => (
            <div key={label}
                 className="flex items-center justify-between px-3 py-2.5 rounded-xl"
                 style={{ backgroundColor: 'rgba(30,41,59,0.6)' }}>
              <span className="text-xs text-slate-400">{label}</span>
              <span className="text-xs font-bold text-brand-300 ml-3 flex-shrink-0">{pts}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
