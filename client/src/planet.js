const resolution = 240
const textureWidth = 512
const textureHeight = 256
const surface = document.createElement('canvas')
surface.width = surface.height = resolution
const painter = surface.getContext('2d')
const frame = painter.createImageData(resolution, resolution)
const pixels = []

for (let y = 0; y < resolution; y++) {
  for (let x = 0; x < resolution; x++) {
    const nx = (x + .5) * 2 / resolution - 1
    const ny = (y + .5) * 2 / resolution - 1
    const radial = nx * nx + ny * ny
    if (radial >= 1) continue
    const depth = Math.sqrt(1 - radial)
    pixels.push([
      (y * resolution + x) * 4,
      Math.floor((Math.atan2(nx, depth) / (2 * Math.PI) + .5) * textureWidth),
      Math.floor((Math.asin(ny) / Math.PI + .5) * textureHeight),
      .06 + .94 * Math.max(0, -.58 * nx - .42 * ny + .69 * depth),
      Math.pow(1 - depth, 3),
    ])
  }
}

function hash(x, y) {
  return ((Math.imul(x + 9187, 374761393) ^ Math.imul(y + 417, 668265263)) >>> 0)
}

function noise(u, v, frequency) {
  const x = Math.floor(u * frequency)
  const y = Math.floor(v * frequency)
  const fx = u * frequency - x
  const fy = v * frequency - y
  const a = fx * fx * (3 - 2 * fx)
  const b = fy * fy * (3 - 2 * fy)
  const sample = (i, j) => {
    const h = hash(i % frequency, j)
    return ((Math.imul(h ^ (h >>> 13), 1274126177) >>> 0) / 4294967295)
  }
  return (sample(x, y) * (1 - a) + sample(x + 1, y) * a) * (1 - b)
    + (sample(x, y + 1) * (1 - a) + sample(x + 1, y + 1) * a) * b
}

const textures = new Map()
function texture(kind) {
  if (textures.has(kind)) return textures.get(kind)
  const data = new Uint8ClampedArray(textureWidth * textureHeight * 3)
  for (let y = 0; y < textureHeight; y++) {
    for (let x = 0; x < textureWidth; x++) {
      const u = x / textureWidth
      const v = y / textureHeight
      const terrain = noise(u, v, 8) * .57 + noise(u, v, 20) * .29 + noise(u, v, 72) * .14
      const detail = noise(u, v, 150)
      let color
      if (kind === 'earth') {
        const cloud = Math.max(0, (noise(u, v * 2 + terrain * .17, 14) * .68 + detail * .32 - .55) * 2.7)
        const ice = Math.max(0, (Math.abs(v - .5) - .39) * 8)
        const cover = Math.min(1, Math.max(cloud, ice))
        const land = terrain > .52
        const base = land ? [43 + terrain * 91, 79 + terrain * 63, 45 + terrain * 28] : [12, 43 + terrain * 46, 95 + terrain * 85]
        color = base.map(channel => channel + (228 - channel) * cover)
      } else if (kind === 'moon') {
        const grey = 88 + terrain * 114 + detail * 35
        color = [grey, grey * .97, grey * .94]
      } else if (kind === 'mars') {
        color = [113 + terrain * 139, 43 + terrain * 83, 26 + detail * 44]
      } else {
        const bands = .5 + .5 * Math.sin(v * 120 + terrain * 2)
        color = [172 + bands * 52, 129 + bands * 57, 78 + bands * 63]
      }
      data.set(color, (y * textureWidth + x) * 3)
    }
  }
  textures.set(kind, data)
  return data
}

let lastKind
let lastRotation
export function planet(ctx, x, y, radius, kind, time, rotationOffset) {
  const rotation = ((Math.floor(rotationOffset ?? time * .021) % textureWidth) + textureWidth) % textureWidth
  if (kind !== lastKind || rotation !== lastRotation) {
    const map = texture(kind)
    for (const [offset, u, v, light, edge] of pixels) {
      const source = (v * textureWidth + (u + rotation) % textureWidth) * 3
      const atmosphere = kind === 'earth' ? edge * 65 : 0
      frame.data[offset] = map[source] * light + atmosphere * .28
      frame.data[offset + 1] = map[source + 1] * light + atmosphere * .65
      frame.data[offset + 2] = map[source + 2] * light + atmosphere
      frame.data[offset + 3] = 255
    }
    painter.putImageData(frame, 0, 0)
    lastKind = kind
    lastRotation = rotation
  }
  ctx.drawImage(surface, x - radius, y - radius, radius * 2, radius * 2)
}
