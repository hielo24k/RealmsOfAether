# Realms of Aether

Proyecto RPG retro con Phaser.js 3.

## Estructura del proyecto

- `index.html` - punto de entrada principal.
- `src/main.js` - configuración de Phaser y escenas.
- `src/scenes/TitleScene.js` - pantalla de título con efecto de estrellas.
- `src/scenes/CharacterScene.js` - creación de personaje con razas y clases.
- `src/scenes/WorldScene.js` - exploración en el mapa de Aldea de Aethos.
- `src/scenes/BattleScene.js` - combate por turnos con sistema de EXP y niveles.
- `assets/sprites/` - carpeta para sprites.
- `assets/maps/` - carpeta para mapas.
- `assets/audio/` - carpeta para audio.
- `assets/ui/` - carpeta para elementos de interfaz.

## Módulos implementados

1. **Estructura base**
   - Resolución 480x320.
   - Pixel art con escala x2.
   - Escena de título con texto y fondo estrellado.
2. **Sistema de personaje**
   - RAZAS: Humano, Eldari, Ferrano, Sylvan, Drakari.
   - CLASES: Guerrero, Guardián, Explorador, Hechicero, Místico, Sombrío.
   - Atributos finales mostrados en pantalla.
3. **Mapa y exploración**
   - Aldea de Aethos en vista superior.
   - Movimiento con flechas.
   - NPC con diálogo.
   - Transición a mazmorra al norte.
   - Música generada con Web Audio API.
4. **Sistema de combate**
   - Combate por turnos con acciones Atacar / Habilidad / Ítem / Huir.
   - Enemigo Slime Oscuro.
   - Barra de HP visible y mensajes de log.
   - Animación de daño y pantalla de victoria / derrota.
5. **Guardado y progresión**
   - EXP y niveles.
   - Guardado en `localStorage`.
   - Menú de pausa con Guardar / Cargar / Salir.
   - Inventario inicial con 2 pociones.

## Nuevos módulos añadidos

6. **Mazmorra 1**
   - Cripta de Aethos con 3 pisos.
   - Encuentros de mazmorra y jefe final.
   - Retorno al mundo tras derrotar al jefe.
7. **Sistema de party**
   - Recluta aliados en la Aldea.
   - Menú de party con aliados reclutados.
8. **Tienda y economía**
   - Oro inicial y compras.
   - Espada ligera, escudo de hierro y pociones.
9. **Mapa del mundo**
   - Mapa sencillo para viajar entre zonas.
   - Transición a la Cripta de Aethos.
10. **Historia**
   - Fragmentos del Núcleo en progreso.
   - Contador de fragmentos en el HUD.

## Image prompts reference

- Humano: "pixel art 16-bit JRPG character sprite, 48x48px, human adventurer with light skin, brown hair, practical leather armor, warm friendly expression, classic fantasy village hero style."
- Eldari: "pixel art 16-bit JRPG character sprite, 48x48px, slender elven mystic with pale green skin, golden hair, pointed ears, elegant robes, ethereal fantasy forest guardian style."
- Ferrano: "pixel art 16-bit JRPG character sprite, 48x48px, sturdy dwarf-like warrior with gray skin, braided beard, heavy leather armor, rugged miner aesthetic, grounded fantasy fighter style."
- Sylvan: "pixel art 16-bit JRPG character sprite, 48x48px, agile forest scout with green-brown skin, leaf-patterned clothing, sharp eyes, light armor, woodland elf ranger style."
- Drakari: "pixel art 16-bit JRPG character sprite, 48x48px, draconic humanoid with red-black scale skin, horned head, dark fantasy armor, intense and powerful dragonkin warrior style."
- Guerrero: "pixel art 16-bit JRPG character sprite, 48x48px, battle-ready warrior with broad shoulders, heavy sword, strong armor, determined expression, classic combatant style."
- Guardián: "pixel art 16-bit JRPG character sprite, 48x48px, defensive guardian with shield, sturdy stance, protective armor, calm confident presence, fortress defender style."
- Explorador: "pixel art 16-bit JRPG character sprite, 48x48px, swift explorer with scout gear, lightweight cloak, bow or dagger, alert and nimble, wilderness adventurer style."
- Hechicero: "pixel art 16-bit JRPG character sprite, 48x48px, arcane sorcerer with mystic robes, glowing staff, magical aura, thoughtful expression, fantasy spellcaster style."
- Místico: "pixel art 16-bit JRPG character sprite, 48x48px, spiritual mystic with flowing robes, subtle energy symbols, serene face, cosmic magic user style."
- Sombrío: "pixel art 16-bit JRPG character sprite, 48x48px, shadowy rogue with dark clothing, mysterious hood, sharp eyes, dangerous stealthy presence, twilight assassin style."

## Controles

- `ENTER` para avanzar y confirmar.
- `↑` / `↓` / `←` / `→` para navegar.
- `C` para continuar partida guardada en el título.
- `ESC` para abrir/cerrar el menú de pausa.
- `G` para guardar en pausa.
- `L` para cargar en pausa.
- `T` para volver al título desde pausa.
- `M` para abrir el mapa del mundo.
- `P` para abrir el menú de party.
- `S` para entrar a la tienda cuando estés cerca.
- `R` para reclutar aliado cuando estés cerca.
- En combate: `←` / `→` para elegir acción, `ENTER` para ejecutar.
- `R` para reiniciar desde Game Over.
