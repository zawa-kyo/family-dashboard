import { useEffect, useState } from 'react';
import { loadConfig, type DisplayConfig } from './config';
import { formatClock } from './clock';

function Clock({ config }: { config: DisplayConfig }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const { date, time } = formatClock(now, config);
  return (
    <section className="clock" aria-label="日付と時刻">
      <p className="date">{date}</p>
      <time className="time" dateTime={now.toISOString()}>{time}</time>
      <p className="zone">{config.timeZone}</p>
    </section>
  );
}

export default function App() {
  const [config, setConfig] = useState<DisplayConfig>();
  const [error, setError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    loadConfig(controller.signal).then(setConfig).catch(() => {
      if (!controller.signal.aborted) setError(true);
    });
    return () => controller.abort();
  }, []);
  return (
    <main className="dashboard">
      <header className="header"><span className="brand-mark" aria-hidden="true">✳</span><span>FAMILY DASHBOARD</span><span className="header-detail">暮らしの、まんなかに。</span></header>
      <div className="content">
        <div className="eyebrow"><span className="dot" /> TODAY</div>
        {error ? <p role="alert">表示設定を読み込めませんでした。</p> : config ? <Clock config={config} /> : <p>読み込み中…</p>}
      </div>
      <footer className="footer"><span>OUR EVERYDAY</span><span>家族の時間を、ここに。</span></footer>
    </main>
  );
}
