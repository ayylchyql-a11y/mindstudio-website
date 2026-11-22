// Swirl — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/swirl)
// Animated bands of color twisting and bending, producing spirals, arcs, and flowing circular patterns.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { Swirl } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <Swirl
      style={{ position: 'absolute', inset: 0 }}
      colors={['#ffd1d1', '#ff8a8a', '#660000']} // Up to 10 colors used for the stripes
      colorBack="#330000" // Background color
      bandCount={4} // Number of color bands (0 for concentric ripples) (0–15)
      twist={0.1} // Vortex power (0 = straight sectoral shapes) (0–1)
      center={0.2} // How far from the center the swirl colors begin to appear (needs twist > 0) (0–1)
      proportion={0.5} // Blend point between colors (0.5 = equal distribution) (0–1)
      softness={0} // Color transition sharpness (0 = hard edge, 1 = smooth gradient) (0–1)
      noise={0.2} // Strength of noise distortion (needs noiseFrequency > 0) (0–1)
      noiseFrequency={0.4} // Noise frequency (needs noise > 0) (0–1)
      speed={0.32} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–2)
      scale={1} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
