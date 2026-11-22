// Water — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/water)
// Water-like surface distortion with natural caustic realism. Works as an image filter or standalone animated texture.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { Water } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <Water
      style={{ position: 'absolute', inset: 0 }}
      image="/photo.jpg" // The image to use for the effect
      colorBack="#909090" // Background color
      colorHighlight="#ffffff" // Highlight color (needs highlights > 0)
      highlights={0.07} // A coloring added over the image/background, following the caustic shape (needs colorHighlight alpha > 0) (0–1)
      layering={0.5} // The power of 2nd layer of caustic distortion (needs caustic or highlights > 0) (0–1)
      edges={0.8} // Caustic distortion power on the image edges (needs image and caustic > 0) (0–1)
      waves={0.3} // Additional distortion based in simplex noise, independent from caustic (0–1)
      caustic={0.1} // Power of caustic distortion (needs image) (0–1)
      size={1} // Pattern scale relative to the image (0.01–7)
      speed={1} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–3)
      scale={0.8} // Overall zoom level of the graphics (0.1–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
