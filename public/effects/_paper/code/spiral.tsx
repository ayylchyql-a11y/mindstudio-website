// Spiral — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/spiral)
// A single-colored animated spiral that morphs across a wide range of shapes - from crisp, thin-lined geometry to flowing whirlpool forms and wavy, abstract rings.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { Spiral } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <Spiral
      style={{ position: 'absolute', inset: 0 }}
      colorBack="#001429" // Background color
      colorFront="#79D1FF" // Foreground (ink) color
      density={1} // Spacing falloff simulating perspective (0 = flat spiral) (0–1)
      distortion={0} // Power of shape distortion applied along the spiral (0–1)
      strokeWidth={0.5} // Thickness of spiral curve (0–1)
      strokeTaper={0} // how much the stroke is loosing width away from center (0 = full visibility) (0–1)
      strokeCap={0} // Extra stroke width at the center (needs strokeWidth ≠ 0.5) (0–1)
      noise={0} // Noise distortion applied over the canvas (needs noiseFrequency > 0) (0–1)
      noiseFrequency={0} // Noise frequency (needs noise > 0) (0–1)
      softness={0} // Color transition sharpness (0 = hard edge, 1 = smooth gradient) (0–1)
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
