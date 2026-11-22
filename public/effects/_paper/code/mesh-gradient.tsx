// Mesh Gradient — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/mesh-gradient)
// A flowing composition of color spots, moving along distinct trajectories and transformed by organic distortion.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { MeshGradient } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <MeshGradient
      style={{ position: 'absolute', inset: 0 }}
      colors={['#e0eaff', '#241d9a', '#f75092', '#9f50d3']} // Up to 10 color spots
      distortion={0.8} // The power of organic noise distortion (0–1)
      swirl={0.1} // The power of vortex distortion (0–1)
      grainMixer={0} // Strength of grain distortion applied to the shapes’ edges (0–1)
      grainOverlay={0} // Post-processing b/w grain overlay (0–1)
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
