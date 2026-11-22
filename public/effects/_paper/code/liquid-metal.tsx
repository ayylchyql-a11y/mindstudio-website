// Liquid Metal — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/liquid-metal)
// Futuristic liquid metal material applied to uploaded logo or abstract shape.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { LiquidMetal } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <LiquidMetal
      style={{ position: 'absolute', inset: 0 }}
      shape="diamond" // The predefined shape used as an effect mask (none = the effect fills the canvas), needs no image
      colorBack="#AAAAAC" // Background color
      colorTint="#ffffff" // Overlay color (color burn blending used)
      repetition={2} // Density of pattern stripes (1–10)
      softness={0.1} // Color transition sharpness (0 = hard edge, 1 = smooth gradient) (0–1)
      shiftRed={0.3} // R-channel dispersion (-1–1)
      shiftBlue={0.3} // B-channel dispersion (-1–1)
      distortion={0.07} // Noise distortion over the stripes pattern (0–1)
      contour={0.4} // Strength of the distortion on the shape edges (0–1)
      angle={70} // The direction of pattern animation (angle relative to the shape) (0–360)
      speed={1} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–4)
      scale={0.6} // Overall zoom level of the graphics (0.1–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
