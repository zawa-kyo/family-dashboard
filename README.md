# Family Dashboard

A personal family dashboard developed in a public repository. The first version displays the date and time. See the [MVP design](docs/mvp.md) and [project documentation](docs/implementation-proposal.md).

## Development

Requirements: Go 1.23 or later and mise. Run `mise install` to set up the tools, including the Node.js version in `mise.toml`, then run `mise x node -- npm ci` in `web` to install frontend dependencies.

To run the React screen on its own with development-only sample settings:

```sh
cd web
mise x node -- npm run dev
```

To test React against the Go configuration API, start `go run -gcflags="all=-N -l" ./cmd/dashboard -api-only` at the repository root and `mise x node -- npm run dev:api` in `web`. The Go flags disable optimizations and inlining for debugging. Vite forwards `/api` requests to Go at `127.0.0.1:8080`.

For the production-style build, run `mise x node -- npm run build` in `web`, then `go run ./cmd/dashboard` at the repository root and open `http://127.0.0.1:8080`. Go serves the built files from `web/dist` and provides `/api/config`. Set `DASHBOARD_TIME_ZONE` and `DASHBOARD_LOCALE` when starting Go to override `Asia/Tokyo` and `ja-JP`.

Run backend tests with `go test ./internal/... ./cmd/...` and frontend tests with `mise x node -- npm test` in `web`. Repository guidance is in [AGENTS.md](AGENTS.md).

[日本語](README-ja.md)
