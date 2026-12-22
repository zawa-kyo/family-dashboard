import { afterEach, expect, it, vi } from "vitest";
import { loadConfig } from "./config";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("loads and validates the Go API configuration in API mode", async () => {
  vi.stubEnv("MODE", "api");

  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ timeZone: "America/New_York", locale: "en-US" }),
  });

  vi.stubGlobal("fetch", fetchMock);

  const controller = new AbortController();

  await expect(loadConfig(controller.signal)).resolves.toEqual({
    timeZone: "America/New_York",
    locale: "en-US",
  });
  expect(fetchMock).toHaveBeenCalledWith("/api/config", {
    signal: controller.signal,
  });
});

it("rejects invalid API configuration", async () => {
  vi.stubEnv("MODE", "api");
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ timeZone: 123, locale: "ja-JP" }),
    }),
  );

  await expect(loadConfig(new AbortController().signal)).rejects.toThrow(
    "表示設定が正しくありません",
  );
});
