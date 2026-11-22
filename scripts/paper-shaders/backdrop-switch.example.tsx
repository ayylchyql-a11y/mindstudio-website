// Same page, three backdrops — Paper Shaders (Apache-2.0, https://shaders.paper.design) behind a portfolio hero.
// npm i @paper-design/shaders-react
// The three layers are stacked and cross-faded (opacity 600ms cubic-bezier(.4,0,.2,1)) so a switch never flashes
// an empty frame while the next WebGL canvas compiles.
import { useState } from 'react';
import { MeshGradient, GodRays } from '@paper-design/shaders-react';

const fill = { position: 'absolute', inset: 0 } as const;
type Mode = 'static' | 'gradient' | 'rays';

export function PortfolioHero() {
  const [mode, setMode] = useState<Mode>('gradient');
  const layer = (k: Mode) => ({ ...fill, opacity: mode === k ? 1 : 0, transition: 'opacity 600ms cubic-bezier(.4,0,.2,1)' });
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden', background: '#16161a' }}>
      <div style={layer('static')} />
      <div style={layer('gradient')}>
        <MeshGradient style={fill} colors={['#1a0b3b', '#5b2bd6', '#e0428f', '#ff9a5a']} distortion={0.85} swirl={0.35} speed={0.6} grainOverlay={0.08} />
      </div>
      <div style={layer('rays')}>
        <GodRays
          style={fill}
          colorBack="#05030f"
          colors={['#6b4dff', '#a58bff', '#3fd2ff', '#ffffff']}
          colorBloom="#6b4dff"
          bloom={0.3}
          intensity={0.75}
          density={0.35}
          spotty={0.3}
          midSize={0.1}
          midIntensity={0.15}
          speed={0.8}
        />
      </div>
      <div style={{ ...fill, display: 'grid', placeItems: 'center', textAlign: 'center', color: '#fff', background: 'radial-gradient(ellipse 46% 34% at 50% 50%, rgba(0,0,0,.34), transparent 72%)' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 'clamp(30px, 6.4vw, 54px)' }}>Portfolio</h1>
          <p style={{ opacity: 0.78, letterSpacing: '.08em' }}>Notes on design and exploration</p>
        </div>
      </div>
      <nav style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 4 }}>
        {(['static', 'gradient', 'rays'] as const).map((m) => (
          <button key={m} onClick={() => setMode(m)} aria-pressed={mode === m}>{m}</button>
        ))}
      </nav>
    </section>
  );
}
