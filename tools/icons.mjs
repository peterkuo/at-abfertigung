// Austria Abfertigung Neu & Alt emblem icon generator (180, 192, 512 PNG)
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
      const nx = (x + 0.5) / n - 0.5;
      const ny = (y + 0.5) / n - 0.5;
      const adx = Math.abs(nx);
      const ady = Math.abs(ny);
      // Austrian red-white-red inspired shield with document bars
      let color = 0xb91c1c; // Austrian Crimson
      if (ady <= 0.14) color = 0xf6f4ef; // Center white stripe
      const inCard = adx <= 0.28 && ady <= 0.32;
      const inBorder = adx <= 0.32 && ady <= 0.36 && !inCard;
      const inBar1 = adx <= 0.18 && ny >= -0.18 && ny <= -0.12;
      const inBar2 = adx <= 0.18 && ny >= -0.03 && ny <= 0.03;
      const inBar3 = nx >= -0.18 && nx <= 0.06 && ny >= 0.12 && ny <= 0.18;
      if (inBorder) color = 0x1b2430;
      else if (inCard) color = 0xffffff;
      if (inBar1 || inBar2 || inBar3) color = 0xb91c1c;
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
