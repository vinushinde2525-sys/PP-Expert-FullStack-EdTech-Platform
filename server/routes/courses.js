const express = require('express');
const router = express.Router();

// In-memory store (replace with DB in production)
const activityLogs = [];
const ratings = {};

// GET /api/courses — list all courses (metadata only)
router.get('/', (req, res) => {
  const { category, level, search } = req.query;
  let courses = require('../data/courses');

  if (category && category !== 'All') {
    courses = courses.filter(c => c.category === category);
  }
  if (level && level !== 'All') {
    courses = courses.filter(c => c.level === level);
  }
  if (search) {
    const q = search.toLowerCase();
    courses = courses.filter(c =>
      c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
    );
  }

  res.json({ courses, total: courses.length });
});

// GET /api/courses/:id — single course
router.get('/:id', (req, res) => {
  const courses = require('../data/courses');
  const course = courses.find(c => c.id === req.params.id);
  if (!course) return res.status(404).json({ error: 'Course not found' });
  res.json(course);
});

// POST /api/courses/:id/rate — rate a course
router.post('/:id/rate', (req, res) => {
  const { rating, userId } = req.body;
  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Rating must be between 1 and 5' });
  }
  const key = req.params.id;
  if (!ratings[key]) ratings[key] = [];
  // Remove old rating from same user
  const idx = ratings[key].findIndex(r => r.userId === userId);
  if (idx > -1) ratings[key].splice(idx, 1);
  ratings[key].push({ userId: userId || 'anonymous', rating, ts: Date.now() });

  const avg = ratings[key].reduce((s, r) => s + r.rating, 0) / ratings[key].length;
  res.json({ message: 'Rating saved', average: Math.round(avg * 10) / 10, count: ratings[key].length });
});

module.exports = router;
