const express = require('express');
const router = express.Router();

const logs = [];

// POST /api/activity — log user activity
router.post('/', (req, res) => {
  const { userId, action, courseId, lessonId } = req.body;
  if (!userId || !action) {
    return res.status(400).json({ error: 'userId and action are required.' });
  }

  const entry = {
    userId,
    action,
    courseId: courseId || null,
    lessonId: lessonId || null,
    ts: new Date().toISOString(),
  };

  logs.push(entry);

  // Keep last 1000 logs in memory
  if (logs.length > 1000) logs.shift();

  res.status(201).json({ message: 'Activity logged.' });
});

// GET /api/activity/:userId — get activity for a user
router.get('/:userId', (req, res) => {
  const userLogs = logs
    .filter(l => l.userId === req.params.userId)
    .slice(-50)
    .reverse();
  res.json({ logs: userLogs, total: userLogs.length });
});

module.exports = router;
