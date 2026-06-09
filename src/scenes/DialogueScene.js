class DialogueScene extends Phaser.Scene {
    constructor() { super({ key: 'DialogueScene' }); }
    
    init(data) {
        this.dialogueSystem = new DialogueSystem(this, data.npc, data.loader, data.returnScene);
    }
    
    create() {
        this.dialogueSystem.draw();
    }
}
