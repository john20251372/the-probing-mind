import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About — The Probing Mind',
  description: 'About Jiang — scientist, founder, seeker.',
};

export default function About() {
  return (
    <main className="page">
      <section className="about-content container">
        <h3 className="fade-in delay-1">About</h3>
        <h1 className="fade-in delay-2" style={{ marginBottom: '3rem' }}>The mind behind the probe</h1>

        <div className="fade-in delay-3">
          <p>
            He trained as a scientist at Columbia, where he earned a PhD in Biology and spent years studying the molecular machinery of living systems — the kind of work that demands you see the world as mechanism, as cause and effect, as matter obeying laws. He was good at it. And yet, even then, something didn't sit right. The closer he looked at life's smallest components, the more he sensed an intelligence that the equations described but could not explain.
          </p>

          <p>
            He left the laboratory for the world. Management consulting. Biotech. Commercial photography — where he learned that light, like consciousness, reveals only what it chooses to illuminate. Then he built NEIWAI, a Chinese intimate apparel brand rooted in the idea that what touches the body closest should be made with the most care. The invisible layer. The innermost garment. The metaphor was never lost on him.
          </p>

          <p>
            Somewhere along the way — between boardrooms and darkrooms, between Shanghai and New York, between the quantifiable and the ineffable — the question that had followed him since graduate school grew louder: What is the nature of the mind that perceives all of this?
          </p>

          <div className="divider" style={{ margin: '3rem 0' }}></div>

          <p>
            I created The Probing Mind during my years at Columbia, as a podcast born from the suspicion that consciousness is not a byproduct of the brain but the ground of all being. Two decades later, the suspicion has deepened into something closer to quiet certainty.
          </p>

          <p>
            This space is where quantum physics meets Eastern philosophy. Where Schrödinger echoes the Upanishads. Where 杨定一's "全部的你" meets Donald Hoffman's mathematics. I am not a guru, not a physicist, not a monk. I am a founder who builds brands by day and contemplates the nature of reality by night — and has slowly come to believe these are not separate activities.
          </p>

          <p>
            The Probing Mind is for anyone who has ever paused in the middle of an ordinary moment and felt, just briefly, that the fabric of things is thinner than we pretend.
          </p>

          <p style={{ color: 'var(--accent)', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.15rem' }}>
            The probe continues.
          </p>
        </div>
      </section>
    </main>
  );
}
