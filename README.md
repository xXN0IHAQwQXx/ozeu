# ozeu Platform

Discord用の包括的な管理プラットフォーム

## 機能

- **トークンチェッカー**: Discord tokenの検証と詳細情報表示
- **Token Check Alive**: トークンの生死確認ツール
- **グループスパム**: DMグループの作成とユーザー追加
- **レイダー**: Web Spammer機能
- **Bot**: Discord Bot招待リンク

## GitHub Pagesへのデプロイ

1. GitHubリポジトリを作成
2. このコードをプッシュ
3. リポジトリの Settings > Pages で Source を "GitHub Actions" に設定
4. mainブランチにプッシュすると自動的にデプロイされます

## ローカル開発

\`\`\`bash
npm install
npm run dev
\`\`\`

ブラウザで http://localhost:3000 を開く

## ビルド

\`\`\`bash
npm run build
\`\`\`

静的ファイルは `out` ディレクトリに生成されます。

## 注意事項

このツールは教育目的のみで使用してください。Discord の利用規約を遵守してください。
