// Gem Smoke — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/gem-smoke)
// Fluid, smoke shape animating behind the input image and being distorted by shape
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { GemSmoke } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <GemSmoke
      style={{ position: 'absolute', inset: 0 }}
      shape="diamond" // The predefined shape used as an effect mask (needs no image)
      colors={['#333333', '#e7e6df']} // Up to 6 colors
      colorBack="#f0efea" // Background color
      innerDistortion={0.8} // The power of smoke distortion inside the input shape (shape defined by alpha channel), needs innerGlow > 0 (0–1)
      outerDistortion={0.6} // The power of smoke distortion outside the input shape (shape defined by alpha channel), needs outerGlow > 0 (0–1)
      outerGlow={0.55} // The visibility of smoke shape out of the input shape (shape defined by alpha channel) (0–1)
      innerGlow={1} // The visibility of smoke shape inside the input shape (shape defined by alpha channel) (0–1)
      colorInner="#fafaf5" // Additional color inside the input shape, mixing with smoke
      offset={0} // Vertical offset of smoke inside the shape (needs innerGlow > 0) (-1–1)
      angle={0} // Smoke direction (0–360)
      size={0.8} // The size of smoke shape relative to the image box (0–1)
      speed={1} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–4)
      scale={0.6} // Overall zoom level of the graphics (0.1–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
