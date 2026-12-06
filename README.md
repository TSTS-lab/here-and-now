# Here & Now 4.0 — 配布・公開手順

## 利用者
1. 公開サイトを開き、目的と長さを選択。
2. 「完全版をコピー」を押す。失敗時は手動コピー欄または master-prompt.txt を使用。
3. 「ChatGPTを開く」で新規チャットを開き、貼り付けて送信。必要ならログイン。目的を再指定してもよい。
4. 簡易URL起動は試験機能。非公式の q パラメータを利用し、入力・送信の挙動は保証しない。完全版とは機能同等ではない。
5. 共有レポートは内容を確認してから本人が共有する。

## GitHub Pages 公開（管理者）
1. ZIPを展開。 https://github.com/new で here-and-now という Public リポジトリを作成（無料枠想定）。公開ファイルに秘密情報を入れない。
2. Add file → Upload files で展開したフォルダの**中身**をリポジトリ直下にアップロード。Commit changes。index.html が直下にあることを確認。
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main、/(root) → Save。
4. Pages の公開状態を確認し、表示されたURLを開く。通常は https://<ユーザー名>.github.io/here-and-now/ だが実際のURLを使用する。
5. 完全版コピーと簡易起動を実機で確認し、知人に公開URLを送る。更新時はファイルを置換してコミット。
公式手順：https://docs.github.com/ja/pages/getting-started-with-github-pages/creating-a-github-pages-site

## ローカル確認
展開先で `python -m http.server 8000` を実行し http://localhost:8000/ を開く。HTMLを直接開くとブラウザの制約で fetch が失敗する場合がある。その場合も master-prompt.txt を直接利用可能。

## 構成・制約
静的サイトであり、独自AIやAPI、アカウント管理、対話保存機能はない。サイトは悩みの入力を収集しない。ChatGPT側のデータ設定は利用者自身で管理する。メモリ不使用の指示は技術的隔離の保証ではない。必要に応じ一時チャット等を利用。URLには一般的な起動指示と選択した目的のみを渡す。知識ベースは提供された一般的参照資料を維持し、経典原文・異訳は今回再検証していない。完全版は長文のため利用環境の入力制限に達する場合がある。その場合は instructions.md と buddhist-knowledge.yaml を新規チャットに添付し、実行を指示する。添付対応は環境依存。生成AIの挙動、UI、ファイル出力はモデル・プランに依存し保証されない。医療用途ではない。
