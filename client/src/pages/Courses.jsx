import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Bookmark, X } from 'lucide-react';
import { coursesData, categories, levels } from '../data/courses';
import CourseCard from '../components/course/CourseCard';
import { useApp } from '../context/AppContext';

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All');
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { isBookmarked } = useApp();

  const filtered = useMemo(() => {
    return coursesData.filter(c => {
      const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === 'All' || c.category === category;
      const matchLevel = level === 'All' || c.level === level;
      const matchBookmark = !showBookmarks || isBookmarked(c.id);
      return matchSearch && matchCat && matchLevel && matchBookmark;
    });
  }, [search, category, level, showBookmarks, isBookmarked]);

  const clearFilters = () => {
    setSearch(''); setCategory('All'); setLevel('All'); setShowBookmarks(false);
    setSearchParams({});
  };

  const hasFilters = search || category !== 'All' || level !== 'All' || showBookmarks;

  return (
    <div className="page-enter space-y-6">
      {/* Header */}
      <div>
        <h1 className="section-title mb-1">Course Catalog</h1>
        <p className="text-surface-400 text-sm">{filtered.length} course{filtered.length !== 1 ? 's' : ''} available</p>
      </div>

      {/* Search + Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={e => { setSearch(e.target.value); setSearchParams(e.target.value ? { search: e.target.value } : {}); }}
            placeholder="Search courses, topics..."
            className="input pl-9"
          />
          {search && (
            <button onClick={() => { setSearch(''); setSearchParams({}); }} className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400 hover:text-white">
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className={`btn-secondary flex items-center gap-2 ${filtersOpen ? 'border-brand-500/60' : ''}`}
          >
            <SlidersHorizontal size={15} /> Filters
            {hasFilters && <span className="w-2 h-2 rounded-full bg-brand-400" />}
          </button>
          <button
            onClick={() => setShowBookmarks(!showBookmarks)}
            className={`btn-secondary flex items-center gap-2 ${showBookmarks ? 'border-brand-500/60 text-brand-300' : ''}`}
          >
            <Bookmark size={15} /> Saved
          </button>
        </div>
      </div>

      {/* Filter pills */}
      {filtersOpen && (
        <div className="card p-4 animate-fade-in space-y-4">
          <div>
            <p className="text-xs text-surface-400 uppercase tracking-wider mb-2">Category</p>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${category === cat ? 'bg-brand-600/20 text-brand-300 border-brand-500/40' : 'bg-surface-800 text-surface-400 border-surface-700 hover:border-brand-500/30'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-surface-400 uppercase tracking-wider mb-2">Level</p>
            <div className="flex flex-wrap gap-2">
              {levels.map(lvl => (
                <button
                  key={lvl}
                  onClick={() => setLevel(lvl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${level === lvl ? 'bg-brand-600/20 text-brand-300 border-brand-500/40' : 'bg-surface-800 text-surface-400 border-surface-700 hover:border-brand-500/30'}`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
          {hasFilters && (
            <button onClick={clearFilters} className="text-xs text-surface-400 hover:text-white transition-colors flex items-center gap-1">
              <X size={12} /> Clear all filters
            </button>
          )}
        </div>
      )}

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-3">🔍</p>
          <h3 className="text-lg font-semibold text-white mb-2">No courses found</h3>
          <p className="text-surface-400 text-sm mb-4">Try adjusting your search or filters</p>
          <button onClick={clearFilters} className="btn-secondary">Clear Filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map(c => <CourseCard key={c.id} course={c} showProgress />)}
        </div>
      )}
    </div>
  );
}
