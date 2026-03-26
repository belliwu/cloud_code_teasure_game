const express = require('express');
const db = require('../db');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// 所有 scores 路由都需要 JWT 驗證
router.use(authMiddleware);

// POST /api/scores - 儲存一局遊戲結果
router.post('/', (req, res) => {
  const { score, result } = req.body;
  const userId = req.user.userId;

  if (score === undefined || !result) {
    return res.status(400).json({ error: 'score and result are required' });
  }
  if (!['win', 'loss', 'tie'].includes(result)) {
    return res.status(400).json({ error: 'result must be win, loss, or tie' });
  }

  try {
    const stmt = db.prepare(
      'INSERT INTO scores (user_id, score, result) VALUES (?, ?, ?)'
    );
    const info = stmt.run(userId, score, result);

    const saved = db.prepare('SELECT * FROM scores WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json(saved);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/scores - 取得自己的歷史紀錄
router.get('/', (req, res) => {
  const userId = req.user.userId;

  try {
    const scores = db.prepare(
      'SELECT id, score, result, played_at FROM scores WHERE user_id = ? ORDER BY played_at DESC'
    ).all(userId);

    res.json(scores);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
