// Metaballs — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/metaballs)
// Up to 20 colored gooey balls moving around the center and merging into smooth organic shapes.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { Metaballs } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <Metaballs
      style={{ position: 'absolute', inset: 0 }}
      colors={['#6e33cc', '#ff5500', '#ffc105', '#ffc800', '#f585ff']} // Up to 8 base colors, applied to the balls in order (colors beyond count are unused)
      colorBack="#000000" // Background color
      count={10} // Number of balls (fractional values shrink the last ball) (1–20)
      size={0.83} // The size of the balls (0–1)
      speed={1} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–2)
      scale={1} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
