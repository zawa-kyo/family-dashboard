# Family Dashboard

公開リポジトリで開発する個人向けの家族ダッシュボード。最初のバージョンでは日付と時刻を表示する。

設計やプロジェクト全体の方針は、次の文書を参照する。

- [MVP の設計](docs/mvp.md)
- [プロジェクトの文書](docs/implementation-proposal.md)

## 開発方法

Go 1.23 以降と mise が必要。Node.js は `mise.toml` のバージョンを使う。リポジトリを取得した後、`mise install` でツールを用意し、`web` で `mise x node -- npm ci` を実行して画面の依存パッケージをインストールする。

次のコマンドで、React の画面だけを開発用の設定で起動する。

```sh
cd web
mise x node -- npm run dev
```

Go の設定 API と接続して確認する場合は、リポジトリのルートで `go run -gcflags="all=-N -l" ./cmd/dashboard -api-only`、`web` で `mise x node -- npm run dev:api` をそれぞれ実行する。Go の最適化とインライン化を無効にしてデバッガーで追いやすくし、Vite は `/api` へのリクエストを `127.0.0.1:8080` の Go サーバーへ転送する。

本番に近い構成では、`web` で `mise x node -- npm run build` を実行し、リポジトリのルートで `go run ./cmd/dashboard` を起動して `http://127.0.0.1:8080` を開く。Go は `web/dist` の画面と `/api/config` を配信する。起動時に `DASHBOARD_TIME_ZONE` と `DASHBOARD_LOCALE` を設定すると、初期値の `Asia/Tokyo` と `ja-JP` を上書きできる。

Go のテストは `go test ./internal/... ./cmd/...`、画面のテストは `web` で `mise x node -- npm test` を実行する。リポジトリの指針は [AGENTS.md](AGENTS.md) に記載している。

[English](README.md)
