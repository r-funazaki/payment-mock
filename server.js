// =====================================================================
// 郵貯入出金管理システム モックサーバー
// 静的HTMLを配信するだけの最小構成 Express サーバー
// =====================================================================
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ----- 静的ファイル配信 -----
// public/index.html を含む静的アセットをルートで配信
app.use(express.static(path.join(__dirname, 'public'), {
  // HTMLは毎回最新を、その他のリソースは少しキャッシュ
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    } else {
      res.setHeader('Cache-Control', 'public, max-age=3600');
    }
  }
}));

// ----- ヘルスチェック (Render等のサービスが利用) -----
app.get('/healthz', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// ----- ルートは index.html を返す (フォールバック) -----
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ----- 起動 -----
app.listen(PORT, () => {
  console.log(`payment-system mock listening on port ${PORT}`);
  console.log(`  Local: http://localhost:${PORT}`);
});
