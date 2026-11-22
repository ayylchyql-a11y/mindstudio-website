// Smoke Ring — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/smoke-ring)
// Radial multi-colored gradient shaped with layered noise for a natural, smoky aesthetic.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { SmokeRing } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <SmokeRing
      style={{ position: 'absolute', inset: 0 }}
      noiseIterations={8} // A number of noise layers, more layers gives more details (1–8)
      colors={['#ffffff']} // Up to 10 colors used for the gradient
      colorBack="#000000" // Background color
      thickness={0.65} // The thickness of the ring shape (0.01–1)
      radius={0.25} // The radius of the ring shape (0–1)
      innerShape={0.7} // The ring inner fill (needs radius > 0) (0–4)
      noiseScale={3} // The noise frequency (0.01–5)
      speed={0.5} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–4)
      scale={0.8} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
