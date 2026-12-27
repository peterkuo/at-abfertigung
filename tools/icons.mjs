// Stylized Austrian Abfertigung Neu ledger/bar mark for app icons.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n;
      const ny = (y + 0.5) / n;
      // Card silhouette in warm paper (#f5f3ec) on alpine green (#2c4f40)
      const inCard = nx >= 0.22 && nx <= 0.78 && ny >= 0.18 && ny <= 0.82;
      const bar1 = nx >= 0.31 && nx <= 0.69 && ny >= 0.30 && ny <= 0.37;
      const bar2 = nx >= 0.31 && nx <= 0.57 && ny >= 0.44 && ny <= 0.51;
      const bar3 = nx >= 0.31 && nx <= 0.50 && ny >= 0.58 && ny <= 0.65;
      // Accent circle (6% / 1.53% badge)
      const dx = nx - 0.62;
      const dy = ny - 0.64;
      const badge = dx * dx + dy * dy <= 0.085 * 0.085;
      let color = 0x2c4f40;
      if (inCard) color = 0xf5f3ec;
      if (bar1 || bar2 || bar3) color = 0x2c4f40;
      if (badge) color = 0xb8863b;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
