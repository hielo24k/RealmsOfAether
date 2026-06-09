const playerSpriteAssets = {
  Humano: 'humano_guerrero',
  Eldari: 'eldari_hechicero',
  Ferrano: 'ferrano_guardian',
  Sylvan: 'sylvan_explorador',
  Drakari: 'drakari_sombrio',
};

const enemySpriteAssets = {
  'Slime Oscuro': 'slime_oscuro',
  'Lobo Sombras': 'lobo_sombras',
  'Centinela Piedra': 'centinela_piedra',
  'Esqueleto Guerrero': 'esqueleto_guerrero',
  'Espectro Vacio': 'espectro_vacio',
  'Arana Cristal': 'arana_cristal',
};

const backgroundKeys = {
  bosque: 'battle_bosque',
  boss: 'battle_boss',
  cripta: 'battle_cripta',
  aldea: 'battle_aldea',
};

const battleBackgroundMap = {
  bosque: ['Slime Oscuro', 'Lobo Sombras'],
  cripta: ['Esqueleto Guerrero', 'Espectro Vacio', 'Arana Cristal'],
  boss: ['Valdrek Corrompido', 'Voz del Vacio', 'Arxon Dragon'],
  aldea: ['Aldea'],
};

const bossSpriteAssets = {
  'Valdrek Corrompido': 'valdrek_corrompido',
  'Voz del Vacio': 'voz_del_vacio',
  'Arxon Dragon': 'arxon_dragon',
};

class BattleScene extends Phaser.Scene {
  constructor() {
    super('BattleScene');
    this.playerSpriteKey = null;
  }

  preload() {
    Object.values(playerSpriteAssets).forEach((key) => {
      this.load.image(key, `assets/sprites/players/${key}.png`);
    });
    Object.values(enemySpriteAssets).forEach((key) => {
      this.load.image(key, `assets/sprites/enemies/${key}.png`);
    });
    Object.values(bossSpriteAssets).forEach((key) => {
      this.load.image(key, `assets/sprites/bosses/${key}.png`);
    });
    this.load.image(backgroundKeys.bosque, 'assets/backgrounds/battle_bosque.png');
    this.load.image(backgroundKeys.boss, 'assets/backgrounds/battle_boss.png');
    this.load.image(backgroundKeys.cripta, 'assets/backgrounds/battle_cripta.png');
    this.load.image(backgroundKeys.aldea, 'assets/backgrounds/battle_aldea.png');
  }

  init(data) {
    this.player = data.playerData || data.player || window.realmsAether.state.player;
    this.battleZone = data.zone || 'aldea';
    this.enemyName = data.enemyName || data.enemyInfo?.name;
    this.playerSpriteKey = this.getRaceSpriteKey(this.player?.race);
    this.player.inventory = this.player.inventory || [];
    this.player.gold = this.player.gold || 0;
    this.player.exp = this.player.exp || 0;
    this.player.level = this.player.level || 1;
    this.player.maxHp = this.player.stats.VIT * 10;
    if (typeof this.player.currentHp !== 'number') {
      this.player.currentHp = this.player.maxHp;
    }
    this.enemyInfo = data.enemyInfo || null;
    this.returnScene = data.returnScene || 'WorldScene';
    this.returnData = data.returnData || {};
    this.enemy = this.createEnemy();
    this.enemySpriteKey = this.getEnemySpriteKey(this.enemy.name, this.enemy.boss);
    this.player.currentHp = Math.min(this.player.currentHp, this.player.maxHp);
    this.battleBackgroundKey = this.getBattleBackgroundKey(this.enemy.name, this.enemy.boss, this.battleZone);
    this.turn = 'player';
    this.log = [];
    this.actions = ['Atacar', 'Habilidad', 'Ítem', 'Huir'];
    this.actionIndex = 0;
    this.battleOver = false;
  }

  create() {
    this.createBackground();
    this.add.text(this.cameras.main.width / 2, 18, 'COMBATE', {
      fontFamily: 'Courier',
      fontSize: '20px',
      color: '#f8f4e3',
    }).setOrigin(0.5);

    this.add.rectangle(20, 40, this.cameras.main.width - 40, 120, 0x081018, 0.8).setOrigin(0, 0).setDepth(1);
    this.add.rectangle(20, 320, this.cameras.main.width - 40, 180, 0x081018, 0.8).setOrigin(0, 0).setDepth(1);

    this.playerText = this.add.text(32, 48, '', { fontFamily: 'Courier', fontSize: '14px', color: '#8bd1ff' }).setDepth(2);
    this.enemyText = this.add.text(292, 48, '', { fontFamily: 'Courier', fontSize: '14px', color: '#ff9f9f' }).setDepth(2);

    this.playerSprite = this.createVisualSprite(120, 200, this.playerSpriteKey, 96, 96, 0.5, 1, 0x4cc96b);
    this.enemySprite = this.createVisualSprite(this.cameras.main.width - 120, 120, this.enemySpriteKey, 96, 96, 0.5, 0, 0xe34f5b);

    this.playerBarBg = this.add.rectangle(32, 110, 190, 18, 0x1b2435).setOrigin(0, 0.5).setDepth(2);
    this.playerBar = this.add.rectangle(32, 110, 190, 18, 0x4cc96b).setOrigin(0, 0.5).setDepth(2);
    this.enemyBarBg = this.add.rectangle(this.cameras.main.width - 212, 110, 190, 18, 0x331c20).setOrigin(0, 0.5).setDepth(2);
    this.enemyBar = this.add.rectangle(this.cameras.main.width - 212, 110, 190, 18, 0xe34f5b).setOrigin(0, 0.5).setDepth(2);

    this.logText = this.add.text(32, 342, '', { fontFamily: 'Courier', fontSize: '14px', color: '#f8f4e3', wordWrap: { width: this.cameras.main.width - 64 } }).setDepth(2);
    this.actionTexts = this.actions.map((action, index) =>
      this.add.text(32, 380 + index * 28, '', { fontFamily: 'Courier', fontSize: '16px', color: '#888888' }).setDepth(2)
    );
    this.hintText = this.add.text(this.cameras.main.width / 2, 430, 'Usa ↑↓ para elegir, ENTER para ejecutar', { fontFamily: 'Courier', fontSize: '12px', color: '#8bd1ff' }).setOrigin(0.5).setDepth(2);

    this.input.keyboard.on('keydown-UP', () => this.moveAction(-1));
    this.input.keyboard.on('keydown-DOWN', () => this.moveAction(1));
    this.input.keyboard.on('keydown-ENTER', () => this.confirmAction());
    this.input.keyboard.on('keydown-R', () => {
      if (this.battleOver) {
        this.scene.start('TitleScene');
      }
    });

    this.updateDisplay();
    this.addLog(`Enfrentas a ${this.enemy.name}.`);
  }

  createEnemy() {
    if (this.enemyInfo) {
      return {
        name: this.enemyInfo.name,
        stats: { HP: this.enemyInfo.hp, DEF: this.enemyInfo.def, RES: this.enemyInfo.res, ATK: this.enemyInfo.atk },
        currentHp: this.enemyInfo.hp,
        maxHp: this.enemyInfo.hp,
        boss: this.enemyInfo.boss || false,
      };
    }
    return {
      name: 'Slime Oscuro',
      stats: { HP: 30, DEF: 2, RES: 1, ATK: 8 },
      currentHp: 30,
      maxHp: 30,
      boss: false,
    };
  }

  moveAction(direction) {
    if (this.battleOver || this.turn !== 'player') {
      return;
    }
    this.actionIndex = Phaser.Math.Wrap(this.actionIndex + direction, 0, this.actions.length);
    this.updateActionText();
  }

  confirmAction() {
    if (this.battleOver || this.turn !== 'player') {
      return;
    }
    const action = this.actions[this.actionIndex];
    if (action === 'Atacar') {
      this.playerAttack();
    } else if (action === 'Habilidad') {
      this.playerSpell();
    } else if (action === 'Ítem') {
      this.playerItem();
    } else if (action === 'Huir') {
      this.tryRun();
    }
  }

  playerAttack() {
    const damage = this.calculatePhysical(this.player.stats.STR, this.enemy.stats.DEF);
    this.enemy.currentHp = Math.max(this.enemy.currentHp - damage, 0);
    this.addLog(`Atacaste por ${damage} de daño.`);
    this.flashSprite(this.enemySprite);
    this.endPlayerTurn();
  }

  playerSpell() {
    const damage = this.calculateMagic(this.player.stats.INT, this.enemy.stats.RES, 5);
    this.enemy.currentHp = Math.max(this.enemy.currentHp - damage, 0);
    this.addLog(`Lanzaste un hechizo por ${damage} de daño.`);
    this.flashSprite(this.enemySprite);
    this.endPlayerTurn();
  }

  playerItem() {
    const potion = this.player.inventory.find((item) => item.effect === 'heal' && item.quantity > 0);
    if (!potion) {
      this.addLog('No tienes pociones.');
      return;
    }
    const heal = Math.min(potion.value, this.player.maxHp - this.player.currentHp);
    this.player.currentHp += heal;
    potion.quantity -= 1;
    this.addLog(`Usaste ${potion.name} y recuperaste ${heal} HP.`);
    if (potion.quantity <= 0) {
      this.player.inventory = this.player.inventory.filter((item) => item.quantity > 0);
    }
    this.flashSprite(this.playerSprite);
    this.endPlayerTurn();
  }

  tryRun() {
    const success = Phaser.Math.Between(0, 100) < 60;
    if (success) {
      this.addLog('Huiste del combate con éxito.');
      this.battleOver = true;
      this.hintText.setText('Presiona ENTER para volver.');
      this.input.keyboard.once('keydown-ENTER', () => {
        window.realmsAether.state.player = this.player;
        this.scene.start(this.returnScene, { player: this.player, ...this.returnData });
      });
      return;
    }
    this.addLog('No pudiste huir.');
    this.endPlayerTurn();
  }

  endPlayerTurn() {
    this.updateDisplay();
    if (this.isBattleOver()) {
      this.finishBattle();
      return;
    }
    this.turn = 'enemy';
    this.time.delayedCall(800, () => this.enemyTurn(), [], this);
  }

  enemyTurn() {
    if (this.isBattleOver()) {
      this.finishBattle();
      return;
    }
    const playerDef = this.player.stats.DEF ?? Math.floor(this.player.stats.VIT / 2);
    const damage = this.calculateEnemyDamage(this.enemy.stats.ATK, playerDef);
    this.player.currentHp = Math.max(this.player.currentHp - damage, 0);
    this.addLog(`${this.enemy.name} te ataca por ${damage} de daño.`);
    this.flashSprite(this.playerSprite);
    this.turn = 'player';
    this.updateDisplay();
    if (this.isBattleOver()) {
      this.finishBattle();
    }
  }

  calculatePhysical(str, def) {
    return Math.max(Math.floor(str * 2 - def), 1);
  }

  calculateMagic(intel, res, power) {
    return Math.max(Math.floor(intel * 2 + power - res), 1);
  }

  calculateEnemyDamage(atk, def) {
    return Math.max(atk - def, 1);
  }

  createVisualSprite(x, y, textureKey, width, height, originX, originY, color) {
    if (this.textures.exists(textureKey)) {
      return this.add.image(x, y, textureKey).setDisplaySize(width, height).setOrigin(originX, originY).setDepth(2);
    }
    const fallback = this.add.rectangle(x, y, width, height, color).setOrigin(originX, originY).setDepth(2);
    this.add.text(x, y, '?', { fontFamily: 'Courier', fontSize: '24px', color: '#f8f4e3' }).setOrigin(0.5).setDepth(3);
    return fallback;
  }

  updateDisplay() {
    this.playerText.setText([
      `Jugador: ${this.player.name}`,
      `HP ${this.player.currentHp} / ${this.player.maxHp}`,
      `STR ${this.player.stats.STR}  AGI ${this.player.stats.AGI}`,
    ]);
    this.enemyText.setText([
      `Enemigo: ${this.enemy.name}`,
      `HP ${this.enemy.currentHp} / ${this.enemy.maxHp}`,
      `DEF ${this.enemy.stats.DEF}  RES ${this.enemy.stats.RES}`,
    ]);
    this.playerBar.width = Math.max(1, (this.player.currentHp / this.player.maxHp) * 190);
    this.enemyBar.width = Math.max(1, (this.enemy.currentHp / this.enemy.maxHp) * 190);
    this.updateActionText();
    this.logText.setText(this.log.slice(-2).join('\n'));
  }

  updateActionText() {
    if (!this.actionTexts) {
      return;
    }
    this.actionTexts.forEach((text, index) => {
      const selected = index === this.actionIndex;
      text.setText(`${selected ? '▶ ' : '  '}${this.actions[index]}`);
      text.setColor(selected ? '#ffd700' : '#888888');
    });
  }

  flashSprite(sprite) {
    this.tweens.add({
      targets: sprite,
      duration: 100,
      repeat: 0,
      yoyo: true,
      onStart: () => {
        if (sprite.setTint) {
          sprite.setTint(0xff0000);
        } else if (sprite.setFillStyle) {
          sprite.setFillStyle(0xff0000);
        }
      },
      onComplete: () => {
        if (sprite.clearTint) {
          sprite.clearTint();
        }
        this.updateDisplay();
      },
    });
  }

  isBattleOver() {
    return this.player.currentHp <= 0 || this.enemy.currentHp <= 0;
  }

  finishBattle() {
    this.battleOver = true;
    if (this.player.currentHp <= 0) {
      this.addLog('Has sido derrotado. Pantalla Game Over.');
      this.hintText.setText('Presiona R para reiniciar');
      return;
    }
    const expGain = this.enemy.boss ? 150 : 50;
    this.player.exp += expGain;
    this.addLog(`¡Victoria! +${expGain} EXP`);
    this.checkLevelUp();
    this.hintText.setText('Regresando en 2 segundos...');
    this.time.delayedCall(2000, () => {
      window.realmsAether.state.player = this.player;
      if (this.returnScene === 'DungeonScene' && this.enemy.boss) {
        this.scene.start('DungeonScene', this.returnData);
      } else {
        this.scene.start(this.returnScene, { player: this.player, ...this.returnData });
      }
    }, [], this);
  }

  checkLevelUp() {
    while (this.player.exp >= this.player.level * 100) {
      const needed = this.player.level * 100;
      this.player.exp -= needed;
      this.player.level += 1;
      this.player.stats.STR += 2;
      this.player.stats.AGI += 2;
      this.player.stats.VIT += 2;
      this.player.stats.INT += 2;
      this.player.stats.SPI += 2;
      this.player.stats.LUK += 1;
      this.player.maxHp = this.player.stats.VIT * 10;
      this.player.currentHp = this.player.maxHp;
      this.addLog(`¡Subiste al nivel ${this.player.level}!`);
    }
  }

  addLog(text) {
    this.log.push(text);
    if (this.log.length > 12) {
      this.log.shift();
    }
  }

  getRaceSpriteKey(raceName) {
    return playerSpriteAssets[raceName] || playerSpriteAssets.Humano;
  }

  getEnemySpriteKey(enemyName, boss = false) {
    if (boss) {
      return bossSpriteAssets[enemyName] || bossSpriteAssets['Valdrek Corrompido'];
    }
    return enemySpriteAssets[enemyName] || enemySpriteAssets['Slime Oscuro'];
  }

  getBattleBackgroundKey(enemyName, boss = false, zone = 'aldea') {
    if (zone === 'bosque') {
      return backgroundKeys.bosque;
    }
    if (zone === 'cripta') {
      return backgroundKeys.cripta;
    }
    if (zone === 'boss' || boss || ['Valdrek Corrompido', 'Voz del Vacio', 'Arxon Dragon'].includes(enemyName)) {
      return backgroundKeys.boss;
    }
    if (['Slime Oscuro', 'Lobo Sombras'].includes(enemyName)) {
      return backgroundKeys.bosque;
    }
    if (['Esqueleto Guerrero', 'Espectro Vacio', 'Arana Cristal'].includes(enemyName)) {
      return backgroundKeys.cripta;
    }
    return backgroundKeys.aldea;
  }

  createBackground() {
    const key = this.battleBackgroundKey || backgroundKeys.bosque;
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;
    if (this.textures.exists(key)) {
      this.add.image(width / 2, height / 2, key)
        .setDisplaySize(width, height)
        .setOrigin(0.5)
        .setDepth(0);
    } else {
      this.add.rectangle(width / 2, height / 2, width, height, 0x1f2940).setDepth(0);
    }

    const vignette = this.add.graphics();
    vignette.fillStyle(0x000000, 0.35);
    vignette.fillRect(0, 0, width, 40);
    vignette.fillRect(0, height - 40, width, 40);
    vignette.fillRect(0, 0, 40, height);
    vignette.fillRect(width - 40, 0, 40, height);
    vignette.setDepth(1);
  }
}
