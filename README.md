# 郵貯入出金管理システム — モックサーバー

`payment-system.html` を Express で配信する Node.js モックサーバーです。

ブラウザだけで完結する SPA（PDF解析・突合・Excel出力までクライアント側で完了）のため、サーバー側の役割は静的ファイル配信のみです。

---

## 構成

```
payment-mock/
├── public/
│   └── index.html      ← 郵貯入出金管理システム本体
├── server.js           ← Express サーバー (静的配信)
├── package.json
├── .gitignore
└── README.md
```

---

## ローカルで動かす

```bash
npm install
npm start
```

ブラウザで `http://localhost:3000` を開いてください。

---

## Render にデプロイする (URL だけで共有できる状態にする)

Render は無料プラン (Hobby) で常時稼働の Web サービスを建てられます。手順は以下の通り:

### ① GitHub リポジトリの準備

1. GitHub にログインし、新規リポジトリ (例: `payment-system-mock`) を作成 (Public/Private どちらでも可)
2. ローカルでこのフォルダを GitHub に push

   ```bash
   cd payment-mock
   git init
   git add .
   git commit -m "initial mock"
   git branch -M main
   git remote add origin https://github.com/<あなたのユーザー名>/payment-system-mock.git
   git push -u origin main
   ```

### ② Render でサービスを作成

1. <https://render.com> にログイン (GitHub アカウントでサインイン可能)
2. ダッシュボード右上の **New +** → **Web Service** を選択
3. **Connect a repository** で先ほどの GitHub リポジトリを接続
4. 以下を設定:

   | 項目 | 値 |
   |------|------|
   | Name | `payment-system-mock` (任意の名前) |
   | Region | `Singapore` 等、近いリージョン |
   | Branch | `main` |
   | Runtime | `Node` |
   | Build Command | `npm install` |
   | Start Command | `npm start` |
   | Instance Type | `Free` |

5. **Create Web Service** をクリック

### ③ デプロイ完了

数分でビルドが完了し、`https://payment-system-mock.onrender.com` のような URL が払い出されます。
**この URL を共有するだけで、誰でもブラウザで確認できる**状態になります。

> 💡 Free プランは 15 分アクセスがないとスリープし、次のアクセス時に起動まで 30 秒程度かかります。デモ用途なら問題ありません。

### ④ 更新の反映

`main` ブランチに push すると、Render が自動でビルド&再デプロイします。

---

## 別の選択肢

### Railway (railway.app)

- GitHub 連携で同様にデプロイ可能
- Build/Start コマンドの設定不要 (`package.json` の `start` を自動検出)
- 月 $5 分のクレジット付き

### Fly.io

- `flyctl launch` コマンド一発でデプロイ可能
- 設定は `fly.toml` に保存
- グローバルにエッジ展開できる

### Vercel / Netlify

- このプロジェクトは静的 HTML 1 ファイルなので、Express を使わずそのままデプロイすることも可能
- その場合は `public/index.html` をプロジェクトルートに置き、GitHub 連携でデプロイすれば即公開できる
- URL: `https://<project名>.vercel.app`

---

## ヘルスチェック

`GET /healthz` で稼働確認用の JSON を返します。Render の Health Check Path に設定可能。

```bash
curl https://your-app.onrender.com/healthz
# => {"status":"ok","uptime":12.34}
```
