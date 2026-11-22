// Warp — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/warp)
// Animated color fields warped by noise and swirls, applied over base patterns (checks, stripes, or split edge). Blends up to 10 colors with adjustable distribution, softness, distortion, and swirl. Great for fluid, smoky, or marbled effects.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { Warp } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <Warp
      style={{ position: 'absolute', inset: 0 }}
      colors={['#121212', '#9470ff', '#121212', '#8838ff']} // Up to 10 colors in the gradient
      proportion={0.45} // Blend point between two colors (0.5 = equal distribution) (0–1)
      softness={1} // Color transition sharpness (0 = hard edge, 1 = smooth gradient) (0–1)
      distortion={0.25} // Strength of noise-based distortion (0–1)
      swirl={0.8} // Strength of the swirl distortion (needs swirlIterations > 1) (0–1)
      swirlIterations={10} // Number of layered swirl passes (integer), needs swirl > 0 (2–20)
      shape="checks" // Base pattern type
      shapeScale={0.1} // Zoom level of the base pattern (0–1)
      speed={1} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–20)
      scale={1} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
