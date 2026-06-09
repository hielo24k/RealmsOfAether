const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage } = require('canvas');

const sourcePath = path.join(__dirname, 'assets', 'backgrounds', 'fondos_combate.jpg');
const outputDir = path.join(__dirname, 'assets', 'backgrounds');

if (!fs.existsSync(sourcePath)) {
  console.error(`Source file not found: ${sourcePath}`);
  process.exit(1);
}

const targets = [
  { name: 'battle_bosque.png', x: 0, y: 0 },
  { name: 'battle_boss.png', x: 512, y: 0 },
  { name: 'battle_cripta.png', x: 0, y: 512 },
  { name: 'battle_aldea.png', x: 512, y: 512 },
];

loadImage(sourcePath).then((image) => {
  targets.forEach((target) => {
    const canvas = createCanvas(480, 270);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(image, target.x, target.y, 512, 512, 0, 0, 480, 270);
    const outPath = path.join(outputDir, target.name);
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(outPath, buffer);
    console.log(`Saved ${outPath}`);
  });
}).catch((error) => {
  console.error('Error loading source image:', error);
  process.exit(1);
});
