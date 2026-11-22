// Halftone Dots — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/halftone-dots)
// A halftone-dot image filter featuring customizable grids, color palettes, and dot styles
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { HalftoneDots } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <HalftoneDots
      style={{ position: 'absolute', inset: 0 }}
      type="gooey" // Dot style
      grid="hex" // Dots grid type
      image="/photo.jpg" // The image to use for the effect
      colorBack="#f2f1e8" // Background color
      colorFront="#2b2b2b" // Foreground color (needs originalColors off)
      originalColors={false} // Use the sampled image’s original colors instead of colorFront
      inverted={false} // Inverts the image luminance, doesn’t affect the color scheme (needs contrast > 0)
      size={0.5} // Grid size relative to the image box (0–1)
      radius={1.25} // Maximum dot size (relative to the grid cell) (0–2)
      contrast={0.4} // Contrast applied to the sampled image (at 0 the luminance is flat, so all the dots get equal size and the image content is lost; with originalColors on the dots still take their color from the image) (0–1)
      grainMixer={0.2} // Strength of grain distortion applied to shape edges (0–1)
      grainOverlay={0.2} // Post-processing b/w grain overlay (0–1)
      grainSize={0.5} // The scale applied to both grain distortion and grain overlay (needs grainMixer or grainOverlay > 0) (0–1)
      scale={1} // Overall zoom level of the graphics (0.1–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
