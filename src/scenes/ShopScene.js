class ShopScene extends Phaser.Scene {
  constructor() {
    super('ShopScene');
    this.shopItems = [
      { label: 'Poción de vida', cost: 30, type: 'item', effect: 'heal', value: 30 },
      { label: 'Espada ligera', cost: 50, type: 'equip', stat: 'STR', value: 2 },
      { label: 'Escudo de hierro', cost: 45, type: 'equip', stat: 'VIT', value: 2 },
    ];
    this.slotIndex = 0;
  }

  init(data) {
    this.player = data.player;
  }

  create() {
    this.add.rectangle(240, 160, 460, 280, 0x081118).setStrokeStyle(2, 0x8bd1ff);
    this.add.text(240, 28, 'TIENDA DE AETHOS', { fontFamily: 'Courier', fontSize: '18px', color: '#f8f4e3' }).setOrigin(0.5);
    this.add.text(240, 46, `Oro: ${this.player.gold}`, { fontFamily: 'Courier', fontSize: '14px', color: '#ffd86e' }).setOrigin(0.5);

    this.itemTexts = this.shopItems.map((item, index) => this.add.text(80, 90 + index * 30, '', { fontFamily: 'Courier', fontSize: '14px', color: '#c4ffc4' }));
    this.hintText = this.add.text(240, 260, '←→ seleccionar, ENTER comprar, ESC salir', { fontFamily: 'Courier', fontSize: '12px', color: '#8bd1ff' }).setOrigin(0.5);

    this.input.keyboard.on('keydown-LEFT', () => this.moveSelection(-1));
    this.input.keyboard.on('keydown-RIGHT', () => this.moveSelection(1));
    this.input.keyboard.on('keydown-ENTER', () => this.buySelected());
    this.input.keyboard.on('keydown-ESC', () => this.closeShop());

    this.updateDisplay();
  }

  moveSelection(direction) {
    this.slotIndex = Phaser.Math.Wrap(this.slotIndex + direction, 0, this.shopItems.length);
    this.updateDisplay();
  }

  updateDisplay() {
    this.shopItems.forEach((item, index) => {
      const prefix = index === this.slotIndex ? '▶ ' : '  ';
      this.itemTexts[index].setText(`${prefix}${item.label} - ${item.cost} oro`);
    });
  }

  buySelected() {
    const item = this.shopItems[this.slotIndex];
    if (this.player.gold < item.cost) {
      this.add.text(240, 220, 'No tienes suficiente oro.', { fontFamily: 'Courier', fontSize: '12px', color: '#ff6b6b' }).setOrigin(0.5);
      return;
    }
    this.player.gold -= item.cost;
    if (item.type === 'item') {
      const existing = this.player.inventory.find((entry) => entry.name === item.label);
      if (existing) {
        existing.quantity += 1;
      } else {
        this.player.inventory.push({ name: item.label, quantity: 1, effect: item.effect, value: item.value });
      }
    } else if (item.type === 'equip') {
      this.player.equipment = this.player.equipment || [];
      this.player.equipment.push(item.label);
      this.player.stats[item.stat] += item.value;
    }
    this.add.text(240, 220, `Compraste ${item.label}.`, { fontFamily: 'Courier', fontSize: '12px', color: '#7bff90' }).setOrigin(0.5);
    this.updateDisplay();
  }

  closeShop() {
    window.realmsAether.state.player = this.player;
    this.scene.start('WorldScene', { player: this.player });
  }
}
