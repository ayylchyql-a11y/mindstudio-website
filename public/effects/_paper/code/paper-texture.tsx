// Paper Texture — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/paper-texture)
// Static texture built from a combination of grains, noises and fold patterns; works as an image filter or as a standalone texture
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { PaperTexture } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <PaperTexture
      style={{ position: 'absolute', inset: 0 }}
      crumpleCount={6} // Number of facets in the crumple field (needs crumples > 0) (2–15)
      image="/photo.jpg" // The image over the paper texture; it can be blended into the texture and bend by it
      colorBack="#d3d2ab" // The color behind the paper sheet, visible where clip cuts the image away, or through a semi-transparent colorPaper or colorShadow
      colorPaper="#ffffff" // The color of the paper sheet, can be blended into the image
      colorShadow="#cccccc" // The color of the patterns (grain, fiber, crumples, wrinkles and folds) over the paper sheet, can be blended into the image
      blending={1} // Amount of image-to-paper blending (0 = original image color, 1 = image multiplied with the paper pattern), needs image (0–1)
      distortion={0.75} // How much the image bends with the paper surface; negative values bend it the opposite way (needs image) (-1–1)
      clip={false} // Cuts the paper sheet to the image frame (needs image)
      angle={300} // Direction the surface is lit from, clockwise from the top of the canvas; it also sets the direction of the roughness rows (needs crumples, wrinkles, folds, roughnessRows or drops > 0) (0–360)
      seed={4} // Seed applied to every pattern: crumples, wrinkles, folds, roughness, fiber and drops (0–1000)
      roughness={0.4} // Fine grain covering the surface evenly (0–1)
      roughnessSize={0.5} // Scale of the roughness grain (needs roughness > 0) (0–1)
      roughnessRows={0} // Lines the roughness pattern up into stripes: 0 = even scatter, 1 = laid-paper rows; the rows run across the direction set by angle (needs roughness > 0) (0–1)
      fiber={0.4} // Curly thread-like noise covering the surface evenly (0–1)
      fiberSize={0.5} // Scale of the fiber noise (needs fiber > 0) (0–1)
      folds={0.5} // Straight vertical and horizontal fold lines producing ridges and valleys, depending on the angle value (0–1)
      foldSizeX={1} // Size of the vertical folds; higher values give fewer and wider folds (needs folds > 0) (0–1)
      foldSizeY={1} // Size of the horizontal folds; higher values give fewer and wider folds (needs folds > 0) (0–1)
      foldOffsetX={0} // Shifts the vertical folds across the surface (needs folds > 0) (0–1)
      foldOffsetY={0} // Shifts the horizontal folds across the surface (needs folds > 0) (0–1)
      wrinkles={1} // A pattern of facets covering the surface evenly; the wrinkle lines visually resemble the crumple lines, but they repeat across the surface instead of being counted; wrinkles are shaped by a combination of seed and angle values (0–1)
      wrinkleSize={0.65} // Scale of the wrinkle facets (needs wrinkles > 0) (0–1)
      crumples={0} // A set of irregular folding lines, shaped by a combination of seed and angle values (0–1)
      drops={0.4} // Visibility of the speckle pattern; unlike the other patterns it darkens the image rather than adding a shape colored by colorShadow (0–1)
      scale={0.9} // Overall zoom level of the graphics (0.5–10)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
