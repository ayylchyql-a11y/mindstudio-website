// Dot Orbit — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/dot-orbit)
// Animated multi-color dots pattern with each dot orbiting around its cell center. Supports up to (4 x 10) colors, shape and motion controls. Great for playful, dynamic backgrounds and UI textures.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { DotOrbit } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <DotOrbit
      style={{ position: 'absolute', inset: 0 }}
      colors={['#ffc96b', '#ff6200', '#ff2f00', '#421100', '#1a0000']} // Up to 10 base colors
      colorBack="#000000" // Background color
      stepsPerColor={4} // Number of extra colors between base colors (1 = N color palette, 2 = 2×N color palette, 3 = 3×N color palette, etc), needs 2+ colors (1–4)
      size={1} // Dot radius relative to cell size (0–1)
      sizeRange={0} // Random variation in shape size (0 = uniform size, higher = random value up to base size) (0–1)
      spreading={1} // Maximum orbit distance (dots are static at spreading = 0) (0–1)
      speed={1.5} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–20)
      scale={1} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
