import { useEffect, useState } from "react";
import { formatClock } from "./clock";
import { loadConfig, type DisplayConfig } from "./config";

type ClockSource = () => Date;

const systemClock: ClockSource = () => new Date();

function Clock({ config, now }: { config: DisplayConfig; now: ClockSource }) {
  const [currentTime, setCurrentTime] = useState(now);

  useEffect(() => {
    const timer = window.setInterval(() => setCurrentTime(now()), 1000);

    return () => window.clearInterval(timer);
  }, [now]);

  const { date, time } = formatClock(currentTime, config);

  return (
    <section className="clock" aria-label="日付と時刻">
      <p className="date">{date}</p>
      <time className="time" dateTime={currentTime.toISOString()}>
        {time}
      </time>
      <p className="zone">{config.timeZone}</p>
    </section>
  );
}

export default function App({ now = systemClock }: { now?: ClockSource }) {
  const [config, setConfig] = useState<DisplayConfig>();
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    loadConfig(controller.signal)
      .then(setConfig)
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });

    return () => controller.abort();
  }, []);

  return (
    <main className="dashboard">
      <header className="header">
        <span className="brand-mark" aria-hidden="true">
          ✳
        </span>
        <span>FAMILY DASHBOARD</span>
        <span className="header-detail">暮らしの、まんなかに。</span>
      </header>

      <div className="content">
        <div className="eyebrow">
          <span className="dot" /> TODAY
        </div>
        {error ? (
          <p role="alert">表示設定を読み込めませんでした。</p>
        ) : config ? (
          <Clock config={config} now={now} />
        ) : (
          <p>読み込み中…</p>
        )}
      </div>

      <footer className="footer">
        <span>OUR EVERYDAY</span>
        <span>家族の時間を、ここに。</span>
      </footer>
    </main>
  );
}
