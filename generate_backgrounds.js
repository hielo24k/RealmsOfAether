const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

const outputDir = path.join(__dirname, 'assets', 'backgrounds');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function saveCanvas(canvas, filename) {
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(path.join(outputDir, filename), buffer);
  console.log(`Saved ${filename}`);
}

function drawBattleBosque() {
  const canvas = createCanvas(480, 270);
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createLinearGradient(0, 0, 0, 270);
  gradient.addColorStop(0, '#0a0f24');
  gradient.addColorStop(1, '#000000');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 480, 270);

  ctx.strokeStyle = '#060608';
  ctx.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const baseX = 50 + i * 50;
    const trunkHeight = 140 + Math.sin(i * 0.7) * 20;
    ctx.beginPath();
    ctx.moveTo(baseX, 270);
    ctx.lineTo(baseX - 8, 270 - trunkHeight * 0.4);
    ctx.lineTo(baseX + 8, 270 - trunkHeight * 0.7);
    ctx.lineTo(baseX - 10, 270 - trunkHeight);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(baseX, 270 - trunkHeight * 0.6);
    ctx.lineTo(baseX - 20, 270 - trunkHeight * 0.9);
    ctx.lineTo(baseX + 16, 270 - trunkHeight * 1.1);
    ctx.stroke();
  }

  const fog = ctx.createLinearGradient(0, 180, 0, 270);
  fog.addColorStop(0, 'rgba(120, 58, 149, 0.0)');
  fog.addColorStop(1, 'rgba(135, 54, 190, 0.7)');
  ctx.fillStyle = fog;
  ctx.fillRect(0, 180, 480, 90);

  saveCanvas(canvas, 'battle_bosque.png');
}

function drawBattleCripta() {
  const canvas = createCanvas(480, 270);
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createLinearGradient(0, 0, 0, 270);
  gradient.addColorStop(0, '#151922');
  gradient.addColorStop(1, '#06060c');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 480, 270);

  ctx.fillStyle = '#2a2f39';
  for (let x = 40; x < 480; x += 80) {
    ctx.fillRect(x, 140, 24, 120);
    ctx.fillRect(x + 12, 110, 26, 30);
  }

  ctx.strokeStyle = '#102038';
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    const px = 60 + i * 70;
    ctx.beginPath();
    ctx.moveTo(px, 270);
    ctx.lineTo(px + 6, 220);
    ctx.lineTo(px - 6, 160);
    ctx.stroke();
  }

  const glow = ctx.createRadialGradient(240, 180, 0, 240, 180, 120);
  glow.addColorStop(0, 'rgba(104, 245, 164, 0.45)');
  glow.addColorStop(1, 'rgba(104, 245, 164, 0.0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 480, 270);

  saveCanvas(canvas, 'battle_cripta.png');
}

function drawBattleRuinas() {
  const canvas = createCanvas(480, 270);
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createLinearGradient(0, 0, 0, 270);
  gradient.addColorStop(0, '#1e121c');
  gradient.addColorStop(1, '#050507');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 480, 270);

  ctx.fillStyle = '#2f1e2b';
  for (let i = 0; i < 7; i++) {
    const x = 40 + i * 60;
    ctx.fillRect(x, 160, 30, 110);
    ctx.fillRect(x - 10, 140, 50, 20);
  }

  ctx.strokeStyle = 'rgba(210, 102, 45, 0.25)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    const x = 80 + i * 80;
    ctx.beginPath();
    ctx.moveTo(x, 270);
    ctx.lineTo(x + 8, 200);
    ctx.lineTo(x - 8, 160);
    ctx.stroke();
  }

  const haze = ctx.createLinearGradient(0, 180, 0, 270);
  haze.addColorStop(0, 'rgba(220, 140, 75, 0.0)');
  haze.addColorStop(1, 'rgba(220, 140, 75, 0.35)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 180, 480, 90);

  saveCanvas(canvas, 'battle_ruinas.png');
}

function drawBattleBoss() {
  const canvas = createCanvas(480, 270);
  const ctx = canvas.getContext('2d');

  const gradient = ctx.createLinearGradient(0, 0, 0, 270);
  gradient.addColorStop(0, '#080214');
  gradient.addColorStop(1, '#06000b');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 480, 270);

  ctx.fillStyle = '#0b0b1f';
  ctx.fillRect(40, 100, 120, 150);
  ctx.fillRect(320, 90, 120, 160);
  ctx.strokeStyle = '#43005d';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(120, 120);
  ctx.lineTo(220, 50);
  ctx.lineTo(260, 120);
  ctx.stroke();

  ctx.fillStyle = '#5b1acb';
  ctx.beginPath();
  ctx.ellipse(240, 170, 60, 30, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f8f8ff';
  ctx.beginPath();
  ctx.arc(190, 125, 8, 0, Math.PI * 2);
  ctx.arc(290, 125, 8, 0, Math.PI * 2);
  ctx.fill();

  const pulse = ctx.createRadialGradient(240, 170, 0, 240, 170, 110);
  pulse.addColorStop(0, 'rgba(155, 92, 255, 0.4)');
  pulse.addColorStop(1, 'rgba(155, 92, 255, 0.0)');
  ctx.fillStyle = pulse;
  ctx.fillRect(0, 0, 480, 270);

  saveCanvas(canvas, 'battle_boss.png');
}

function main() {
  drawBattleBosque();
  drawBattleCripta();
  drawBattleRuinas();
  drawBattleBoss();
}

main();
