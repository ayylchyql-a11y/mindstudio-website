// Heatmap — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/heatmap)
// A glowing gradient of colors flowing through an input shape. The effect creates a smoothly animated wave of intensity across the image. With default colors, it shifts from cool blues to hot reds, like thermal energy radiating through the shape.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { Heatmap } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <Heatmap
      style={{ position: 'absolute', inset: 0 }}
      image="/logo.svg" // The image to use for the effect
      colors={['#11206a', '#1f3ba2', '#2f63e7', '#6bd7ff', '#ffe679', '#ff991e', '#ff4c00']} // Up to 10 colors used to color the heatmap
      colorBack="#000000" // Background color
      contour={0.5} // The heat intensity near the edges of the input shape (0–1)
      angle={0} // The direction of the heatwaves (angle relative to the shape), needs innerGlow or outerGlow > 0 (0–360)
      noise={0} // Grain applied across the entire graphic (0–1)
      innerGlow={0.5} // The size of the heated area inside the input shape (0–1)
      outerGlow={0.5} // The size of the heated area outside the input shape (0–1)
      speed={1} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–2)
      scale={0.75} // Overall zoom level of the graphics (0.1–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
