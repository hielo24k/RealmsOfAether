class WorldScene extends Phaser.Scene {
  constructor() { super('WorldScene'); }

  preload() {
    const razas = ['humano','eldari','ferrano','sylvan','drakari'];
    razas.forEach(r => {
      this.load.image(r, `assets/sprites/players/${r}_${
        r==='humano'?'guerrero':r==='eldari'?'hechicero':
        r==='ferrano'?'guardian':r==='sylvan'?'explorador':'sombrio'
      }.png`);
    });
  }

  create() {
    console.log('WorldScene iniciada correctamente');
    const W = 1920, H = 1280, T = 48;
    const g = this.add.graphics();

    // Pasto
    g.fillStyle(0x2d5a1b); g.fillRect(0, 0, W, H);

    // Caminos principales
    g.fillStyle(0x8B6914);
    g.fillRect(W / 4 - T / 2, 0, T, H);
    g.fillRect(W / 2 - T / 2, 0, T, H);
    g.fillRect((W * 3) / 4 - T / 2, 0, T, H);
    g.fillRect(0, H / 3 - T / 2, W, T);
    g.fillRect(0, (H * 2) / 3 - T / 2, W, T);

    // Caminos secundarios
    g.fillRect(T * 2, H / 2 - T / 2, T * 4, T);
    g.fillRect(W - T * 6, H / 2 - T / 2, T * 4, T);
    g.fillRect(W / 2 - T * 6, T * 2, T * 12, T);

    // Lagos y charcos
    g.fillStyle(0x1a5276);
    g.fillRect(T * 3, T * 4, T * 8, T * 10);
    g.fillCircle((W * 3) / 4, T * 5, T * 4);
    g.fillCircle(W / 4, (H * 3) / 4, T * 3);

    // Casas y edificios
    g.fillStyle(0x5D4037);
    [[T * 3, T * 3], [T * 3, H / 3 + T], [T * 3, (H * 2) / 3 - T * 2],
     [W / 2 - T * 4, T * 3], [W / 2 - T * 4, H / 3 + T], [W / 2 - T * 4, (H * 2) / 3 - T * 2],
     [W - T * 7, T * 3], [W - T * 7, H / 3 + T], [W - T * 7, (H * 2) / 3 - T * 2],
     [W / 2 - T * 2, H / 2 - T * 3], [W / 4 - T, H / 2 - T * 4], [W * 3 / 4 - T, H / 2 - T * 4]]
      .forEach(([x, y]) => { g.fillRect(x, y, T * 3, T * 2); });

    // Árboles dispersos
    g.fillStyle(0x1a6b1a);
    [[T, T], [T * 4, T * 2], [T * 2, H / 4], [T * 5, H / 4 + T],
     [T * 2, H / 2], [T * 5, H / 2 + T], [T, H - T * 3], [T * 3, H - T * 4],
     [W / 4, H / 4], [W / 4 + T * 2, H / 4 + T * 2], [W / 4, H / 2], [W / 4 + T * 3, H / 2 + T * 2],
     [W / 2, H / 4], [W / 2 + T * 3, H / 4 + T * 3], [W * 3 / 4, H / 3], [W * 3 / 4 + T, H / 2 + T],
     [W - T * 2, T * 2], [W - T * 3, H / 3], [W - T * 4, H / 2], [W - T * 2, (H * 3) / 4]]
      .forEach(([x, y]) => g.fillCircle(x + T / 2, y + T / 2, T / 2));

    // Muros exteriores
    g.fillStyle(0x444444);
    g.fillRect(0, 0, W, T);
    g.fillRect(0, H - T, W, T);
    g.fillRect(0, 0, T, H);
    g.fillRect(W - T, 0, T, H);

    // Fuente de piedra
    g.fillStyle(0x6b6b6b);
    g.fillCircle(W / 2, H / 2, T);
    g.fillStyle(0x88c4ff);
    g.fillCircle(W / 2, H / 2, T * 0.5);
    g.setDepth(0);

    this.add.text(W/2,24,'✦ Aldea de Aethos ✦',{
      fontFamily:'Courier',fontSize:'16px',color:'#FFD700'
    }).setOrigin(0.5).setDepth(3).setScrollFactor(0);

    this.add.text(W/2,H-18,
      'Flechas: mover  |  ENTER: hablar  |  Norte: cripta',{
      fontFamily:'Courier',fontSize:'11px',color:'#888888'
    }).setOrigin(0.5).setDepth(3).setScrollFactor(0);

    const pd = JSON.parse(localStorage.getItem('playerData')||'{}');
    const rk = (pd.race||'Humano').toLowerCase();
    this.physics.world.setBounds(0,0,W,H);
    try {
      this.player = this.physics.add.image(W/2,H/2,rk);
      this.player.setDisplaySize(40,40);
    } catch(e) {
      this.player = this.physics.add.image(W/2,H/2,'__DEFAULT');
      this.player.setTint(0x00aaff).setDisplaySize(32,32);
    }
    this.player.setCollideWorldBounds(true).setDepth(2);
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.cameras.main.setBounds(0, 0, W, H);

    const npcDefs = [
      {x:W/2,y:H/2-T*3,color:0xffffff,
       texto:'Aldric: "Los cristales oscuros aparecieron\nanoche. Nadie se atreve a investigar."'},
      {x:W-T*3,y:H-T*3,color:0xff6600,
       texto:'Lyra: "Si buscas armas, vine al lugar correcto.\nHe visto esos cristales... traen mala suerte."'},
      {x:W/2+T*4,y:T*3,color:0x00cc44,
       texto:'Soren: "Fui al bosque norte... algo me atacó.\nSus ojos brillaban en púrpura."'},
      {x:T*3,y:H/2,color:0xffccff,
       texto:'Mira: "¡Lo vi! El cristal cayó en el bosque\ndel norte. ¡Brillaba horrible!"'},
    ];
    this.npcs = npcDefs.map(n=>{
      const npc = this.add.rectangle(n.x,n.y,32,32,n.color).setDepth(2);
      npc.texto = n.texto;
      return npc;
    });

    this.dialogBg = this.add.rectangle(W/2,H-70,W-40,90,0x000033,0.93)
      .setDepth(10).setVisible(false).setScrollFactor(0);
    this.dialogTxt = this.add.text(44,H-108,'',{ 
      fontFamily:'Courier',fontSize:'13px',color:'#ffffff',
      wordWrap:{width:W-90}
    }).setDepth(11).setVisible(false).setScrollFactor(0);

    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys('W,A,S,D');
    this.enterKey = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.ENTER);
    this.steps = 0;
  }

  update() {
    if (this.dialogOpen) {
      if (Phaser.Input.Keyboard.JustDown(this.enterKey)) {
        this.dialogBg.setVisible(false);
        this.dialogTxt.setVisible(false);
        this.dialogOpen = false;
      }
      return;
    }

    const spd = 160;
    this.player.setVelocity(0);
    if (this.cursors.left.isDown||this.wasd.A.isDown)
      this.player.setVelocityX(-spd);
    else if (this.cursors.right.isDown||this.wasd.D.isDown)
      this.player.setVelocityX(spd);
    if (this.cursors.up.isDown||this.wasd.W.isDown)
      this.player.setVelocityY(-spd);
    else if (this.cursors.down.isDown||this.wasd.S.isDown)
      this.player.setVelocityY(spd);

    const moving = this.player.body.velocity.length() > 0;
    if (moving) {
      this.steps++;
      if (this.steps % 20 === 0 && Math.random() < 0.05) {
        const pd = JSON.parse(localStorage.getItem('playerData')||'{}');
        const enemies = ['Slime Oscuro','Lobo Sombras'];
        this.scene.start('BattleScene',{
          playerData:pd,
          enemyName:enemies[Math.floor(Math.random()*enemies.length)],
          zone:'bosque', returnScene:'WorldScene'
        });
        return;
      }
    }

    if (this.player.y < 50) {
      this.scene.start('DungeonScene');
      return;
    }

    if (Phaser.Input.Keyboard.JustDown(this.enterKey)) {
      this.npcs.forEach(npc=>{
        if (Math.abs(npc.x-this.player.x)<60 &&
            Math.abs(npc.y-this.player.y)<60) {
          this.dialogBg.setVisible(true);
          this.dialogTxt.setText(npc.texto).setVisible(true);
          this.dialogOpen = true;
        }
      });
    }
  }
}
