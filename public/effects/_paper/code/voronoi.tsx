// Voronoi — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/voronoi)
// Anti-aliased animated Voronoi pattern with smooth and customizable edges.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { Voronoi } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <Voronoi
      style={{ position: 'absolute', inset: 0 }}
      colors={['#ff8247', '#ffe53d']} // Base cell colors (up to 5)
      colorGlow="#ffffff" // Color tint for the radial inner shadow effect inside cells (needs glow > 0)
      colorGap="#2e0000" // Color used for cell borders/gaps
      stepsPerColor={3} // Number of extra colors between base colors (1 = N color palette, 2 = 2×N color palette, 3 = 3×N color palette, etc), needs 2+ colors (1–3)
      distortion={0.4} // Strength of noise-driven displacement of cell centers (0–0.5)
      gap={0.04} // Width of the border/gap between cells (0–0.1)
      glow={0} // Strength of the radial inner shadow inside cells (needs colorGlow alpha > 0) (0–1)
      speed={0.5} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–1)
      scale={0.5} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
