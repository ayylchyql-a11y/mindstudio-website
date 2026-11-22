// Grain Gradient — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/grain-gradient)
// Multi-color gradients with grainy, noise-textured distortion available in 7 animated abstract forms.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { GrainGradient } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <GrainGradient
      style={{ position: 'absolute', inset: 0 }}
      shape="corners" // Shape type
      colors={['#7300ff', '#eba8ff', '#00bfff', '#2a00ff']} // Up to 7 colors used in the gradient
      colorBack="#000000" // Background color
      softness={0.5} // Color transition sharpness (0 = hard edge, 1 = smooth gradient) (0–1)
      intensity={0.5} // Distortion between color bands (0–1)
      noise={0.25} // Grainy noise overlay (0–1)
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
