export default function Home() {
  return (
    <main className="page">
      {/* Hero */}
      <section className="hero container">
        <span className="hero-eyebrow fade-in delay-1">Consciousness · Quantum Physics · The Nature of Reality</span>
        <h1 className="fade-in delay-2">The Probing Mind</h1>
        <p className="hero-sub fade-in delay-3">
          探索意识的本质，追问现实的边界。<br />
          一个关于存在最深处的对话。
        </p>
        <div className="divider fade-in delay-4"></div>
      </section>

      {/* Latest Episode — Video Embed */}
      <section className="video-wrapper fade-in delay-4">
        <div className="video-container">
          {/* Replace YOUR_VIDEO_ID with actual YouTube video ID */}
          <iframe
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
            title="EP01 — 世界是意识的产物"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </section>

      {/* Episode List */}
      <section className="episode-section container">
        <h3>Latest</h3>
        <a href="/episodes/ep01" className="episode-card">
          <div className="episode-meta">
            <span className="text-muted">EP01</span>
            <span className="text-muted">2026.02.07</span>
            <span className="text-muted">8 min</span>
          </div>
          <h2>世界是意识的产物</h2>
          <p>
            量子物理、Donald Hoffman、杨定一——当科学与东方智慧指向同一个答案。
          </p>
        </a>
      </section>
    </main>
  );
}
