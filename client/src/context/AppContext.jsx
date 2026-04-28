import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext(null);

const DEFAULT_USER = {
  name: "Student",
  points: 0,
  badges: [],
  completedLessons: {},
  completedCourses: [],
  bookmarks: [],
  courseRatings: {},
  quizScores: {},
  notes: {},
};

const BADGES_CONFIG = [
  { id: 'first_lesson', label: 'First Step', icon: '🎯', threshold: 1, type: 'lessons' },
  { id: 'ten_lessons', label: 'Fast Learner', icon: '⚡', threshold: 10, type: 'lessons' },
  { id: 'first_quiz', label: 'Quiz Taker', icon: '🧠', threshold: 1, type: 'quizzes' },
  { id: 'quiz_ace', label: 'Quiz Ace', icon: '🏆', threshold: 5, type: 'quizzes' },
  { id: 'first_course', label: 'Graduate', icon: '🎓', threshold: 1, type: 'courses' },
  { id: 'bookworm', label: 'Bookworm', icon: '📚', threshold: 5, type: 'bookmarks' },
  { id: 'century', label: 'Century Club', icon: '💯', threshold: 100, type: 'points' },
  { id: 'five_hundred', label: 'Rising Star', icon: '⭐', threshold: 500, type: 'points' },
];

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(true);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('pp_expert_user');
      return saved ? { ...DEFAULT_USER, ...JSON.parse(saved) } : DEFAULT_USER;
    } catch { return DEFAULT_USER; }
  });

  // Persist user to localStorage
  useEffect(() => {
    try { localStorage.setItem('pp_expert_user', JSON.stringify(user)); }
    catch (e) { console.error('Storage error:', e); }
  }, [user]);

  // Apply dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const checkAndAwardBadges = useCallback((updatedUser) => {
    const totalLessons = Object.values(updatedUser.completedLessons || {}).reduce((a, b) => a + b, 0);
    const totalQuizzes = Object.keys(updatedUser.quizScores || {}).length;
    const totalCourses = (updatedUser.completedCourses || []).length;
    const totalBookmarks = (updatedUser.bookmarks || []).length;

    const newBadges = [...(updatedUser.badges || [])];
    BADGES_CONFIG.forEach(badge => {
      if (newBadges.includes(badge.id)) return;
      const map = { lessons: totalLessons, quizzes: totalQuizzes, courses: totalCourses, bookmarks: totalBookmarks, points: updatedUser.points };
      if ((map[badge.type] || 0) >= badge.threshold) newBadges.push(badge.id);
    });
    return newBadges;
  }, []);

  const addPoints = useCallback((amount) => {
    setUser(prev => {
      const updated = { ...prev, points: prev.points + amount };
      updated.badges = checkAndAwardBadges(updated);
      return updated;
    });
  }, [checkAndAwardBadges]);

  const completeLesson = useCallback((courseId, lessonIndex) => {
    setUser(prev => {
      const key = `${courseId}_${lessonIndex}`;
      if (prev.completedLessons[key]) return prev;
      const completedLessons = { ...prev.completedLessons, [key]: true };
      const updated = { ...prev, completedLessons, points: prev.points + 10 };
      updated.badges = checkAndAwardBadges(updated);
      return updated;
    });
  }, [checkAndAwardBadges]);

  const isLessonComplete = useCallback((courseId, lessonIndex) => {
    return !!user.completedLessons[`${courseId}_${lessonIndex}`];
  }, [user.completedLessons]);

  const getCourseProgress = useCallback((courseId, totalLessons) => {
    const done = Object.keys(user.completedLessons).filter(k => k.startsWith(courseId + '_')).length;
    return totalLessons > 0 ? Math.round((done / totalLessons) * 100) : 0;
  }, [user.completedLessons]);

  const toggleBookmark = useCallback((courseId) => {
    setUser(prev => {
      const bookmarks = prev.bookmarks.includes(courseId)
        ? prev.bookmarks.filter(b => b !== courseId)
        : [...prev.bookmarks, courseId];
      const updated = { ...prev, bookmarks };
      updated.badges = checkAndAwardBadges(updated);
      return updated;
    });
  }, [checkAndAwardBadges]);

  const isBookmarked = useCallback((courseId) => user.bookmarks.includes(courseId), [user.bookmarks]);

  const saveQuizScore = useCallback((courseId, score, total) => {
    setUser(prev => {
      const quizScores = { ...prev.quizScores, [courseId]: { score, total, date: new Date().toISOString() } };
      const updated = { ...prev, quizScores, points: prev.points + score * 20 };
      updated.badges = checkAndAwardBadges(updated);
      return updated;
    });
  }, [checkAndAwardBadges]);

  const rateCourse = useCallback((courseId, rating) => {
    setUser(prev => ({ ...prev, courseRatings: { ...prev.courseRatings, [courseId]: rating } }));
  }, []);

  const saveNote = useCallback((courseId, lessonId, content) => {
    setUser(prev => ({
      ...prev,
      notes: { ...prev.notes, [`${courseId}_${lessonId}`]: content }
    }));
  }, []);

  const getNote = useCallback((courseId, lessonId) => {
    return user.notes[`${courseId}_${lessonId}`] || '';
  }, [user.notes]);

  const markCourseComplete = useCallback((courseId) => {
    setUser(prev => {
      if (prev.completedCourses.includes(courseId)) return prev;
      const completedCourses = [...prev.completedCourses, courseId];
      const updated = { ...prev, completedCourses, points: prev.points + 200 };
      updated.badges = checkAndAwardBadges(updated);
      return updated;
    });
  }, [checkAndAwardBadges]);

  const getBadgeConfig = (id) => BADGES_CONFIG.find(b => b.id === id);

  const value = {
    darkMode, setDarkMode,
    user, addPoints,
    completeLesson, isLessonComplete, getCourseProgress,
    toggleBookmark, isBookmarked,
    saveQuizScore, rateCourse,
    saveNote, getNote,
    markCourseComplete,
    getBadgeConfig,
    BADGES_CONFIG,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
