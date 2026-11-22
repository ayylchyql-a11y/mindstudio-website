// Dot Grid — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/dot-grid)
// Static grid pattern made of circles, diamonds, squares or triangles.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { DotGrid } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <DotGrid
      style={{ position: 'absolute', inset: 0 }}
      shape="circle" // The shape type
      colorBack="#000000" // Background color
      colorFill="#ffffff" // Shape fill color
      colorStroke="#ffaa00" // Shape stroke color (needs strokeWidth > 0)
      size={2} // Base size of each shape, pixels (1–100)
      gapX={32} // Pattern horizontal spacing, pixels (2–500)
      gapY={32} // Pattern vertical spacing, pixels (2–500)
      strokeWidth={0} // The outline stroke width, pixels (needs colorStroke alpha > 0) (0–50)
      sizeRange={0} // Random variation in shape size (0 = uniform size, higher = random value up to base size) (0–1)
      opacityRange={0} // Random variation in shape opacity (0 = all shapes opaque, higher = semi-transparent dots) (0–1)
      scale={1} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
