const races = ['Humano', 'Eldari', 'Ferrano', 'Sylvan', 'Drakari'];
const classes = ['Guerrero', 'Guardián', 'Explorador', 'Hechicero', 'Místico', 'Sombrío'];

class SelectScene extends Phaser.Scene {
  constructor() {
    super('SelectScene');
    this.selection = {
      race: 0,
      klass: 0,
    };
  }

  create() {
    this.add.text(480, 60, 'Selecciona raza y clase', {
      fontFamily: 'Courier',
      fontSize: '28px',
      color: '#f8f4e3',
    }).setOrigin(0.5);

    this.raceText = this.add.text(480, 160, '', {
      fontFamily: 'Courier',
      fontSize: '24px',
      color: '#8bd1ff',
      align: 'center',
    }).setOrigin(0.5);

    this.classText = this.add.text(480, 280, '', {
      fontFamily: 'Courier',
      fontSize: '24px',
      color: '#ffa178',
      align: 'center',
    }).setOrigin(0.5);

    this.updateSelectionText();

    this.add.text(480, 380, 'Usa ← → para cambiar la raza', {
      fontFamily: 'Courier',
      fontSize: '18px',
      color: '#c4ffc4',
    }).setOrigin(0.5);
    this.add.text(480, 420, 'Usa ↑ ↓ para cambiar la clase', {
      fontFamily: 'Courier',
      fontSize: '18px',
      color: '#c4ffc4',
    }).setOrigin(0.5);
    this.add.text(480, 460, 'Presiona ENTER para continuar', {
      fontFamily: 'Courier',
      fontSize: '18px',
      color: '#f8f4e3',
    }).setOrigin(0.5);

    this.input.keyboard.on('keydown-LEFT', () => this.selectRace(-1));
    this.input.keyboard.on('keydown-RIGHT', () => this.selectRace(1));
    this.input.keyboard.on('keydown-UP', () => this.selectClass(-1));
    this.input.keyboard.on('keydown-DOWN', () => this.selectClass(1));
    this.input.keyboard.once('keydown-ENTER', () => {
      this.scene.start('BattleScene', { player: this.createPlayer() });
    });
  }

  selectRace(direction) {
    this.selection.race = Phaser.Math.Wrap(this.selection.race + direction, 0, races.length);
    this.updateSelectionText();
  }

  selectClass(direction) {
    this.selection.klass = Phaser.Math.Wrap(this.selection.klass + direction, 0, classes.length);
    this.updateSelectionText();
  }

  updateSelectionText() {
    this.raceText.setText(`Raza: ${races[this.selection.race]}`);
    this.classText.setText(`Clase: ${classes[this.selection.klass]}`);
  }

  createPlayer() {
    const base = {
      Humano: { STR: 6, AGI: 6, VIT: 6, INT: 6, SPI: 6, LUK: 6 },
      Eldari: { STR: 5, AGI: 7, VIT: 5, INT: 8, SPI: 7, LUK: 6 },
      Ferrano: { STR: 8, AGI: 6, VIT: 7, INT: 4, SPI: 5, LUK: 5 },
      Sylvan: { STR: 5, AGI: 8, VIT: 5, INT: 6, SPI: 7, LUK: 7 },
      Drakari: { STR: 7, AGI: 5, VIT: 8, INT: 5, SPI: 6, LUK: 5 },
    };

    const klass = {
      Guerrero: { STR: 8, AGI: 6, VIT: 8, INT: 4, SPI: 5, LUK: 5 },
      Guardián: { STR: 7, AGI: 5, VIT: 9, INT: 4, SPI: 6, LUK: 5 },
      Explorador: { STR: 6, AGI: 9, VIT: 6, INT: 5, SPI: 5, LUK: 6 },
      Hechicero: { STR: 4, AGI: 6, VIT: 5, INT: 9, SPI: 8, LUK: 6 },
      Místico: { STR: 5, AGI: 5, VIT: 6, INT: 7, SPI: 9, LUK: 6 },
      Sombrío: { STR: 6, AGI: 7, VIT: 5, INT: 6, SPI: 6, LUK: 8 },
    };

    const raceName = races[this.selection.race];
    const className = classes[this.selection.klass];
    const raceStats = base[raceName];
    const classStats = klass[className];

    return {
      name: `${raceName} ${className}`,
      race: raceName,
      klass: className,
      stats: {
        STR: raceStats.STR + classStats.STR - 6,
        AGI: raceStats.AGI + classStats.AGI - 6,
        VIT: raceStats.VIT + classStats.VIT - 6,
        INT: raceStats.INT + classStats.INT - 6,
        SPI: raceStats.SPI + classStats.SPI - 6,
        LUK: raceStats.LUK + classStats.LUK - 6,
      },
      inventory: [
        { name: 'Poción menor', effect: 'heal', value: 25, quantity: 2 },
        { name: 'Pergamino de éter', effect: 'heal', value: 40, quantity: 1 },
      ],
    };
  }
}
