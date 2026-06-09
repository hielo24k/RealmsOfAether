class TitleScene extends Phaser.Scene {
  constructor() {
    super('TitleScene');
  }

  create() {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;
    this.savedData = this.loadSave();
    this.stars = this.createStarfield(80, width, height);
    this.starGraphics = this.add.graphics().setDepth(-1);
    this.createBackground(width, height);
    this.createLogo(width, height);
    this.createDecorations(width, height);
    this.createMenu(width, height);
    this.createCredits(width, height);
    this.blinkTimer = 0;
    this.titleFloatTimer = 0;

    this.input.keyboard.on('keydown-ENTER', () => {
      this.scene.start('CharacterScene');
    });
    this.input.keyboard.on('keydown-C', () => {
      if (this.savedData) {
        window.realmsAether.state.player = this.savedData;
        this.scene.start('WorldScene', { player: this.savedData });
      }
    });
  }

  createBackground(width, height) {
    const gradient = this.add.graphics();
    gradient.fillGradientStyle(0x0a0015, 0x0a0015, 0x1a0030, 0x1a0030, 1);
    gradient.fillRect(0, 0, width, height);
    gradient.setDepth(-2);
  }

  createLogo(width, height) {
    const centerX = width / 2;
    const logoY = height * 0.35;

    this.titleText = this.add.text(centerX, logoY, 'REALMS OF AETHER', {
      fontFamily: 'Courier',
      fontSize: '64px',
      fontStyle: 'bold',
      color: '#FFD700',
      stroke: '#b8860b',
      strokeThickness: 4,
      shadow: {
        offsetX: 0,
        offsetY: 0,
        color: '#6600CC',
        blur: 18,
        fill: true,
      },
      align: 'center',
    }).setOrigin(0.5);

    this.subtitleText = this.add.text(centerX, logoY + 60, 'El continente de Aetheria aguarda...', {
      fontFamily: 'Courier',
      fontSize: '18px',
      color: '#a88cdc',
      align: 'center',
    }).setOrigin(0.5);
  }

  createDecorations(width, height) {
    const centerX = width / 2;
    const lineOffset = height * 0.28;
    const lineWidth = 480;
    const lineColor = 0xffd700;

    this.add.rectangle(centerX, lineOffset, lineWidth, 4, lineColor).setOrigin(0.5, 0.5);
    this.add.rectangle(centerX, lineOffset + 80, lineWidth, 4, lineColor).setOrigin(0.5, 0.5);
    this.createCrystal(centerX - 320, lineOffset, 1.1);
    this.createCrystal(centerX + 320, lineOffset, 1.1);
  }

  createMenu(width, height) {
    const centerX = width / 2;
    const menuY = height * 0.7;

    this.newGameText = this.add.text(centerX, menuY, '▶  NUEVA PARTIDA', {
      fontFamily: 'Courier',
      fontSize: '22px',
      color: '#FFD700',
      shadow: {
        offsetX: 0,
        offsetY: 0,
        color: '#6600CC',
        blur: 10,
        fill: true,
      },
      align: 'center',
    }).setOrigin(0.5);

    const continueLabel = this.savedData ? '    CONTINUAR   ' : '';
    this.continueText = this.add.text(centerX, menuY + 44, continueLabel, {
      fontFamily: 'Courier',
      fontSize: '18px',
      color: '#e0d1ff',
      align: 'center',
    }).setOrigin(0.5);
  }

  createCredits(width, height) {
    this.add.text(width / 2, height - 24, 'Un RPG de H24K · 2026', {
      fontFamily: 'Courier',
      fontSize: '12px',
      color: '#555555',
      align: 'center',
    }).setOrigin(0.5);
  }

  createCrystal(x, y, scale = 1) {
    const crystal = this.add.graphics();
    crystal.fillStyle(0x7a33c4, 0.9);
    crystal.lineStyle(2, 0xce90ff, 0.9);
    const size = 24 * scale;
    crystal.beginPath();
    crystal.moveTo(x, y - size);
    crystal.lineTo(x + size * 0.6, y);
    crystal.lineTo(x, y + size);
    crystal.lineTo(x - size * 0.6, y);
    crystal.closePath();
    crystal.fillPath();
    crystal.strokePath();
    crystal.setDepth(1);

    this.tweens.add({
      targets: crystal,
      scale: 1.08,
      ease: 'Sine.easeInOut',
      duration: 1200,
      yoyo: true,
      repeat: -1,
    });
  }

  createStarfield(count, width, height) {
    return Array.from({ length: count }, () => ({
      x: Phaser.Math.Between(0, width),
      y: Phaser.Math.Between(0, height),
      speed: Phaser.Math.FloatBetween(10, 40),
      size: Phaser.Math.Between(1, 3),
      alpha: Phaser.Math.FloatBetween(0.2, 1),
      blinkRate: Phaser.Math.FloatBetween(200, 800),
      blinkTimer: Phaser.Math.FloatBetween(0, 800),
    }));
  }

  update(time, delta) {
    this.updateStars(delta);
    this.blinkTimer += delta;
    if (this.blinkTimer > 600) {
      this.newGameText.setVisible(!this.newGameText.visible);
      this.blinkTimer = 0;
    }

    this.titleFloatTimer += delta;
    const floatOffset = Math.sin(this.titleFloatTimer / 550) * 3;
    this.titleText.setY(this.cameras.main.height * 0.35 + floatOffset);
    this.subtitleText.setY(this.cameras.main.height * 0.35 + 60 + floatOffset);
  }

  updateStars(delta) {
    this.starGraphics.clear();
    this.stars.forEach((star) => {
      star.y += star.speed * (delta / 1000);
      star.blinkTimer += delta;
      if (star.blinkTimer > star.blinkRate) {
        star.alpha = Phaser.Math.FloatBetween(0.2, 1);
        star.blinkTimer = 0;
      }
      if (star.y > this.cameras.main.height) {
        star.y = 0;
        star.x = Phaser.Math.Between(0, this.cameras.main.width);
      }
      this.starGraphics.fillStyle(0xffffff, star.alpha);
      this.starGraphics.fillRect(star.x, star.y, star.size, star.size);
    });
  }

  loadSave() {
    const raw = localStorage.getItem('playerData');
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw);
    } catch (error) {
      return null;
    }
  }
}
