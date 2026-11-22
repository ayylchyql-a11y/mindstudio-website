// Neuro Noise — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/neuro-noise)
// A glowing, web-like structure of fluid lines and soft intersections. Great for creating atmospheric, organic-yet-futuristic visuals.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { NeuroNoise } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <NeuroNoise
      style={{ position: 'absolute', inset: 0 }}
      colorFront="#ffffff" // Graphics highlight color
      colorMid="#47a6ff" // Graphics main color
      colorBack="#000000" // Background color
      brightness={0.05} // Luminosity of the crossing points (0–1)
      contrast={0.3} // Sharpness of the transition between colorMid and colorBack (0–1)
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
