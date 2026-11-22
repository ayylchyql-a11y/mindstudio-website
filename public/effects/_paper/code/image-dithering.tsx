// Image Dithering — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/image-dithering)
// A dithering image filter with support for 4 dithering modes and multiple color palettes (2-color, 3-color, and multicolor options, using either predefined colors or colors sampled from the original image).
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { ImageDithering } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <ImageDithering
      style={{ position: 'absolute', inset: 0 }}
      image="/photo.jpg" // The image to use for the effect
      colorBack="#000c38" // Background color (needs originalColors off)
      colorFront="#94ffaf" // Foreground color (needs originalColors off)
      colorHighlight="#eaff94" // The secondary foreground color (set it same as colorFront to get a classic 2-color dithering), needs originalColors off
      originalColors={false} // Use the original colors of the image
      inverted={false} // Inverts the image luminance, doesn’t affect the color scheme
      type="8x8" // Dithering type
      size={2} // Pixel size of dithering grid; linked to the screen space, not to the image box (0.5–20)
      colorSteps={2} // Number of colors to use (applies to both color modes) (1–7)
      scale={1} // Overall zoom level of the graphics (0.1–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
