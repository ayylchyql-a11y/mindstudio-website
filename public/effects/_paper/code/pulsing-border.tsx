// Pulsing Border — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/pulsing-border)
// Luminous trails of color merging into a glowing gradient contour.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { PulsingBorder } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <PulsingBorder
      style={{ position: 'absolute', inset: 0 }}
      aspectRatio="auto" // Aspect ratio of the effect
      spots={4} // Number of spots added for each color (1–4)
      colors={['#0dc1fd', '#d915ef', '#ff3f2ecc']} // Up to 5 colors
      colorBack="#000000" // Background color
      roundness={0.25} // The border radius (0–1)
      thickness={0.1} // The border base width (0–1)
      softness={0.75} // Border edge sharpness (0 = hard edge, 1 = smooth gradient) (0–1)
      intensity={0.2} // Thickness of individual color spots (amplified by softness) (0–1)
      bloom={0.25} // The power of glow (0 = normal color blending, 1 = fully additive blending) (0–1)
      spotSize={0.5} // Angular size of spots (0–1)
      pulse={0.25} // Optional pulsing animation (0–1)
      smoke={0.3} // Optional noisy shape extending the border shape (0–1)
      smokeSize={0.6} // The size of the smoke effect (needs smoke > 0) (0–1)
      marginLeft={0} // Distance from the left edge to the effect (0–1)
      marginRight={0} // Distance from the right edge to the effect (0–1)
      marginTop={0} // Distance from the top edge to the effect (0–1)
      marginBottom={0} // Distance from the bottom edge to the effect (0–1)
      speed={1} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–2)
      scale={0.6} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
