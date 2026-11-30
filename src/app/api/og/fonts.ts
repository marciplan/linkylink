import { readFile } from "fs/promises"
import { join } from "path"

// Allo (SIL OFL 1.1, github.com/joshpuckett/allo, static OTFs) for share images; the renderer's
// built-in font has no bold weights.
type OgFont = { name: string; data: ArrayBuffer; weight: 400 | 600 | 700 | 800; style: "normal" }

// undefined (not []) when the files are missing: next/og only falls back to its
// built-in font when `fonts` is undefined; an empty array makes it throw.
let cache: Promise<OgFont[] | undefined> | null = null

export function ogFonts() {
  cache ??= Promise.all(
    ([400, 600, 700, 800] as const).map(async (weight) => {
      const buf = await readFile(join(process.cwd(), "src/app/api/og/fonts", `allo-${weight}.otf`))
      return { name: "Allo", data: buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer, weight, style: "normal" as const }
    })
  ).catch((error) => {
    console.error("OG fonts unavailable, using the default font", error)
    cache = null // retry on the next request instead of staying broken
    return undefined
  })
  return cache
}
