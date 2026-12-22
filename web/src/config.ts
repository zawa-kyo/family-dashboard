export interface DisplayConfig {
  timeZone: string;
  locale: string;
}

export async function loadConfig(signal: AbortSignal): Promise<DisplayConfig> {
  if (import.meta.env.DEV && import.meta.env.MODE !== "api") {
    return { timeZone: "Asia/Tokyo", locale: "ja-JP" };
  }

  const response = await fetch("/api/config", { signal });

  if (!response.ok) throw new Error("設定を取得できませんでした");

  const data: unknown = await response.json();

  if (
    typeof data !== "object" ||
    data === null ||
    !("timeZone" in data) ||
    typeof data.timeZone !== "string" ||
    !("locale" in data) ||
    typeof data.locale !== "string"
  ) {
    throw new Error("表示設定が正しくありません");
  }

  // Validate values before rendering so unsupported browser settings are reported.
  new Intl.DateTimeFormat(data.locale, { timeZone: data.timeZone });

  return { timeZone: data.timeZone, locale: data.locale };
}
