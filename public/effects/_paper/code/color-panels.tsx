// Color Panels — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/color-panels)
// Glowing translucent 3D panels rotating around a central axis.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { ColorPanels } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <ColorPanels
      style={{ position: 'absolute', inset: 0 }}
      colors={['#ff9d00', '#fd4f30', '#809bff', '#6d2eff', '#333aff', '#f15cff', '#ffd557']} // Up to 7 colors used to color the panels
      colorBack="#000000" // Background color
      density={3} // Angle between every 2 panels (0.25–7)
      angle1={0} // Skew angle applied to all panes (-1–1)
      angle2={0} // Skew angle applied to all panes (-1–1)
      length={1.1} // Panel length (relative to total height) (0–3)
      edges={false} // Color highlight on the panels edges
      blur={0} // Side blur (0 for sharp edges) (0–0.5)
      fadeIn={1} // Transparency near central axis (0–1)
      fadeOut={0.3} // Transparency near viewer (0–1)
      gradient={0} // Color mixing within a panel (0 = solid panel color, 1 = gradient of two colors), needs 2+ colors (0–1)
      speed={0.5} // Controls how fast the animation runs. speed=0 stops the animation loop, and speed=1 defines frame prop as timestamp in milliseconds (0–4)
      scale={0.8} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
