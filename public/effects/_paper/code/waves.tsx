// Waves — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/waves)
// Static line pattern configurable into textures ranging from sharp zigzags to smooth flowing waves.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { Waves } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <Waves
      style={{ position: 'absolute', inset: 0 }}
      colorBack="#000000" // Background color
      colorFront="#ffbb00" // Foreground color
      amplitude={0.5} // Wave amplitude (at frequency = 0 it only shifts the lines) (0–1)
      frequency={0.5} // Wave frequency (needs amplitude > 0) (0–2)
      spacing={1.2} // The space between every two wavy lines (0–2)
      proportion={0.1} // Blend point between front and back colors (0.5 = equal distribution) (0–1)
      softness={0} // Color transition sharpness (0 = hard edge, 1 = smooth gradient) (0–1)
      shape={0} // Line shape control: zigzag at 0, sine at 1, irregular waves at 2 and 3. Intermediate values morph gradually between these shapes (needs amplitude > 0, frequency > 0) (0–3)
      scale={0.6} // Overall zoom level of the graphics (0.01–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
