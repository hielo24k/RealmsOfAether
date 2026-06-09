const tileSize = 48;
const floorMaps = [
  [
    [9,9,9,9,9,9,9,9,9,9],
    [9,10,10,10,10,10,10,10,60,9],
    [9,10,9,9,10,9,10,9,10,9],
    [9,10,60,10,10,10,10,60,10,9],
    [9,10,10,10,10,10,10,10,63,9],
    [9,9,9,9,9,9,9,9,9,9],
  ],
  [
    [9,9,9,9,9,9,9,9,9,9],
    [9,10,10,10,10,61,10,10,10,9],
    [9,10,9,10,9,9,10,9,10,9],
    [9,10,61,10,10,61,10,10,10,9],
    [9,10,10,10,62,10,10,10,10,9],
    [9,9,9,9,9,9,9,9,9,9],
  ],
  [
    [9,9,9,9,9,9,9,9,9,9],
    [9,10,10,61,10,10,10,10,10,9],
    [9,10,9,10,9,9,10,9,10,9],
    [9,10,10,10,10,10,10,10,10,9],
    [9,10,10,10,10,10,10,10,63,9],
    [9,9,9,9,9,9,9,9,9,9],
  ],
];

const dungeonCollisionTiles = [9, 62];
const enemies = [
  { name: 'Slime Críptico', hp: 24, def: 3, res: 1, atk: 6 },
  { name: 'Terror Subterráneo', hp: 28, def: 4, res: 2, atk: 7 },
];

class DungeonScene extends Phaser.Scene {
  constructor() {
    super('DungeonScene');
    this.playerSpeed = 90;
    this.dialogOpen = false;
    this.paused = false;
  }

  preload() {
    this.load.spritesheet('tiles', 'assets/tilesets/Tilesets.jpg', {
      frameWidth: 128,
      frameHeight: 128,
    });
  }

  init(data) {
    this.player = data.player || window.realmsAether.state.player;
    this.floorIndex = window.realmsAether.state.dungeonFloor || 1;
    if (data.newDungeon) {
      this.floorIndex = 1;
      window.realmsAether.state.dungeonFloor = 1;
    }
  }

  create() {
    this.drawFloor();
    this.createPlayer();
    this.createHud();
    this.createControls();
    this.add.text(240, 10, `Cripta de Aethos - Piso ${this.floorIndex}`, { fontFamily: 'Courier', fontSize: '14px', color: '#f8f4e3' }).setOrigin(0.5, 0);
    this.addLog('Explora la cripta y busca el jefe final.');
  }

  drawFloor() {
    const map = floorMaps[this.floorIndex - 1];
    this.mapTiles = [];
    this.colliders = [];
    this.eventZones = [];
    map.forEach((row, rowIndex) => {
      row.forEach((tile, colIndex) => {
        const x = colIndex * tileSize + tileSize / 2;
        const y = rowIndex * tileSize + tileSize / 2;
        const tileSprite = this.add.image(x, y, 'tiles', tile).setDisplaySize(48, 48).setOrigin(0.5);
        this.mapTiles.push(tileSprite);
        if (dungeonCollisionTiles.includes(tile)) {
          this.colliders.push(new Phaser.Geom.Rectangle(colIndex * tileSize, rowIndex * tileSize, tileSize, tileSize));
        }
        if (tile === 60) {
          this.eventZones.push({ type: 'stairs', rect: new Phaser.Geom.Rectangle(colIndex * tileSize, rowIndex * tileSize, tileSize, tileSize) });
        }
        if (tile === 61) {
          this.eventZones.push({ type: 'encounter', rect: new Phaser.Geom.Rectangle(colIndex * tileSize, rowIndex * tileSize, tileSize, tileSize) });
        }
        if (tile === 63) {
          this.eventZones.push({ type: 'boss', rect: new Phaser.Geom.Rectangle(colIndex * tileSize, rowIndex * tileSize, tileSize, tileSize) });
        }
      });
    });
  }

  createPlayer() {
    const start = { x: 240, y: 240 };
    if (!this.player.position || !this.player.position.dungeon) {
      this.player.position = { dungeon: { x: start.x, y: start.y } };
    }
    this.playerSprite = this.add.rectangle(this.player.position.dungeon.x, this.player.position.dungeon.y, 20, 20, 0x7cb6ff).setOrigin(0.5);
  }

  createHud() {
    this.statusText = this.add.text(10, 292, '', { fontFamily: 'Courier', fontSize: '12px', color: '#f8f4e3' });
    this.logText = this.add.text(10, 308, '', { fontFamily: 'Courier', fontSize: '12px', color: '#c4ffc4', wordWrap: { width: 460 } });
  }

  createControls() {
    this.cursors = this.input.keyboard.createCursorKeys();
    this.input.keyboard.on('keydown-ESC', () => {
      window.realmsAether.state.player = this.player;
      this.scene.start('WorldScene', { player: this.player });
    });
  }

  update(time, dt) {
    if (this.paused || this.dialogOpen) {
      return;
    }
    const moveDelta = (dt / 1000) * this.playerSpeed;
    let dx = 0;
    let dy = 0;
    if (this.cursors.left.isDown) dx = -moveDelta;
    if (this.cursors.right.isDown) dx = moveDelta;
    if (this.cursors.up.isDown) dy = -moveDelta;
    if (this.cursors.down.isDown) dy = moveDelta;
    if (dx !== 0 || dy !== 0) {
      this.movePlayer(dx, dy);
    }
    this.updateHud();
  }

  movePlayer(dx, dy) {
    const nextX = Phaser.Math.Clamp(this.player.position.dungeon.x + dx, 24, 456);
    const nextY = Phaser.Math.Clamp(this.player.position.dungeon.y + dy, 24, 264);
    const candidate = new Phaser.Geom.Rectangle(nextX - 10, nextY - 10, 20, 20);
    if (this.colliders.some((block) => Phaser.Geom.Rectangle.Overlaps(candidate, block))) {
      return;
    }
    this.player.position.dungeon.x = nextX;
    this.player.position.dungeon.y = nextY;
    this.playerSprite.setPosition(nextX, nextY);
    this.checkEvents();
  }

  checkEvents() {
    const playerRect = new Phaser.Geom.Rectangle(this.player.position.dungeon.x - 10, this.player.position.dungeon.y - 10, 20, 20);
    const zone = this.eventZones.find((entry) => Phaser.Geom.Rectangle.Overlaps(playerRect, entry.rect));
    if (!zone) {
      return;
    }
    if (zone.type === 'stairs') {
      this.advanceFloor();
    } else if (zone.type === 'encounter') {
      this.startEncounter();
    } else if (zone.type === 'boss') {
      this.startBoss();
    }
  }

  advanceFloor() {
    if (this.floorIndex < 3) {
      this.floorIndex += 1;
      window.realmsAether.state.dungeonFloor = this.floorIndex;
      this.player.position.dungeon = { x: 240, y: 240 };
      this.mapGraphics.destroy();
      this.drawFloor();
      this.playerSprite.setPosition(240, 240);
      this.addLog(`Has avanzado al piso ${this.floorIndex}.`);
    }
  }

  startEncounter() {
    const enemy = Phaser.Utils.Array.GetRandom(enemies);
    window.realmsAether.state.player = this.player;
    this.scene.start('BattleScene', {
      playerData: this.player,
      enemyInfo: enemy,
      enemyName: enemy.name,
      zone: 'cripta',
      returnScene: 'DungeonScene',
      returnData: { floorIndex: this.floorIndex },
    });
  }

  startBoss() {
    const boss = { name: 'Guardia del Núcleo', hp: 60, def: 8, res: 4, atk: 12, boss: true };
    window.realmsAether.state.player = this.player;
    this.scene.start('BattleScene', {
      playerData: this.player,
      enemyInfo: boss,
      enemyName: boss.name,
      zone: 'boss',
      returnScene: 'DungeonScene',
      returnData: { floorIndex: this.floorIndex },
    });
  }

  updateHud() {
    const fragments = window.realmsAether.state.story?.fragments ?? 0;
    this.statusText.setText(`Piso ${this.floorIndex}  Fragmentos ${fragments}/7  HP ${this.player.currentHp}/${this.player.maxHp}  ORO ${this.player.gold}`);
    this.logText.setText(this.recentLogs || 'Entra en zonas oscuras para vencer enemigos.');
  }

  addLog(message) {
    this.recentLogs = message;
  }
}
