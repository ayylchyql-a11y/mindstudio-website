// Simplex Noise — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/simplex-noise)
// A multi-color gradient mapped into smooth, animated curves built as a combination of 2 Simplex noises.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { SimplexNoise } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <SimplexNoise
      style={{ position: 'absolute', inset: 0 }}
      colors={['#4449CF', '#FFD1E0', '#F94446', '#FFD36B', '#FFFFFF']} // Up to 10 base colors
      stepsPerColor={2} // Number of extra colors between base colors (1 = N color palette, 2 = 2×N color palette, 3 = 3×N color palette, etc), needs 2+ colors (1–10)
      softness={0} // Color transition sharpness (0 = hard edge, 1 = smooth gradient), needs 2+ colors (0–1)
      speed={0.5} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–2)
      scale={0.6} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
