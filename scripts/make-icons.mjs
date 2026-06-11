// Generates icon-192.png and icon-512.png (simple bar-chart mark on a dark
// gradient) without any image library — raw RGBA -> PNG via zlib.
import { deflateSync } from 'node:zlib'
import { writeFileSync } from 'node:fs'

function crc32(buf) {
  let table = crc32.table
  if (!table) {
    table = crc32.table = new Int32Array(256)
    for (let n = 0; n < 256; n++) {
      let c = n
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
      table[n] = c
    }
  }
  let c = -1
  for (let i = 0; i < buf.length; i++) c = table[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  return (c ^ -1) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

function png(width, height, pixels) {
  // pixels: Uint8Array RGBA. Add filter byte 0 per scanline.
  const raw = Buffer.alloc((width * 4 + 1) * height)
  for (let y = 0; y < height; y++) {
    raw[y * (width * 4 + 1)] = 0
    pixels.copy
      ? pixels.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4)
      : raw.set(pixels.subarray(y * width * 4, (y + 1) * width * 4), y * (width * 4 + 1) + 1)
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // color type RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

function makeIcon(size) {
  const px = new Uint8Array(size * size * 4)
  const set = (x, y, r, g, b, a = 255) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return
    const i = (y * size + x) * 4
    px[i] = r; px[i + 1] = g; px[i + 2] = b; px[i + 3] = a
  }
  // background: vertical gradient #0b1020 -> #1b2350 with rounded corners
  const radius = size * 0.22
  for (let y = 0; y < size; y++) {
    const t = y / size
    const r = Math.round(11 + (27 - 11) * t)
    const g = Math.round(16 + (35 - 16) * t)
    const b = Math.round(32 + (80 - 32) * t)
    for (let x = 0; x < size; x++) {
      // rounded-rect mask
      const cx = Math.max(radius - x, x - (size - 1 - radius), 0)
      const cy = Math.max(radius - y, y - (size - 1 - radius), 0)
      if (cx * cx + cy * cy > radius * radius) { set(x, y, 0, 0, 0, 0); continue }
      set(x, y, r, g, b)
    }
  }
  // three bars (cyan, violet, amber) like a mini chart
  const bars = [
    { h: 0.32, c: [34, 211, 238] },
    { h: 0.52, c: [167, 139, 250] },
    { h: 0.72, c: [251, 191, 36] },
  ]
  const bw = Math.round(size * 0.14)
  const gap = Math.round(size * 0.07)
  const total = bw * 3 + gap * 2
  const x0 = Math.round((size - total) / 2)
  const base = Math.round(size * 0.78)
  bars.forEach((bar, i) => {
    const h = Math.round(size * bar.h)
    for (let y = base - h; y < base; y++)
      for (let x = x0 + i * (bw + gap); x < x0 + i * (bw + gap) + bw; x++)
        set(x, y, bar.c[0], bar.c[1], bar.c[2])
  })
  // rising trend dots above the bars
  const dotR = Math.max(2, Math.round(size * 0.025))
  const dots = [
    [x0 + bw / 2, base - size * 0.38],
    [x0 + bw + gap + bw / 2, base - size * 0.58],
    [x0 + 2 * (bw + gap) + bw / 2, base - size * 0.78],
  ]
  for (const [dx, dy] of dots)
    for (let y = -dotR; y <= dotR; y++)
      for (let x = -dotR; x <= dotR; x++)
        if (x * x + y * y <= dotR * dotR) set(Math.round(dx + x), Math.round(dy + y), 240, 248, 255)
  return png(size, size, px)
}

writeFileSync('public/icon-192.png', makeIcon(192))
writeFileSync('public/icon-512.png', makeIcon(512))
console.log('icons written')
