// Dithering — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/dithering)
// Animated 2-color dithering over multiple pattern sources (noise, warp, dots, waves, ripple, swirl, sphere). Great for retro, print-like, or stylized UI textures.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { Dithering } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <Dithering
      style={{ position: 'absolute', inset: 0 }}
      colorBack="#000000" // Background color
      colorFront="#00b2ff" // The foreground (ink) color
      shape="sphere" // Shape pattern type
      type="4x4" // Dithering type
      size={2} // Pixel size of dithering grid (1–20)
      speed={1} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–2)
      scale={0.6} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
