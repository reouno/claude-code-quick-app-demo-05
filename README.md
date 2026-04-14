# Sales Automation Dashboard

AIエージェントによるリード獲得・コールドメール配信を自動化する
セールスオートメーションSaaSのプロトタイプ UI です。

## Stack

- React 18 + Vite 5
- React Router (HashRouter)
- Vanilla CSS (custom design tokens)

## Pages

- `/` Dashboard — KPIサマリー、ファネル、エージェントのアクティビティフィード、送信ヒートマップ、キャンペーン一覧
- `/leads` Leads — AIエージェントが抽出した営業先リスト（検索・フィルタ対応）
- `/leads/:id` Lead Detail — 企業プロフィール、スコア、アプローチタイムライン、送受信メール全文

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deployment

`main` ブランチへの push で GitHub Actions が `dist/` を build し、
GitHub Pages に自動デプロイします (`.github/workflows/deploy.yml`)。

初回デプロイ前に、リポジトリの Settings → Pages → Build and deployment →
Source を `GitHub Actions` に切り替えてください。
