// Static Mesh Gradient — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/static-mesh-gradient)
// Multi-point mesh gradient with up to 10 color spots, enhanced by two-direction warping, adjustable blend sharpness, and grain controls. Perfect for elegant wallpapers and atmospheric backdrops.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { StaticMeshGradient } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <StaticMeshGradient
      style={{ position: 'absolute', inset: 0 }}
      colors={['#ffad0a', '#6200ff', '#e2a3ff', '#ff99fd']} // Up to 10 colors used in the gradient
      positions={2} // Color spots placement (0–100)
      waveX={1} // Strength of sine wave distortion along X axis (0–1)
      waveXShift={0.6} // Phase offset applied to the X-axis wave (needs waveX > 0) (0–1)
      waveY={1} // Strength of sine wave distortion along Y axis (0–1)
      waveYShift={0.21} // Phase offset applied to the Y-axis wave (needs waveY > 0) (0–1)
      mixing={0.93} // Blending behavior (sharper vs. smoother color transitions) (0–1)
      grainMixer={0} // Strength of grain distortion applied to the shapes’ edges (0–1)
      grainOverlay={0} // Post-processing b/w grain overlay (0–1)
      scale={1} // Overall zoom level of the graphics (0.01–4)
      rotation={270} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
