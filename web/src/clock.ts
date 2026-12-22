import type { DisplayConfig } from "./config";

export function formatClock(now: Date, config: DisplayConfig) {
  const dateFormatter = new Intl.DateTimeFormat(config.locale, {
    timeZone: config.timeZone,
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
  });

  let date = dateFormatter.format(now);

  if (config.locale.toLowerCase().startsWith("ja")) {
    const parts = Object.fromEntries(
      dateFormatter.formatToParts(now).map(({ type, value }) => [type, value]),
    );

    date = `${parts.year}年${parts.month}月${parts.day}日（${parts.weekday}）`;
  }

  const time = new Intl.DateTimeFormat(config.locale, {
    timeZone: config.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(now);

  return { date, time };
}
