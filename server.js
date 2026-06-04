const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());

// ============ API Routes (before static) ============

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (username === '20260316' && password === '563152') {
    res.json({ success: true, token: 'xiaoxiao-leyuan-2026', message: '欢迎回家！' });
  } else {
    res.json({ success: false, message: '账号或密码错误，再想想？' });
  }
});

app.get('/api/verify', (req, res) => {
  const token = req.query.token;
  if (token === 'xiaoxiao-leyuan-2026') {
    res.json({ valid: true });
  } else {
    res.json({ valid: false });
  }
});

// ============ Static Files ============
app.use(express.static(__dirname));

// Root → login page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});

// ============ Start ============
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🌸 筱筱乐园已启动 → http://localhost:${PORT}`);
});
