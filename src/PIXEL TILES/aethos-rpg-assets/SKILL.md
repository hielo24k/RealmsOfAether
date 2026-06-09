---
name: aethos-rpg-assets
description: Complete 16-bit pixel art asset pipeline for top-down JRPG games in the style of Mega Drive/SNES. Includes terrain tiles (grass, dirt, water, dungeon floors, corrupted void ground), nature sprites (trees, bushes, rocks, crystals), village structures (houses, blacksmith, well, fountain, doors, signs, market stalls), dungeon objects (walls, torches, sarcophagi, altars, broken pillars), and world map elements (dungeon entrances, bridges, campfires). All assets feature consistent 16-bit pixel art aesthetics with transparent backgrounds for sprites and seamless tiling for terrain. Use when generating or requesting pixel art game assets for retro-style JRPG projects, top-down RPG environments, or when consistency across terrain tiles and game objects is required.
---

# Aethos RPG Asset Pipeline

Complete pixel art asset collection for top-down JRPG games. 16-bit Mega Drive/SNES aesthetic.

## Asset Categories

### Terrain Tiles (opaque, seamless)
Located in `assets/`:
- `pasto_principal.jpg` — Lush green grass with flowers and pebbles
- `camino_tierra.jpg` — Worn brown dirt path with rocks
- `agua.jpg` — Deep blue water with wave ripples
- `suelo_cripta.jpg` — Dark grey cracked stone with moss and runes
- `suelo_corrompido.jpg` — Black earth with glowing purple void cracks

### Nature & Obstacles (transparent)
- `arbol_frondoso.png` — Large oak tree with dark green canopy
- `arbol_muerto.png` — Corrupted dead tree with purple void energy
- `arbusto.png` — Round green bush with berries
- `roca_grande.png` — Grey stone boulder with moss
- `cristal_oscuro.png` — Black/purple void crystal shard

### Village of Aethos (transparent)
- `casa_pequena.png` — Stone house with wooden roof and chimney smoke
- `herreria_lyra.png` — Blacksmith shop with anvil and forge
- `pozo_pueblo.png` — Stone well with wooden roof
- `fuente_central.png` — Decorative fountain with glowing blue gem
- `puerta_madera.png` — Arched wooden door with stone frame
- `cartel_bienvenida.png` — Wooden sign reading "Aldea de Aethos"
- `mercado_puesto.png` — Colorful market stall with goods

### Crypt of Aethos (transparent + 1 opaque)
- `muro_cripta.jpg` — Dark stone brick wall tile, seamless
- `antorcha_muro.png` — Wall torch with iron bracket and flame
- `sarcofago.png` — Stone sarcophagus with dark energy crack
- `altar_oscuro.png` — Black stone altar with void crystal and runes
- `columna_rota.png` — Broken ancient pillar with rubble

### World Map Elements (transparent)
- `entrada_cripta.png` — Dungeon entrance with stairs and torches
- `puente_madera.png` — Wooden bridge over water
- `hoguera.png` — Stone circle campfire with flames

## Style Specifications

- **Resolution**: 1K output (scaled to game resolution post-processing)
- **Format**: PNG for sprites (transparent), JPG for tiles (opaque)
- **Valid ratios for transparent**: 1:1, 3:2, 2:3
- **Valid ratios for opaque**: Any standard ratio
- **Color palette**: Limited 16-bit colors, dithering acceptable
- **Perspective**: Top-down JRPG (Zelda/Secret of Mana style)
- **Viewing angle**: ~45 degrees, showing tops and sides of objects

## Generation Prompts

Use these exact prompt patterns for consistency:

**Terrain tiles**: `pixel art 16-bit seamless [type] tile, top-down JRPG view, [description], [size], Mega Drive SNES style, no characters`

**Sprites**: `pixel art 16-bit [object] sprite, top-down JRPG view, [description], transparent background, [size], Mega Drive SNES style`

## Usage Notes

- All transparent assets use `background: "transparent"` with `.png` extension
- All tile assets use `background: "opaque"` with `.jpg` extension
- Seamless tiles can be stacked horizontally/vertically without visible seams
- Sprite assets are centered and ready for game engine import
- Void/corruption theme uses consistent purple (#9B30FF range) energy effects
- Village theme uses warm earth tones (brown, orange, grey stone)
- Dungeon theme uses dark greys with subtle moss green accents
