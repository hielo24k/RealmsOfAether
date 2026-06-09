const config = {
  type: Phaser.AUTO,
  width: 960,
  height: 640,
  parent: 'game-container',
  physics: { default: 'arcade', arcade: { debug: false } },
  scene: [TitleScene, CharacterScene, WorldScene, DungeonScene, BattleScene, ShopScene],
};

new Phaser.Game(config);
