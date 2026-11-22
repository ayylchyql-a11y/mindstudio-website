// Fluted Glass — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/fluted-glass)
// Fluted glass image filter transforms an image into streaked, ribbed distortions, giving a mix of clarity and obscurity.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { FlutedGlass } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <FlutedGlass
      style={{ position: 'absolute', inset: 0 }}
      shape="lines" // The shape of the grid
      distortionShape="prism" // The shape of the distortion
      image="/photo.jpg" // The image to use for the effect
      colorBack="#00000000" // Background color
      colorShadow="#000000" // Shadows color (needs shadows > 0)
      colorHighlight="#ffffff" // Highlights color (needs highlights > 0)
      shadows={0.25} // A color gradient added over both image and background, following the distortion shape (needs colorShadow alpha > 0) (0–1)
      highlights={0.1} // Thin strokes along distortion shape; useful for antialiasing on the small grid (0–1)
      size={0.5} // The size of the distortion shape grid (0–1)
      angle={0} // Direction of the grid relative to the image (0–180)
      distortion={0.5} // The power of distortion applied within each stripe (0–1)
      shift={0} // Texture shift in direction opposite to the grid (needs distortion > 0) (-1–1)
      stretch={0} // Extra distortion along the grid lines (0–1)
      blur={0} // One-directional blur over the image and extra blur around the edges (0–1)
      edges={0.25} // Glass distortion and softness on the image edges (0–1)
      marginLeft={0} // Distance from the left edge to the effect (0–1)
      marginRight={0} // Distance from the right edge to the effect (0–1)
      marginTop={0} // Distance from the top edge to the effect (0–1)
      grainMixer={0} // Strength of grain distortion applied to the shapes’ edges (needs distortion > 0) (0–1)
      grainOverlay={0} // Post-processing b/w grain overlay (0–1)
      marginBottom={0} // Distance from the bottom edge to the effect (0–1)
      scale={1} // Overall zoom level of the graphics (0.1–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
