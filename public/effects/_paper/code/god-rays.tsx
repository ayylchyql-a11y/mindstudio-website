// God Rays — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/god-rays)
// Animated rays of light radiating from the center, blended with up to 5 colors. The rays are adjustable by size, density, brightness and center glow. Great for dramatic backgrounds, logo reveals, and VFX like energy bursts or sun shafts.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { GodRays } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <GodRays
      style={{ position: 'absolute', inset: 0 }}
      colors={['#a600ff6e', '#6200fff0', '#ffffff', '#33fff5']} // Up to 5 ray colors
      colorBack="#000000" // Background color
      colorBloom="#0000ff" // Color overlay blended with the rays (needs bloom > 0)
      bloom={0.4} // Strength of the bloom/overlay effect (0–1)
      intensity={0.8} // Visibility/strength of the rays (0–1)
      density={0.3} // The number of rays (0–1)
      spotty={0.3} // The length of the rays (0–1)
      midSize={0.2} // Size of the circular glow shape in the center (needs midIntensity > 0) (0–1)
      midIntensity={0.4} // Brightness/intensity of the central glow (needs midSize > 0) (0–1)
      speed={0.75} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–2)
      scale={1} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={-0.55} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
