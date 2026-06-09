// ============================================
// SPRITE LOADER - Carga automática de assets
// ============================================

class SpriteLoader {
    constructor() {
        this.sprites = {};
        this.manifest = null;
        this.loaded = false;
    }

    async loadManifest() {
        const response = await fetch('assets/sprite_manifest.json');
        this.manifest = await response.json();
        return this.manifest;
    }

    async loadAll() {
        await this.loadManifest();
        const allSprites = Object.values(this.manifest.categories).flat();
        
        const loadPromises = allSprites.map(sprite => 
            this.loadImage(sprite.id, sprite.path)
        );
        
        await Promise.all(loadPromises);
        this.loaded = true;
        console.log('✅ ' + allSprites.length + ' sprites cargados');
        return this.sprites;
    }

    loadImage(id, src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                this.sprites[id] = img;
                resolve(img);
            };
            img.onerror = () => {
                console.warn('⚠️ No se pudo cargar: ' + src);
                resolve(null);
            };
            img.src = src;
        });
    }

    get(id) { return this.sprites[id] || null; }
    getByCategory(cat) { return this.manifest?.categories[cat] || []; }
    getByType(type) { 
        return Object.values(this.manifest?.categories || {}).flat()
            .filter(s => s.type === type); 
    }
    search(q) {
        return Object.values(this.manifest?.categories || {}).flat()
            .filter(s => s.id.includes(q.toLowerCase()) || 
                   s.displayName.toLowerCase().includes(q.toLowerCase()));
    }
}
