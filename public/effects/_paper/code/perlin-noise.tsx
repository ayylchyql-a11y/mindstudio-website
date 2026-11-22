// Perlin Noise — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/perlin-noise)
// Classic animated 3D Perlin noise with exposed controls.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { PerlinNoise } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <PerlinNoise
      style={{ position: 'absolute', inset: 0 }}
      colorBack="#632ad5" // Background color
      colorFront="#fccff7" // Foreground color
      proportion={0.35} // Blend point between two colors (0.5 = equal distribution) (0–1)
      softness={0.1} // Color transition sharpness (0 = hard edge, 1 = smooth gradient) (0–1)
      octaveCount={1} // Perlin noise octaves number (more octaves for more detailed patterns) (1–8)
      persistence={1} // Roughness, falloff between octaves (needs octaveCount > 1) (0.3–1)
      lacunarity={1.5} // Frequency step, typically around 2. Defines how compressed the pattern is (needs octaveCount > 1) (1.5–10)
      speed={0.5} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–0.5)
      scale={1} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
