const fs = require('fs');
const path = require('path');

const BASE_DIR = './assets/sprites';
const VALID_CATEGORIES = ['allies', 'bosses', 'enemies', 'npcs', 'players'];

// 1. ELIMINAR CARPETAS TEMPORALES
const tempFolders = ['Sprites NPC', 'Sprites Protas'];
tempFolders.forEach(folder => {
    const folderPath = path.join(BASE_DIR, folder);
    if (fs.existsSync(folderPath)) {
        console.log('🗑️ Eliminando: ' + folder);
        fs.rmSync(folderPath, { recursive: true, force: true });
    }
});

// 2. VERIFICAR ESTRUCTURA
VALID_CATEGORIES.forEach(cat => {
    const catPath = path.join(BASE_DIR, cat);
    if (!fs.existsSync(catPath)) {
        fs.mkdirSync(catPath, { recursive: true });
    }
});

// 3. GENERAR MANIFEST
const manifest = { game: 'RealmsOfAether', generated: new Date().toISOString(), categories: {} };

VALID_CATEGORIES.forEach(category => {
    const catPath = path.join(BASE_DIR, category);
    const files = fs.readdirSync(catPath)
        .filter(f => f.endsWith('.png'))
        .map(f => {
            const name = f.replace('.png', '');
            const type = (() => {
                if (category === 'bosses') return 'boss';
                if (category === 'players') return 'playable';
                if (category === 'allies') return 'ally';
                if (category === 'enemies') return 'enemy';
                if (category === 'npcs') return name.includes('nina') || name.includes('herido') ? 'civilian' : 'quest_giver';
                return 'unknown';
            })();
            return { 
                id: name, 
                file: f, 
                path: 'assets/sprites/' + category + '/' + f, 
                category, 
                type, 
                displayName: name.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') 
            };
        });
    manifest.categories[category] = files;
});

fs.writeFileSync('./assets/sprite_manifest.json', JSON.stringify(manifest, null, 2));
console.log('✅ Manifest generado: ' + Object.values(manifest.categories).flat().length + ' sprites');

// 4. REPORTE
console.log('\n📁 ESTRUCTURA FINAL:');
Object.entries(manifest.categories).forEach(([cat, files]) => {
    console.log('\n  📂 ' + cat + '/ (' + files.length + ' sprites)');
    files.forEach(f => console.log('     └─ ' + f.file + ' -> ' + f.type));
});
