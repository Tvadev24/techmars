import fs from "fs";
import path from "path";
import sharp from "sharp";
import { NextResponse } from "next/server";

export const dynamic = "force-static";

let cachedLogoBuffer: ArrayBuffer | null = null;

/**
 * Serves `public/logo.jpeg` as a crisp transparent PNG by keying out the white
 * JPEG background and un-premultiplying anti-aliased edge pixels so the logo
 * blends cleanly into the frosted navigation bar.
 */
async function buildTransparentLogo(): Promise<ArrayBuffer> {
  if (cachedLogoBuffer) return cachedLogoBuffer;

  const inputPath = path.join(process.cwd(), "public", "logo.jpeg");
  const inputBuffer = fs.readFileSync(inputPath);

  const { data, info } = await sharp(inputBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const channels = info.channels; // 4 (RGBA)
  const bgThreshold = 232;
  const edgeThreshold = 185;

  for (let i = 0; i < data.length; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const minVal = Math.min(r, g, b);
    const maxVal = Math.max(r, g, b);
    const spread = maxVal - minVal;

    // Pure white & near-white JPEG background -> fully transparent.
    if (minVal >= bgThreshold && spread < 28) {
      data[i + 3] = 0;
      continue;
    }

    // Anti-aliased halo pixels transitioning into white -> smooth alpha + un-premultiply white.
    const cutoff = spread < 24 ? edgeThreshold : 202;
    if (minVal > cutoff) {
      const alphaNorm = Math.max(0, Math.min(1, (bgThreshold - minVal) / (bgThreshold - cutoff)));
      if (alphaNorm <= 0.02) {
        data[i + 3] = 0;
      } else {
        data[i] = Math.max(0, Math.min(255, Math.round((r - 255 * (1 - alphaNorm)) / alphaNorm)));
        data[i + 1] = Math.max(0, Math.min(255, Math.round((g - 255 * (1 - alphaNorm)) / alphaNorm)));
        data[i + 2] = Math.max(0, Math.min(255, Math.round((b - 255 * (1 - alphaNorm)) / alphaNorm)));
        data[i + 3] = Math.round(255 * alphaNorm);
      }
    }
  }

  const pngBuffer = await sharp(data, {
    raw: {
      width: info.width,
      height: info.height,
      channels: 4,
    },
  })
    .png()
    .toBuffer();

  const arrayBuffer = new ArrayBuffer(pngBuffer.byteLength);
  new Uint8Array(arrayBuffer).set(pngBuffer);
  cachedLogoBuffer = arrayBuffer;
  return cachedLogoBuffer;
}

export async function GET() {
  try {
    const pngBuffer = await buildTransparentLogo();
    return new NextResponse(pngBuffer, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to process logo";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
