import { describe, expect, it } from "vitest";
import { formatClock } from "./clock";

describe("formatClock", () => {
  it("uses the selected time zone for date, weekday and time", () => {
    const now = new Date("2026-12-22T15:00:05Z");

    expect(
      formatClock(now, { timeZone: "Asia/Tokyo", locale: "ja-JP" }),
    ).toEqual({
      date: "2026年12月23日（水）",
      time: "00:00:05",
    });

    expect(
      formatClock(now, { timeZone: "America/New_York", locale: "en-US" }),
    ).toEqual({
      date: "Tue, 12/22/2026",
      time: "10:00:05",
    });
  });
});
