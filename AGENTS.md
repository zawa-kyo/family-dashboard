# リポジトリの指針

このプロジェクトは個人のための開発だが、公開リポジトリとして進める。第三者が理解できるコードと文書を心がけ、特定の家庭だけに依存する前提を避ける。認証情報や個人情報をリポジトリに含めない。

実質的な変更の前に、関連するプロジェクト文書を確認する。変更は依頼された範囲に絞る。英語と日本語の対応する文書は一緒に更新し、内容の意味を揃える。

## 文書の目次

- [実装方針の目次](docs/implementation-proposal.md)
- [目的と対象範囲](docs/purpose.md)
- [日付と時刻を表示する MVP](docs/mvp.md)
- [技術領域](docs/technology.md)
- [アーキテクチャの概要](docs/architecture/README.md)
  - [Go サーバーと React アプリケーション](docs/architecture/components.md)
  - [画面とデータの扱い](docs/architecture/display.md)
- [外部サービスとの連携](docs/integrations/README.md)
- [運用と検証](docs/operations/README.md)
