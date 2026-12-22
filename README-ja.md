# Family Dashboard

公開リポジトリで開発する個人向けの家族ダッシュボード。最初のバージョンでは日付と時刻を表示する。

設計やプロジェクト全体の方針は、次の文書を参照する。

- [MVP の設計](docs/mvp.md)
- [プロジェクトの文書](docs/implementation-proposal.md)

## 開発方法

Go 1.23 以降と mise が必要。Node.js は `mise.toml` のバージョンを使う。リポジトリを取得した後、`mise install` でツールを用意し、`web` で `mise x node -- npm ci` を実行して画面の依存パッケージをインストールする。

リポジトリのルートから、次のタスクで React の画面だけを開発用の設定で起動する。

```sh
mise run dev:web
```

Go の設定 API と接続して確認する場合は、別々のターミナルで `mise run dev:go` と `mise run dev:web-api` を実行する。Go の最適化とインライン化を無効にしてデバッガーで追いやすくし、Vite は `/api` へのリクエストを `127.0.0.1:8080` の Go サーバーへ転送する。

本番に近い構成では、`mise run serve` を実行して `http://127.0.0.1:8080` を開く。このタスクは画面をビルドしてから Go を起動する。Go は `web/dist` の画面と `/api/config` を配信する。起動時に `DASHBOARD_TIME_ZONE` と `DASHBOARD_LOCALE` を設定すると、初期値の `Asia/Tokyo` と `ja-JP` を上書きできる。

`mise run build:debug` は画面をビルドし、デバッグ用の Go バイナリを `dist/dashboard-debug` に作る。バイナリはリポジトリのルートから起動する。テストは `mise run test` でまとめて実行でき、`mise run test:go` と `mise run test:web` で個別にも実行できる。タスクの一覧は `mise tasks ls`、リポジトリの指針は [AGENTS.md](AGENTS.md) を参照する。

[English](README.md)
