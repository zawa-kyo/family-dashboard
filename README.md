# Family Dashboard

A personal family dashboard developed in a public repository. The first version displays the date and time. See the [MVP design](docs/mvp.md) and [project documentation](docs/implementation-proposal.md).

## Development

Requirements: Go 1.23 or later and mise. Run `mise install` to set up the tools, including the Node.js version in `mise.toml`, then run `mise x node -- npm ci` in `web` to install frontend dependencies.

From the repository root, run the React screen on its own with development-only sample settings:

```sh
mise run dev:web
```

To test React against the Go configuration API, run `mise run dev:go` and `mise run dev:web-api` in separate terminals. The Go task disables optimizations and inlining for debugging. Vite forwards `/api` requests to Go at `127.0.0.1:8080`.

For the production-style build, run `mise run serve` and open `http://127.0.0.1:8080`. This task builds the frontend before starting Go. Go serves the built files from `web/dist` and provides `/api/config`. Set `DASHBOARD_TIME_ZONE` and `DASHBOARD_LOCALE` when starting Go to override `Asia/Tokyo` and `ja-JP`.

`mise run build:debug` builds the frontend and a Go binary for debugging at `dist/dashboard-debug`. Start the binary from the repository root. Run both test suites with `mise run test`, or use `mise run test:go` and `mise run test:web` separately. List the tasks with `mise tasks ls`; see [AGENTS.md](AGENTS.md) for repository guidance.

[日本語](README-ja.md)
