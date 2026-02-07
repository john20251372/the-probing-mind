import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Probing Mind',
  description: 'Consciousness. Quantum physics. The nature of reality. A blog by Jiang.',
  openGraph: {
    title: 'The Probing Mind',
    description: 'Consciousness. Quantum physics. The nature of reality.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        <nav>
          <a href="/" className="nav-brand">The Probing Mind</a>
          <ul className="nav-links">
            <li><a href="/episodes/ep01">Episodes</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="https://youtube.com/@YOUR_CHANNEL" target="_blank" rel="noopener">YouTube</a></li>
          </ul>
        </nav>
        {children}
        <footer>
          <span className="footer-brand">The Probing Mind</span>
          <span className="footer-tagline">Built with consciousness and code</span>
        </footer>
      </body>
    </html>
  );
}
