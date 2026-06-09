const races = [
  { name: 'Humano' },
  { name: 'Eldari' },
  { name: 'Ferrano' },
  { name: 'Sylvan' },
  { name: 'Drakari' },
];

const classes = [
  { name: 'Guerrero', base: { STR: 15, AGI: 10, VIT: 14, INT: 6, SPI: 6, LUK: 8 } },
  { name: 'Guardián', base: { STR: 12, AGI: 8, VIT: 18, INT: 5, SPI: 8, LUK: 6 } },
  { name: 'Explorador', base: { STR: 10, AGI: 16, VIT: 10, INT: 8, SPI: 7, LUK: 12 } },
  { name: 'Hechicero', base: { STR: 6, AGI: 10, VIT: 8, INT: 18, SPI: 12, LUK: 8 } },
  { name: 'Místico', base: { STR: 6, AGI: 8, VIT: 10, INT: 12, SPI: 18, LUK: 9 } },
  { name: 'Sombrío', base: { STR: 12, AGI: 18, VIT: 8, INT: 8, SPI: 6, LUK: 14 } },
];

const raceSpriteKeys = {
  Humano: 'humano',
  Eldari: 'eldari',
  Ferrano: 'ferrano',
  Sylvan: 'sylvan',
  Drakari: 'drakari',
};

const raceSpriteFiles = {
  Humano: 'humano_guerrero.png',
  Eldari: 'eldari_hechicero.png',
  Ferrano: 'ferrano_guardian.png',
  Sylvan: 'sylvan_explorador.png',
  Drakari: 'drakari_sombrio.png',
};

const classOrderByRace = {
  Humano: ['Guerrero', 'Guardián', 'Explorador', 'Hechicero', 'Místico', 'Sombrío'],
  Eldari: ['Hechicero', 'Místico', 'Explorador', 'Guerrero', 'Guardián', 'Sombrío'],
  Ferrano: ['Guardián', 'Guerrero', 'Hechicero', 'Místico', 'Explorador', 'Sombrío'],
  Sylvan: ['Explorador', 'Sombrío', 'Guerrero', 'Hechicero', 'Místico', 'Guardián'],
  Drakari: ['Sombrío', 'Guerrero', 'Hechicero', 'Explorador', 'Guardián', 'Místico'],
};

class CharacterScene extends Phaser.Scene {
  constructor() {
    super('CharacterScene');
    this.raceIndex = 0;
    this.classIndex = 0;
    this.focusIndex = 0;
    this.races = races.map((r) => r.name);
    this.classes = this.getClassesForRace(this.races[this.raceIndex]);
    this.selectedRace = this.raceIndex;
    this.selectedClass = this.classIndex;
  }

  preload() {
    Object.entries(raceSpriteKeys).forEach(([race, key]) => {
      const file = raceSpriteFiles[race];
      this.load.image(key, `assets/sprites/players/${file}`);
    });
  }

  create() {
    this.cameras.main.setBackgroundColor('#081018');
    this.add.rectangle(400, 300, 780, 560, 0x101020).setStrokeStyle(2, 0x8bd1ff);
    this.add.text(400, 38, 'CREACIÓN DE PERSONAJE', { fontFamily: 'Courier', fontSize: '22px', color: '#f8f4e3' }).setOrigin(0.5);

    this.leftPanel = this.add.rectangle(140, 300, 240, 500, 0x081218).setStrokeStyle(2, 0x5fa4ff);
    this.centerPanel = this.add.rectangle(400, 300, 240, 500, 0x1a0a2e).setStrokeStyle(2, 0x8bd1ff);
    this.rightPanel = this.add.rectangle(660, 300, 240, 500, 0x081218).setStrokeStyle(2, 0x5fa4ff);

    this.add.text(140, 80, 'RAZA', { fontFamily: 'Courier', fontSize: '16px', color: '#8bd1ff' }).setOrigin(0.5);
    this.add.text(400, 80, 'VISTA', { fontFamily: 'Courier', fontSize: '16px', color: '#f8f4e3' }).setOrigin(0.5);
    this.add.text(660, 80, 'CLASE', { fontFamily: 'Courier', fontSize: '16px', color: '#ffa178' }).setOrigin(0.5);

    this.raceTexts = races.map((race, index) => this.add.text(60, 130 + index * 42, race.name, { fontFamily: 'Courier', fontSize: '13px', color: '#c4ffc4' }));
    this.classTexts = Array.from({ length: 6 }, (_, index) => this.add.text(560, 130 + index * 36, '', { fontFamily: 'Courier', fontSize: '13px', color: '#c4ffc4' }));

    this.centerBackground = this.add.rectangle(400, 220, 150, 150, 0x1a0a2e).setStrokeStyle(2, 0x3f76ff);
    this.previewSprite = this.add.image(400, 220, 'humano').setDisplaySize(150, 150).setOrigin(0.5);
    this.previewFallback = this.add.container(400, 220).setVisible(false);
    const fallbackRect = this.add.rectangle(0, 0, 150, 150, 0x3a4d6a);
    const fallbackText = this.add.text(0, 0, 'H', { fontFamily: 'Courier', fontSize: '64px', color: '#ffffff' }).setOrigin(0.5);
    this.previewFallback.add([fallbackRect, fallbackText]);

    this.previewLabel = this.add.text(400, 390, '', { fontFamily: 'Courier', fontSize: '14px', color: '#ffd86e' }).setOrigin(0.5);
    this.attributeText = this.add.text(560, 420, '', { fontFamily: 'Courier', fontSize: '11px', color: '#b8d8ff', wordWrap: { width: 220 } }).setOrigin(0, 0);
    this.confirmText = this.add.text(400, 586, 'Usa ↑↓ para seleccionar, ←→ para cambiar sección, ENTER para crear', { fontFamily: 'Courier', fontSize: '12px', color: '#c4ffc4' }).setOrigin(0.5);

    this.input.keyboard.on('keydown-LEFT', () => this.changeFocus(-1));
    this.input.keyboard.on('keydown-RIGHT', () => this.changeFocus(1));
    this.input.keyboard.on('keydown-UP', () => this.changeSelection(-1));
    this.input.keyboard.on('keydown-DOWN', () => this.changeSelection(1));
    this.input.keyboard.on('keydown-ENTER', () => this.confirmCharacter());

    this.updateDisplay();
  }

  changeFocus(direction) {
    this.focusIndex = Phaser.Math.Wrap(this.focusIndex + direction, 0, 2);
    this.updateDisplay();
  }

  changeSelection(direction) {
    if (this.focusIndex === 0) {
      this.raceIndex = Phaser.Math.Wrap(this.raceIndex + direction, 0, races.length);
      this.classIndex = 0;
    } else {
      const available = this.getClassesForRace(races[this.raceIndex].name);
      this.classIndex = Phaser.Math.Wrap(this.classIndex + direction, 0, available.length);
    }
    this.updateDisplay();
  }

  updateDisplay() {
    const race = races[this.raceIndex];
    const availableClassNames = this.getClassesForRace(race.name);
    const selectedClassName = availableClassNames[this.classIndex];
    const klass = classes.find((c) => c.name === selectedClassName);
    const stats = klass ? klass.base : { STR: 10, AGI: 10, VIT: 10, INT: 10, SPI: 10, LUK: 10 };

    this.raceTexts.forEach((text, index) => {
      const selected = index === this.raceIndex;
      text.setText(`${selected ? '▶ ' : '  '}${races[index].name}`);
      text.setColor(selected ? '#ffd86e' : '#c4ffc4');
      text.setStyle({ fontSize: '13px' });
    });

    this.classes = availableClassNames;
    this.selectedRace = this.raceIndex;
    this.selectedClass = this.classIndex;

    this.classTexts.forEach((text, index) => {
      const className = availableClassNames[index] || '';
      const selected = index === this.classIndex;
      text.setText(`${selected ? '▶ ' : '  '}${className}`);
      text.setColor(selected ? '#ffd86e' : '#c4ffc4');
      text.setStyle({ fontSize: '13px' });
    });

    this.leftPanel.setStrokeStyle(2, this.focusIndex === 0 ? 0xffd86e : 0x5fa4ff);
    this.rightPanel.setStrokeStyle(2, this.focusIndex === 1 ? 0xffd86e : 0x5fa4ff);

    this.previewLabel.setText(`Raza: ${race.name}`);
    this.updatePreviewSprite(race.name);
    this.attributeText.setText(
      `Clase seleccionada: ${selectedClassName}\n\n` +
      `STR ${stats.STR}   AGI ${stats.AGI}\n` +
      `VIT ${stats.VIT}   INT ${stats.INT}\n` +
      `SPI ${stats.SPI}   LUK ${stats.LUK}`
    );
  }

  updatePreviewSprite(raceName) {
    const key = this.getRaceSpriteKey(raceName);
    if (this.textures.exists(key)) {
      this.previewSprite.setTexture(key);
      this.previewSprite.setVisible(true);
      this.previewFallback.setVisible(false);
    } else {
      this.previewSprite.setVisible(false);
      const fallbackText = this.previewFallback.getAt(1);
      if (fallbackText) {
        fallbackText.setText(raceName.charAt(0));
      }
      this.previewFallback.setVisible(true);
    }
  }

  getRaceSpriteKey(raceName) {
    return raceSpriteKeys[raceName] || 'humano';
  }

  getClassesForRace(raceName) {
    return classOrderByRace[raceName] || ['Guerrero', 'Guardián', 'Explorador', 'Hechicero', 'Místico', 'Sombrío'];
  }

  computeStats() {
    const raceName = races[this.raceIndex].name;
    const availableClassNames = this.getClassesForRace(raceName);
    const selectedClassName = availableClassNames[this.classIndex];
    const klass = classes.find((c) => c.name === selectedClassName);
    return klass ? klass.base : { STR: 10, AGI: 10, VIT: 10, INT: 10, SPI: 10, LUK: 10 };
  }

  getClassStats(className) {
    const klass = classes.find((c) => c.name === className);
    return klass ? klass.base : { STR: 10, AGI: 10, VIT: 10, INT: 10, SPI: 10, LUK: 10 };
  }

  confirmCharacter() {
    // Al confirmar personaje con ENTER:
    const playerData = {
      name: 'Aventurero',
      race: this.races[this.selectedRace],
      class: this.classes[this.selectedClass],
      stats: this.getClassStats(this.classes[this.selectedClass]),
      level: 1,
      exp: 0,
      currentHp: null,
      maxHp: null
    };
    // Calcular HP máximo
    playerData.maxHp = playerData.stats.VIT * 10;
    playerData.currentHp = playerData.maxHp;
    
    // Guardar en localStorage
    localStorage.setItem('playerData', JSON.stringify(playerData));
    
    // Transición a WorldScene
    console.log('Iniciando WorldScene con:', playerData);
    this.scene.start('WorldScene');
  }
}
