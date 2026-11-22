// Halftone CMYK — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/halftone-cmyk)
// CMYK halftone printing effect with customizable dot patterns and ink colors for each channel
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { HalftoneCmyk } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <HalftoneCmyk
      style={{ position: 'absolute', inset: 0 }}
      type="ink" // Dot type style (dots and ink differ most at low softness)
      image="/photo.jpg" // The image to use for the effect
      colorBack="#fbfaf5" // Background (paper) color
      colorC="#00b4ff" // Cyan ink color (alpha controls layer transparency, not dot size)
      colorM="#fc519f" // Magenta ink color (alpha controls layer transparency, not dot size)
      colorY="#ffd800" // Yellow ink color (alpha controls layer transparency, not dot size)
      colorK="#231f20" // Black ink color (alpha controls layer transparency, not dot size)
      size={0.2} // Grid size (relative to image box) (0–1)
      gridNoise={0.2} // Displaces both dot positions and color sampling points (positions only with sharp type); naturally makes the background more visible (0–1)
      softness={1} // Dots edge softness (0–1)
      contrast={1} // Input image contrast (0–2)
      floodC={0.15} // Uniform cyan flood applied to all dots (needs colorC alpha > 0) (0–1)
      floodM={0} // Uniform magenta flood applied to all dots (needs colorM alpha > 0) (0–1)
      floodY={0} // Uniform yellow flood applied to all dots (needs colorY alpha > 0) (0–1)
      floodK={0} // Uniform black flood applied to all dots (needs colorK alpha > 0) (0–1)
      gainC={0.3} // Proportional cyan gain that enhances existing dots (needs colorC alpha > 0) (-1–1)
      gainM={0} // Proportional magenta gain that enhances existing dots (needs colorM alpha > 0) (-1–1)
      gainY={0.2} // Proportional yellow gain that enhances existing dots (needs colorY alpha > 0) (-1–1)
      gainK={0} // Proportional black gain that enhances existing dots (needs colorK alpha > 0) (-1–1)
      grainSize={0.5} // Size of grain texture, applied to both grain and overlay (relative to image box), needs grainMixer or grainOverlay > 0 (0–1)
      grainMixer={0} // Strength of grain disturbing dots shape (0–1)
      grainOverlay={0} // Post-processing b/w grain overlay (0–1)
      scale={1} // Overall zoom level of the graphics (0.1–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
