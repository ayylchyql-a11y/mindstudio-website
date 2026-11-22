// Lens Distortion — Paper Shaders 0.0.82, Apache-2.0 (https://shaders.paper.design/lens-distortion)
// Lens Distortion image filter separates an image into shifting color layers (recreating the chromatic aberration of a lens) and warps the image geometry itself, curving it outward or inward like barrel and pincushion distortion.
// npm i @paper-design/shaders-react
// The values below are the "Default" preset; the bench in the sample prints your own tuned version.
import { LensDistortion } from '@paper-design/shaders-react';

export function Hero() {
  return (
    <section style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
      <LensDistortion
      style={{ position: 'absolute', inset: 0 }}
      image="/photo.jpg" // The image to use for the effect
      spread={0.6} // Strength of the color split - how far the color layers are pushed apart. This is the master dial for the chromatic aberration; at 0 there is no split and all the other color controls do nothing (0–1)
      bias={1} // Bias of the color spread: warps how the colors distribute along it. 0 spaces them evenly; toward +/-1 they bunch toward one end of the fan and spread out at the other (needs spread > 0, count > 2) (-1–1)
      angle={0} // Angle of the color spread in degrees (needs spread > 0, perspective < 1) (0–360)
      perspective={0.1} // Perspective of the spread: shapes its direction from a straight line to a radial burst. At 0 all layers spread along the straight line set by angle; at 1 they radiate outward from the centre (needs spread > 0) (0–1)
      count={35} // Number of colored layers making the spread - more layers blend into a blur, fewer stay as separate ghosted copies (needs spread > 0) (2–50)
      dispersion={1} // Overall amount of color dispersion: at 1 each layer takes its own color from the spectrum, giving the chromatic aberration look; at 0 every layer keeps the original image color, so the spread reads as a plain blur (needs spread > 0) (0–1)
      dispersionShift={0} // Balances the dispersion between a soft circular zone at the centre of the image and the rest of it: 0 applies it evenly over the whole image, -1 keeps it in the centre only, 1 keeps it at the edges only (needs spread > 0, dispersion > 0) (-1–1)
      dispersionColor={0.6} // Rotates the colors around the hue wheel, 0 to 1 for a full turn (needs spread > 0, dispersion > 0) (0–1)
      focusCenter={0.8} // Reduces the spread distance in a circular zone at the centre of the image. 0 keeps the full layers spread in the middle, higher values move the layers closer building an illusion of focus (needs spread > 0) (0–1)
      focusEdges={1} // Reduces the spread distance along the image edges. 0 keeps the full layers spread at the edges, 1 restores the original image at the edges regardless of the chosen spread distance (needs spread > 0) (0–1)
      swirl={0.35} // Bends the spread around the centre of the image, so the layers trail along circles like a vortex. Each layer is rotated around the centre by an angle growing along the spread, and the effect fades out beyond the inscribed circle (needs spread > 0) (-1–1)
      noise={0} // Noise distortion over the spread direction within the spread distance (needs spread > 0) (0–1)
      noiseFrequency={0.25} // Noise frequency (scale), higher value gives more detailed distortion (needs spread > 0, noise > 0) (0–1)
      noiseOffset={0} // Shifts the noise pattern diagonally, can be used as a seed to get a different scatter (needs spread > 0, noise > 0) (0–1)
      lensBulge={0} // Lens warp of the image geometry, applied before the color spread. 0 is flat, positive bulges out like a fisheye, negative pinches in like a pincushion. Strong positive values fade out the corners of the image (-1–1)
      lensCircle={0} // Squeezes pixels outside the circle inward. 0 is off, 1 gives the image exact circular shape with any lensBulge value. Near the rim it also turns the spread radial and damps it, keeping the circular edge clean (0–1)
      grainMixer={0} // Scatters the spread with grain noise, breaking up the edges of the colored layers (needs spread > 0) (0–1)
      grainOverlay={0} // Post-processing b/w grain overlay (0–1)
      imageX={0} // Pans the image horizontally behind the effect, without moving the effect itself. 0 is centred (-1–1)
      imageY={0} // Pans the image vertically behind the effect, without moving the effect itself. 0 is centred (-1–1)
      scale={1} // Overall zoom level of the graphics (0.1–4)
      rotation={0} // Overall rotation angle of the graphics (0–360)
      offsetX={0} // Horizontal offset of the graphics center (-1–1)
      offsetY={0} // Vertical offset of the graphics center (-1–1)
      />
      {/* your content goes on top */}
    </section>
  );
}
