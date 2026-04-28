import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Search, Sun, Moon, Bell, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Navbar({ onMenuClick }) {
  const { darkMode, setDarkMode, user } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-30 h-16 glass border-b border-white/8 flex items-center px-4 md:px-6 gap-4">
      {/* Mobile menu button */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg text-surface-300 hover:text-white hover:bg-white/10 transition-colors"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 flex-shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center shadow-glow-brand">
          <span className="text-white font-display font-bold text-sm">PP</span>
        </div>
        <span className="font-display font-bold text-lg hidden sm:block text-gradient">PP Expert</span>
      </Link>

      {/* Search bar - desktop */}
      <form onSubmit={handleSearch} className="flex-1 max-w-md hidden md:flex">
        <div className="relative w-full">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses..."
            className="input pl-9 py-2 text-sm"
          />
        </div>
      </form>

      {/* Mobile search toggle */}
      <button
        onClick={() => setSearchOpen(!searchOpen)}
        className="md:hidden p-2 rounded-lg text-surface-300 hover:text-white hover:bg-white/10 transition-colors"
      >
        <Search size={18} />
      </button>

      <div className="flex items-center gap-2 ml-auto">
        {/* Points display */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-600/20 border border-brand-500/30">
          <Zap size={14} className="text-brand-400" />
          <span className="text-sm font-semibold text-brand-300">{user.points.toLocaleString()}</span>
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-lg text-surface-300 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Dashboard link */}
        <Link
          to="/dashboard"
          className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-white text-xs font-bold shadow-md hover:shadow-glow-brand transition-shadow"
        >
          {user.name.charAt(0).toUpperCase()}
        </Link>
      </div>

      {/* Mobile search bar */}
      {searchOpen && (
        <div className="absolute top-full left-0 right-0 p-3 bg-surface-900 border-b border-white/8 md:hidden">
          <form onSubmit={handleSearch}>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses..."
                className="input pl-9"
                autoFocus
              />
            </div>
          </form>
        </div>
      )}
    </header>
  );
}
