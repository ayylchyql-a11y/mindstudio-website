// Static Radial Gradient — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/static-radial-gradient)
// Radial gradient with up to 10 blended colors, featuring advanced mixing modes, focal point controls, shape distortion, and grain effects
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { StaticRadialGradient } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <StaticRadialGradient
      style={{ position: 'absolute', inset: 0 }}
      colors={['#00bbff', '#00ffe1', '#ffffff']} // Up to 10 colors used in the gradient
      colorBack="#000000" // Background color
      radius={0.8} // The size of the shape (0–3)
      focalDistance={0.99} // Distance of the focal point from center (0–3)
      falloff={0.24} // Gradient decay (0 = equal color distribution) (-1–1)
      focalAngle={0} // Angle of the focal point in degrees (needs focalDistance > 0) (0–360)
      mixing={0.5} // Blending behavior (sharper vs. smoother color transitions) (0–1)
      distortion={0} // Strength of radial distortion (0–1)
      distortionShift={0} // Radial distortion offset (needs distortion > 0) (-1–1)
      distortionFreq={12} // Radial distortion frequency (needs distortion > 0) (0–20)
      grainMixer={0} // Strength of grain distortion applied to the shapes’ edges (0–1)
      grainOverlay={0} // Post-processing b/w grain overlay (0–1)
      scale={1} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
