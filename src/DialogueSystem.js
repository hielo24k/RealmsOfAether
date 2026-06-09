// ============================================
// DIALOGUE SYSTEM - Realms of Aether
// Historia: Los 7 Fragmentos del Núcleo vs El Vacío Eterno
// ============================================

class DialogueSystem {
    constructor(scene, npc, loader, returnScene) {
        this.scene = scene;
        this.npc = npc;
        this.loader = loader;
        this.returnScene = returnScene;
        this.dialogues = this.getDialogues(npc.id);
        this.currentLine = 0;
        this.quests = this.getQuests(npc.id);
        this.currentQuest = null;
        this.showingQuest = false;
    }

    // ============================================
    // HISTORIA PRINCIPAL
    // ============================================
    // Hace mil años, los Titanes sellaron "El Vacío Eterno"
    // El sello se rompe con cristales oscuros apareciendo en Aetheria
    // El jugador encuentra un fragmento del Núcleo y despierta poderes olvidados
    // Debe reunir los 7 Fragmentos del Núcleo antes que las fuerzas del Vacío
    // ============================================

    getDialogues(npcId) {
        const dialogues = {
            // ============================================
            // ALDRIC ANCIANO - Guardián del Conocimiento
            // NPC en: Templo de los Titanes (Pueblo inicial)
            // Rol: Narrador de la historia, da la primera misión
            // ============================================
            'aldric_anciano': {
                first: [
                    { text: "*Aldric levanta la vista de un pergamino antiguo*", emotion: "neutral", speaker: "narrator" },
                    { text: "Ah... un nuevo rostro en tiempos tan oscuros.", emotion: "observant", speaker: "aldric" },
                    { text: "Siento una energía extraña en ti, joven. ¿Acaso... has tocado uno de los cristales?", emotion: "surprised", speaker: "aldric" },
                    { text: "*El anciano se levanta con dificultad, sus ojos brillan con intensidad*", emotion: "neutral", speaker: "narrator" },
                    { text: "Hace mil años, los Titanes sellaron una entidad conocida como 'El Vacío Eterno'.", emotion: "serious", speaker: "aldric" },
                    { text: "Usaron el poder del Núcleo Primordial, dividiéndolo en siete fragmentos.", emotion: "serious", speaker: "aldric" },
                    { text: "Pero ahora... *suspira* el sello se debilita. Los cristales oscuros aparecen por todo Aetheria.", emotion: "worried", speaker: "aldric" },
                    { text: "Tú llevas consigo un fragmento del Núcleo. Puedo sentir su pulso.", emotion: "amazed", speaker: "aldric" },
                    { text: "Eso significa que has sido elegido. O quizás... que el destino no tiene mejor opción.", emotion: "bitter_smile", speaker: "aldric" },
                    { text: "Escucha bien: debes reunir los siete Fragmentos del Núcleo antes que las fuerzas del Vacío.", emotion: "urgent", speaker: "aldric" },
                    { text: "El primer fragmento descansa en las Ruinas del Eco, al norte. Pero cuidado...", emotion: "warning", speaker: "aldric" },
                    { text: "Los espectros del vacío ya caminan por esas tierras. *entrega un mapa antiguo*", emotion: "gift", speaker: "aldric" },
                    { text: "Busca a Lyra la Herrera en el pueblo. Sus armas de ferrano forjado resisten la corrupción del Vacío.", emotion: "advice", speaker: "aldric" },
                    { text: "Y habla con Soren, si aún vive. Estaba investigando los cristales cerca del Bosque Susurrante...", emotion: "sad", speaker: "aldric" },
                    { text: "Que la luz de los Titanes guíe tu camino, portador del Núcleo.", emotion: "blessing", speaker: "aldric" }
                ],
                repeat: [
                    { text: "¿Has encontrado el Fragmento del Eco?", emotion: "question", speaker: "aldric" },
                    { text: "Los cristales oscuros se multiplican cada día que pasa...", emotion: "worried", speaker: "aldric" },
                    { text: "Recuerda: el Vacío no destruye, consume. Hace que olvides quién eres.", emotion: "warning", speaker: "aldric" }
                ],
                post_ruins: [
                    { text: "¡Lo lograste! *los ojos del anciano se llenan de lágrimas*", emotion: "joy", speaker: "aldric" },
                    { text: "Puedo sentir el poder del primer fragmento resonando en ti.", emotion: "amazed", speaker: "aldric" },
                    { text: "Pero esto es solo el comienzo. Los Fragmentos restantes están protegidos por guardianes mucho más poderosos.", emotion: "serious", speaker: "aldric" },
                    { text: "El segundo fragmento yace en las Islas Flotantes de Aetheria, donde los Sylvans guardan secretos ancestrales.", emotion: "mysterious", speaker: "aldric" },
                    { text: "Busca a Theron el Místico. Él conoce los cánticos para abrir el paso a las islas.", emotion: "advice", speaker: "aldric" },
                    { text: "Y ten cuidado con los Drakari... no todos ven con buenos ojos a quien porta el Núcleo.", emotion: "warning", speaker: "aldric" }
                ]
            },

            // ============================================
            // LYRA HERRERA - Maestra Ferrana
            // NPC en: Herrería del Pueblo
            // Rol: Vendedora de armas, herrera, conoce secretos de forja antigua
            // ============================================
            'lyra_herrera': {
                first: [
                    { text: "*El calor de la forja ilumina el rostro curtido de Lyra*", emotion: "neutral", speaker: "narrator" },
                    { text: "¡Bienvenido a mi fragua! Soy Lyra, última herrera ferrana de linaje puro en estas tierras.", emotion: "proud", speaker: "lyra" },
                    { text: "*golpea un metal incandescente con precisión quirúrgica*", emotion: "neutral", speaker: "narrator" },
                    { text: "Hmm... veo que llevas consigo algo especial. ¿Un fragmento?", emotion: "curious", speaker: "lyra" },
                    { text: "Mi abuela me contaba historias sobre el Núcleo. Dicen que los ferranos forjamos las cadenas que los Titanes usaron para sellar el Vacío.", emotion: "nostalgic", speaker: "lyra" },
                    { text: "El acero común no sirve contra las criaturas del Vacío. Se corrompen al instante.", emotion: "serious", speaker: "lyra" },
                    { text: "Pero el acero de ferrano... *sostiene una espada que brilla con luz azulada*", emotion: "proud", speaker: "lyra" },
                    { text: "Esta forjada con polvo de cristal estelar. Resiste la corrupción.", emotion: "explaining", speaker: "lyra" },
                    { text: "Te daré una espada básica gratis. Consideralo una inversión.", emotion: "business", speaker: "lyra" },
                    { text: "Si traes materiales de las Ruinas del Eco, puedo forjarte algo verdaderamente especial.", emotion: "excited", speaker: "lyra" },
                    { text: "Busco especialmente 'Escamas de Espectro Vacío'. Son raras, pero mi abuela dejó recetas que las usan.", emotion: "quest_hint", speaker: "lyra" },
                    { text: "Ah, y si ves a ese tonto de Soren... dile que aún le debo una espada.", emotion: "annoyed_affection", speaker: "lyra" }
                ],
                repeat: [
                    { text: "¿Necesitas reparar tu equipo?", emotion: "business", speaker: "lyra" },
                    { text: "Trae materiales y te forjo algo que hará temblar al Vacío mismo.", emotion: "proud", speaker: "lyra" }
                ],
                post_ruins: [
                    { text: "¡Escamas de Espectro Vacío! *sus ojos brillan como el metal al fuego*", emotion: "excited", speaker: "lyra" },
                    { text: "Con estas puedo forjarte la 'Espada del Eco', un arma legendaria de mi clan.", emotion: "proud", speaker: "lyra" },
                    { text: "Pero necesito también un núcleo de cristal. Los Espectros Vacío los dejan caer a veces.", emotion: "explaining", speaker: "lyra" },
                    { text: "Vuelve cuando lo tengas. Y cuidado... los espectros más poderosos aparecen de noche.", emotion: "warning", speaker: "lyra" }
                ]
            },

            // ============================================
            // MIRA NIÑA - Huérfana del Vacío
            // NPC en: Plaza del Pueblo
            // Rol: Niña que perdió su familia por los cristales oscuros, tiene información valiosa
            // ============================================
            'mira_nina': {
                first: [
                    { text: "*Una niña pequeña juega con una muñeca hecha de ramas, sus ojos... uno es azul, otro gris*", emotion: "neutral", speaker: "narrator" },
                    { text: "¡Hola! ¿Tú también vienes de lejos?", emotion: "curious", speaker: "mira" },
                    { text: "*la niña se acerca, su muñeca tiene un cristal diminuto clavado en el pecho*", emotion: "neutral", speaker: "narrator" },
                    { text: "Yo vivía en el Bosque Susurrante con mamá y papá. Pero los cristales negros crecieron cerca de nuestra casa...", emotion: "sad", speaker: "mira" },
                    { text: "Papá dijo que eran 'bonitos'. Mamá dijo que eran 'peligrosos'.", emotion: "remembering", speaker: "mira" },
                    { text: "*su voz baja a un susurro* Después... papá se olvidó de nosotros. Solo miraba los cristales.", emotion: "scared", speaker: "mira" },
                    { text: "Mamá me dijo que corriera. Que buscara a Aldric. Pero cuando volví... *su ojo gris se nubla*", emotion: "crying", speaker: "mira" },
                    { text: "Aldric dice que el Vacío 'consume recuerdos'. Que hace que olvides quién eres.", emotion: "explaining", speaker: "mira" },
                    { text: "Yo no quiero olvidar a mamá. Por eso hago esta muñeca. Para recordar.", emotion: "determined", speaker: "mira" },
                    { text: "*te mira con su ojo azul cristalino* Tú llevas luz dentro. Como los dibujos que hacía papá antes.", emotion: "amazed", speaker: "mira" },
                    { text: "Si vas al Bosque Susurrante... ¿podrías buscar mi pelota? Es roja. Mamá me la regaló.", emotion: "pleading", speaker: "mira" },
                    { text: "Y si ves a papá... dile que Mira no está enojada. Solo... solo lo extraña.", emotion: "crying", speaker: "mira" }
                ],
                repeat: [
                    { text: "¿Encontraste mi pelota?", emotion: "hopeful", speaker: "mira" },
                    { text: "A veces sueño que mamá me llama desde los cristales... pero Aldric dice que no son sueños.", emotion: "scared", speaker: "mira" }
                ],
                post_ball: [
                    { text: "¡MI PELOTA! *abraza la pelota roja desgastada*", emotion: "joy", speaker: "mira" },
                    { text: "Mamá me la compró en el mercado de Aetheria... huele a hogar.", emotion: "nostalgic", speaker: "mira" },
                    { text: "*saca un cristal pequeño de su bolsillo* Te daré esto. Lo encontré cerca de donde vivíamos.", emotion: "gift", speaker: "mira" },
                    { text: "Brilla diferente a los otros cristales. Es... más triste. Pero también más bonito.", emotion: "explaining", speaker: "mira" },
                    { text: "Aldric dice que es un 'Eco de Recuerdo'. Que tiene magia de los Titanes.", emotion: "whisper", speaker: "mira" },
                    { text: "Dice que puede mostrar... cosas que pasaron. O cosas que pasarán.", emotion: "mysterious", speaker: "mira" },
                    { text: "*te da el cristal* Cuando lo uses, piensa en alguien que extrañes. Funciona mejor así.", emotion: "wise", speaker: "mira" },
                    { text: "Y gracias... por recordarme que hay personas buenas en el mundo.", emotion: "grateful", speaker: "mira" }
                ]
            },

            // ============================================
            // SOREN HERIDO - Explorador Caído
            // NPC en: Borde del Bosque Susurrante (herido)
            // Rol: Ex-miembro de los Exploradores Reales, investigaba los cristales
            // ============================================
            'soren_herido': {
                first: [
                    { text: "*Un hombre yace contra un árbol, su armadura de explorador real está rota. Respira con dificultad*", emotion: "neutral", speaker: "narrator" },
                    { text: "¿Q-quién...? *tose sangre* No... no eres de los cristales...", emotion: "pain", speaker: "soren" },
                    { text: "*intenta alcanzar su espada, pero su brazo cae sin fuerzas*", emotion: "neutral", speaker: "narrator" },
                    { text: "Soy Soren... Explorador Real de Aetheria. O lo era... hasta que vi lo que hay en el Bosque Susurrante.", emotion: "bitter", speaker: "soren" },
                    { text: "Los cristales oscuros... no son solo piedras. Son... puertas. Puertas a algo que no debería existir.", emotion: "scared", speaker: "soren" },
                    { text: "*sus ojos se nublan de terror* Vi a mi compañero Kara tocar uno. Se convirtió en... en un Espectro Vacío. Pero seguía hablando con mi voz.", emotion: "trauma", speaker: "soren" },
                    { text: "Los cristales no corrompen el cuerpo. Corrompen el alma. Te hacen... vacío. Hueco.", emotion: "warning", speaker: "soren" },
                    { text: "*se toca una herida que brilla con luz púrpura* Me atacó un Lobo de Sombras. No es un animal normal... es un recuerdo convertido en bestia.", emotion: "explaining", speaker: "soren" },
                    { text: "Llevo tres días aquí. No puedo moverme. Las sombras me susurran... *se estremece*", emotion: "scared", speaker: "soren" },
                    { text: "Necesito llegar al Templo de la Luz, al este. Los curanderos pueden purificar esta herida antes de que se extienda.", emotion: "urgent", speaker: "soren" },
                    { text: "Pero no puedo caminar... *te mira con desesperación* ¿Podrías ayudarme? O al menos... llevar mi informe a Aldric.", emotion: "pleading", speaker: "soren" },
                    { text: "Mi mochila tiene mapas. Muestran dónde aparecieron los primeros cristales. Aldric necesita verlos.", emotion: "urgent", speaker: "soren" },
                    { text: "Y si ves a Lyra... *sonríe débilmente* dile que... que me guarda esa espada. Prometo pagar... algún día.", emotion: "bitter_smile", speaker: "soren" }
                ],
                repeat: [
                    { text: "*gime de dolor* La herida... se siente más fría...", emotion: "pain", speaker: "soren" },
                    { text: "Por favor... el Templo de la Luz... antes de que sea tarde...", emotion: "pleading", speaker: "soren" }
                ],
                healed: [
                    { text: "*Soren se levanta, probando sus piernas*", emotion: "neutral", speaker: "narrator" },
                    { text: "¡Lo lograste! Puedo sentir mis piernas de nuevo. La corrupción se ha ido.", emotion: "joy", speaker: "soren" },
                    { text: "*se queda en silencio, mirando el bosque*", emotion: "neutral", speaker: "narrator" },
                    { text: "Debo ser honesto... tengo miedo de volver. Vi cosas que no se olvidan.", emotion: "confessing", speaker: "soren" },
                    { text: "Pero tú... tú enfrentaste al Vacío y sigues siendo tú. Eso me da esperanza.", emotion: "inspired", speaker: "soren" },
                    { text: "Me uniré a tu grupo. No como guerrero... mis manos tiemblan demasiado para eso.", emotion: "humble", speaker: "soren" },
                    { text: "Pero conozco cada rincón de Aetheria. Puedo guiarte a los Fragmentos del Núcleo.", emotion: "determined", speaker: "soren" },
                    { text: "El segundo fragmento está en las Islas Flotantes. Pero para llegar, necesitas el Cántico de los Vientos.", emotion: "explaining", speaker: "soren" },
                    { text: "Theron el Místico lo conoce. Vive en el Santuario de los Árboles Eternos, al oeste.", emotion: "advice", speaker: "soren" },
                    { text: "Pero cuidado... los Drakari patrullan esa zona. Desde que sus ancestros dragones despertaron, no confían en nadie.", emotion: "warning", speaker: "soren" },
                    { text: "*se une a tu party* Adelante, líder. Te seguiré hasta el fin del Vacío.", emotion: "loyal", speaker: "soren" }
                ]
            },

            // ============================================
            // KARA GUARDIANA - Aliada Inicial
            // NPC en: Entrada del Pueblo (guardia)
            // Rol: Guerrera que protege el pueblo, se une a la party
            // ============================================
            'kara_guardiana': {
                first: [
                    { text: "*Una mujer de armadura imponente bloquea el camino, su lanza brilla con runas ferranas*", emotion: "neutral", speaker: "narrator" },
                    { text: "Alto. Este pueblo está en cuarentena por orden del Consejo de Aetheria.", emotion: "strict", speaker: "kara" },
                    { text: "Los cristales oscuros aparecieron en los alrededores. Nadie entra, nadie sale.", emotion: "serious", speaker: "kara" },
                    { text: "*te observa de arriba abajo* Espera... tú no llevas la marca del Vacío. ¿Cómo...?", emotion: "surprised", speaker: "kara" },
                    { text: "*su lanza brilla más intensamente al acercarse a ti* El Núcleo... ¿tú llevas un fragmento del Núcleo?", emotion: "shocked", speaker: "kara" },
                    { text: "Soy Kara, Guardiana del Pueblo del Eco. O lo que queda de él.", emotion: "bitter", speaker: "kara" },
                    { text: "Hace una semana, mi hermano pequeño tocó un cristal. Ahora... no me reconoce. Solo murmura sobre 'la belleza del Vacío'.", emotion: "sad", speaker: "kara" },
                    { text: "*aprieta su lanza con fuerza* Juré proteger a los inocentes. Pero no puedo luchar contra esto sola.", emotion: "determined", speaker: "kara" },
                    { text: "Tú... tú tienes el poder para resistir la corrupción. Puedo sentirlo.", emotion: "amazed", speaker: "kara" },
                    { text: "Déjame unirme a ti. No como sirvienta... como compañera de armas.", emotion: "proud", speaker: "kara" },
                    { text: "Conozco las Ruinas del Eco mejor que nadie. Jugué allí de niña, antes de que los espectros llegaran.", emotion: "nostalgic", speaker: "kara" },
                    { text: "Pero necesitamos prepararnos. Los Espectros Vacío son inmunes a armas normales. Necesitamos acero de ferrano.", emotion: "explaining", speaker: "kara" },
                    { text: "Habla con Lyra la Herrera. Y si ves a Soren... dile que los Exploradores Reales le envían recuerdos. *sonríe tristemente*", emotion: "bitter_smile", speaker: "kara" },
                    { text: "Cuando estés listo, encontraré el camino a las Ruinas. Te lo prometo.", emotion: "loyal", speaker: "kara" }
                ],
                repeat: [
                    { text: "¿Estás listo para las Ruinas del Eco?", emotion: "ready", speaker: "kara" },
                    { text: "Recuerda: los Espectros atacan la mente. No dejes que te susurren.", emotion: "warning", speaker: "kara" }
                ],
                post_ruins: [
                    { text: "¡Lo hicimos! El primer fragmento es nuestro.", emotion: "joy", speaker: "kara" },
                    { text: "*se quita el casco, revelando cicatrices recientes*", emotion: "neutral", speaker: "narrator" },
                    { text: "Mi hermano... sentí su presencia en las Ruinas. Pero no era él. Era un Espectro usando su voz.", emotion: "sad", speaker: "kara" },
                    { text: "El Vacío no solo consume recuerdos. Los usa como armas contra nosotros.", emotion: "angry", speaker: "kara" },
                    { text: "Pero eso también significa que algo de él sigue ahí. Atrapado. Podemos salvarlo.", emotion: "hopeful", speaker: "kara" },
                    { text: "Sigamos adelante. Por mi hermano. Por todos los que el Vacío ha tomado.", emotion: "determined", speaker: "kara" }
                ]
            },

            // ============================================
            // THERON MISTICO - Guardián del Cántico
            // NPC en: Santuario de los Árboles Eternos
            // Rol: Místico Sylván, guarda el Cántico de los Vientos
            // ============================================
            'theron_mistico': {
                first: [
                    { text: "*Un elfo anciano medita bajo un árbol cuyas hojas brillan con luz dorada. No abre los ojos al hablar*", emotion: "neutral", speaker: "narrator" },
                    { text: "Te esperaba, portador del Núcleo. Los árboles me hablaron de tu llegada hace tres lunas.", emotion: "mystical", speaker: "theron" },
                    { text: "Soy Theron, último Guardián del Cántico. Los Sylvans hemos protegido esta melodía desde antes de los Titanes.", emotion: "proud", speaker: "theron" },
                    { text: "*finalmente abre los ojos, que brillan con luz verde esmeralda*", emotion: "neutral", speaker: "narrator" },
                    { text: "El Cántico de los Vientos no es solo música. Es la contraseña que abre el camino a las Islas Flotantes.", emotion: "explaining", speaker: "theron" },
                    { text: "Las islas no están en el cielo, joven. Están en el espacio entre el mundo y el Vacío.", emotion: "mysterious", speaker: "theron" },
                    { text: "Los Titanes las crearon como prisión... y como refugio. Allí escondieron el segundo fragmento.", emotion: "serious", speaker: "theron" },
                    { text: "*se levanta con gracia sobrenatural* Pero el Cántico no se da gratis. Debes probar tu conexión con el Núcleo.", emotion: "strict", speaker: "theron" },
                    { text: "Los cristales oscuros han corrompido tres Árboles Cantores cerca del santuario. Sus melodías se han vuelto... amargas.", emotion: "sad", speaker: "theron" },
                    { text: "Purifica los árboles. Usa tu fragmento del Núcleo para devolverles su canción original.", emotion: "quest", speaker: "theron" },
                    { text: "Solo entonces te enseñaré el Cántico. Y solo entonces podrás alcanzar las Islas.", emotion: "determined", speaker: "theron" },
                    { text: "Pero ten cuidado... los Drakari han estado cazando cerca. No les gusta que los 'mortales' toquen magia antigua.", emotion: "warning", speaker: "theron" },
                    { text: "*susurra algo en un idioma olvidado* Que los espíritus del bosque te guíen, portador del Núcleo.", emotion: "blessing", speaker: "theron" }
                ],
                repeat: [
                    { text: "Los Árboles Cantores aún sufren. Escucha sus melodías... están en desorden.", emotion: "worried", speaker: "theron" },
                    { text: "El Cántico espera. Pero el tiempo no es aliado de nadie.", emotion: "mysterious", speaker: "theron" }
                ],
                post_trees: [
                    { text: "*Los ojos de Theron brillan con lágrimas de luz* ¡Lo lograste! ¡Escucho su canto de nuevo!", emotion: "joy", speaker: "theron" },
                    { text: "Los árboles cantan tu nombre en su armonía. Eres digno del Cántico.", emotion: "proud", speaker: "theron" },
                    { text: "*extiende las manos y el aire se llena de notas visibles, como hojas de luz*", emotion: "neutral", speaker: "narrator" },
                    { text: "Escucha. Memoriza. El Cántico solo funciona si lo sientes, no si lo recitas.", emotion: "teaching", speaker: "theron" },
                    { text: "*te transmite el Cántico de los Vientos*", emotion: "neutral", speaker: "narrator" },
                    { text: "Ahora puedes abrir el paso a las Islas Flotantes. Pero allí te espera Arxon, el Dragón de Cristal.", emotion: "warning", speaker: "theron" },
                    { text: "Arxon no es malvado... está herido. Los Titanes lo usaron como guardián del fragmento, pero el Vacío lo corrompió parcialmente.", emotion: "sad", speaker: "theron" },
                    { text: "Si puedes purificarlo... quizás ganes un aliado poderoso. Si no... prepárate para la batalla de tu vida.", emotion: "serious", speaker: "theron" },
                    { text: "Y recuerda: en las Islas, el tiempo no fluye como aquí. Un día allí son tres en el mundo real.", emotion: "mysterious", speaker: "theron" },
                    { text: "No te pierdas en sus jardines eternos. Muchos han olvidado volver.", emotion: "warning", speaker: "theron" }
                ]
            },

            // ============================================
            // ELDARI HECHICERO - Aliado Mágico
            // NPC en: Torre de Cristal (después de purificar árboles)
            // Rol: Hechicero que estudia el Núcleo, se une a la party
            // ============================================
            'eldari_hechicero': {
                first: [
                    { text: "*Un elfo joven con túnica azul observa un cristal flotante. Sus ojos reflejan ecuaciones mágicas*", emotion: "neutral", speaker: "narrator" },
                    { text: "Fascinante... el fragmento del Núcleo que llevas resuena a 432 Hz. Exactamente la frecuencia de los Titanes.", emotion: "amazed", speaker: "eldari" },
                    { text: "Perdón. Soy Eldari, estudioso de la Magia Primordial. Me emociono con datos.", emotion: "embarrassed", speaker: "eldari" },
                    { text: "*ajusta sus gafas de cristal mágico* He estado estudiando los cristales oscuros desde que aparecieron.", emotion: "explaining", speaker: "eldari" },
                    { text: "Son inversos del Núcleo. Si el Núcleo es 'creación', los cristales son 'anulación'.", emotion: "explaining", speaker: "eldari" },
                    { text: "Matemáticamente, deberían destruirse mutuamente al contacto. Pero tú llevas ambos sin problema.", emotion: "puzzled", speaker: "eldari" },
                    { text: "*se acerca con curiosidad científica* ¿Puedo...? No, mejor no tocar. Pero necesito entender.", emotion: "excited", speaker: "eldari" },
                    { text: "El Consejo de Aetheria me prohibió investigar. Dicen que es 'demasiado peligroso'.", emotion: "annoyed", speaker: "eldari" },
                    { text: "Pero el conocimiento no es peligroso. La ignorancia sí. Y el Vacío prospera en la ignorancia.", emotion: "passionate", speaker: "eldari" },
                    { text: "Déjame unirme a tu grupo. Puedo analizar los cristales que encuentres, descifrar runas antiguas, optimizar tus hechizos.", emotion: "excited", speaker: "eldari" },
                    { text: "Además... *susurra* he descubierto algo que el Consejo oculta. Los Titanes no sellaron el Vacío por completo.", emotion: "secret", speaker: "eldari" },
                    { text: "Dejaron una puerta. Una pequeña grieta. Por si algún día... necesitaban su poder.", emotion: "mysterious", speaker: "eldari" },
                    { text: "Esa grieta está creciendo. Y alguien la está alimentando a propósito.", emotion: "warning", speaker: "eldari" },
                    { text: "Necesitamos encontrar quién. Y para eso... necesito estar cerca del Núcleo. Cerca de ti.", emotion: "determined", speaker: "eldari" }
                ],
                repeat: [
                    { text: "¿Has encontrado más cristales oscuros? Necesito muestras para mis teorías.", emotion: "excited", speaker: "eldari" },
                    { text: "La grieta crece 0.3% cada día. Tenemos menos tiempo de lo que pensaba.", emotion: "worried", speaker: "eldari" }
                ]
            },

            // ============================================
            // FERRANO GUARDIAN - Aliado Tanque
            // NPC en: Forja de Lyra (después de obtener Espada del Eco)
            // Rol: Guerrero ferrano que busca redimir a su clan
            // ============================================
            'ferrano_guardian': {
                first: [
                    { text: "*Un gigante de piel gris y barba trenzada trabaja el metal. Su martillo deja estelas de luz azul*", emotion: "neutral", speaker: "narrator" },
                    { text: "*sin detenerse* No compro, no vendo, no hablo con extraños. Vete.", emotion: "grumpy", speaker: "ferrano" },
                    { text: "*nota tu espada* Espera... esa hoja. ¿Es acero de ferrano? ¿Quién te la forjó?", emotion: "surprised", speaker: "ferrano" },
                    { text: "Lyra... *su expresión se suaviza* Lyra Herrera. La última de su linaje.", emotion: "nostalgic", speaker: "ferrano" },
                    { text: "Soy Thrain. O lo era. Ahora solo soy un herrero sin clan.", emotion: "bitter", speaker: "ferrano" },
                    { text: "*deja el martillo, revelando una marca de quemadura en forma de cristal oscuro*", emotion: "neutral", speaker: "narrator" },
                    { text: "Mi clan forjó las cadenas que sellaron el Vacío hace mil años. Era nuestro mayor orgullo.", emotion: "proud", speaker: "ferrano" },
                    { text: "Pero hace cincuenta años... *aprieta el puño* uno de los nuestros traicionó a los Titanes. Vendió secretos de la forja a las sombras.", emotion: "angry", speaker: "ferrano" },
                    { text: "Desde entonces, los ferranos somos parias. 'Los que debilitaron el sello'. 'Los que traicionaron al mundo'.", emotion: "sad", speaker: "ferrano" },
                    { text: "Yo no cometí el crimen. Pero llevo su vergüenza. Y juro que la borraré con mi martillo.", emotion: "determined", speaker: "ferrano" },
                    { text: "*te mira con intensidad* Tú llevas el Núcleo. Tú puedes reforzar el sello. Y yo... yo puedo forjar las cadenas nuevas.", emotion: "hopeful", speaker: "ferrano" },
                    { text: "Pero necesito acceso a la Forja Primordial, bajo las Ruinas del Eco. Allí hay metal que solo los Titanes tocaron.", emotion: "explaining", speaker: "ferrano" },
                    { text: "Si me ayudas a llegar... forjaré para ti un escudo que resistirá al Vacío mismo. Lo juro por mi martillo y mi sangre.", emotion: "oath", speaker: "ferrano" },
                    { text: "Y quizás... quizás Lyra y yo podamos restaurar el honor de los ferranos. Juntos.", emotion: "bitter_smile", speaker: "ferrano" }
                ],
                repeat: [
                    { text: "La Forja Primordial espera. Pero no puedo llegar solo. Los espectros me reconocen... me odian.", emotion: "worried", speaker: "ferrano" },
                    { text: "Lyra... ¿ella mencionó mi nombre? No, no importa. Olvídalo.", emotion: "embarrassed", speaker: "ferrano" }
                ]
            },

            // ============================================
            // DRAKARI SOMBRIO - Aliado Oscuro
            // NPC en: Guarida Drakari (después de derrotar Arxon)
            // Rol: Asesino drakari que desafía a su clan, busca redención
            // ============================================
            'drakari_sombrio': {
                first: [
                    { text: "*Una figura encapuchada emerge de las sombras. Sus ojos brillan rojo como brasas. No ataca*", emotion: "neutral", speaker: "narrator" },
                    { text: "Interesante... derrotaste a Arxon sin matarlo. Nadie había mostrado tal... compasión por un guardián corrompido.", emotion: "intrigued", speaker: "drakari" },
                    { text: "Soy Vex. Drakari Sombrío. Exiliado de mi clan por 'debilidad emocional'.", emotion: "bitter", speaker: "drakari" },
                    { text: "*se quita la capucha, revelando escamas rojo-negro y cuernos rotos*", emotion: "neutral", speaker: "narrator" },
                    { text: "Los Drakari creemos que la fuerza lo es todo. Que la compasión es una cadena. Yo solía creer eso.", emotion: "reflective", speaker: "drakari" },
                    { text: "Hasta que vi a mi hermana tocar un cristal oscuro. Vi cómo el Vacío la consumía... y cómo ella sonreía mientras desaparecía.", emotion: "sad", speaker: "drakari" },
                    { text: "Los Drakari no lloran. No muestran debilidad. Pero yo... yo lloré. Y por eso me desterraron.", emotion: "confessing", speaker: "drakari" },
                    { text: "*se acerca, sus garras relucen* Pero el exilio me enseñó algo. El Vacío no teme a los fuertes. Teme a los que no se rinden.", emotion: "determined", speaker: "drakari" },
                    { text: "Tú no te rindes con Arxon. No te rindes con nadie. Eso... eso es verdadera fuerza.", emotion: "inspired", speaker: "drakari" },
                    { text: "Déjame unirme a ti. No como amigo... los Drakari no tenemos amigos. Como aliado. Como herramienta, si prefieres.", emotion: "practical", speaker: "drakari" },
                    { text: "Conozco los caminos secretos del Vacío. Puedo guiarte donde otros no pueden ir. Puedo matar lo que otros no pueden matar.", emotion: "confident", speaker: "drakari" },
                    { text: "Pero a cambio... *su voz se quiebra* cuando enfrentemos al Vacío Eterno... déjame intentar salvar a mi hermana. Aún queda algo de ella. Lo sé.", emotion: "pleading", speaker: "drakari" },
                    { text: "*extiende una garra* ¿Trato? Mi vida por tu causa. Tu fuerza por mi redención.", emotion: "oath", speaker: "drakari" }
                ],
                repeat: [
                    { text: "Los caminos del Vacío cambian cada día. Puedo sentirlos. Déjame guiarte.", emotion: "confident", speaker: "drakari" },
                    { text: "Mi hermana... sigue viva. Puedo sentirla. Débil, pero viva.", emotion: "hopeful", speaker: "drakari" }
                ]
            },

            // ============================================
            // SYLVAN EXPLORADOR - Aliado Ágil
            // NPC en: Bosque Susurrante (después de purificar árboles)
            // Rol: Explorador que conoce los secretos del bosque
            // ============================================
            'sylvan_explorador': {
                first: [
                    { text: "*Un elfo ágil aparece entre las ramas, su arco está hecho de hueso de bestia y cuerda de viento*", emotion: "neutral", speaker: "narrator" },
                    { text: "¡Ah! Un portador del Núcleo que no aplasta flores al caminar. Eso es nuevo.", emotion: "surprised", speaker: "sylvan" },
                    { text: "Soy Fael, Explorador Sylván de los Árboles Eternos. O lo era, hasta que los cristales oscuros empezaron a 'cantar'.", emotion: "bitter", speaker: "sylvan" },
                    { text: "*salta de una rama a otra con gracia inhumana* Los cristales no solo corrompen. También... atraen. Llaman a las bestias.", emotion: "explaining", speaker: "sylvan" },
                    { text: "Los lobos de las sombras no eran agresivos antes. Eran guardianes del bosque. Ahora son... otra cosa.", emotion: "sad", speaker: "sylvan" },
                    { text: "Pero tú purificaste los Árboles Cantores. Eso debilitó la influencia del Vacío en esta zona.", emotion: "grateful", speaker: "sylvan" },
                    { text: "*aterriza frente a ti, examinándote con ojos dorados* Los Sylvans no confiamos fácilmente. Pero los árboles cantan tu nombre ahora.", emotion: "evaluating", speaker: "sylvan" },
                    { text: "Y cuando los árboles cantan... los Sylvans escuchamos. Déjame unirme a tu grupo.", emotion: "loyal", speaker: "sylvan" },
                    { text: "Conozco cada rincón de Aetheria. Los caminos que los mapas no muestran. Los atajos que solo el viento conoce.", emotion: "confident", speaker: "sylvan" },
                    { text: "Además... *susurra* he visto algo en el Bosque Susurrante. Una grieta que no debería existir. Que crece.", emotion: "scared", speaker: "sylvan" },
                    { text: "Creo que alguien la está abriendo a propósito. Alguien que quiere que el Vacío entre.", emotion: "warning", speaker: "sylvan" },
                    { text: "Necesitamos llegar al fondo del bosque. Allí hay un templo olvidado. Quizás respuestas.", emotion: "determined", speaker: "sylvan" },
                    { text: "Pero cuidado... los Espectros Vacío son más numerosos de noche. Y el bosque... el bosque se vuelve diferente cuando oscurece.", emotion: "mysterious", speaker: "sylvan" },
                    { text: "*sonríe* Pero no te preocupes. Conmigo, ni las sombras te encontrarán. Soy el viento que no deja rastro.", emotion: "confident", speaker: "sylvan" }
                ],
                repeat: [
                    { text: "¿Listo para explorar el fondo del bosque? La grieta no espera.", emotion: "ready", speaker: "sylvan" },
                    { text: "He visto huellas cerca del templo. No son de bestias... son de botas. Alguien humano.", emotion: "worried", speaker: "sylvan" }
                ]
            }
        };

        return dialogues[npcId] || { first: [{ text: '...', emotion: 'neutral', speaker: 'npc' }] };
    }

    // ============================================
    // MISIONES SECUNDARIAS
    // ============================================
    getQuests(npcId) {
        const quests = {
            'aldric_anciano': [
                { id: 'main_ruins', name: 'El Eco del Pasado', desc: 'Explora las Ruinas del Eco y encuentra el primer Fragmento del Núcleo.', reward: 'Mapa de las Islas Flotantes' },
                { id: 'main_islands', name: 'Cántico de los Vientos', desc: 'Obtén el Cántico de Theron y viaja a las Islas Flotantes.', reward: 'Segundo Fragmento del Núcleo' }
            ],
            'lyra_herrera': [
                { id: 'forge_echo', name: 'Forja del Eco', desc: 'Trae 5 Escamas de Espectro Vacío y 1 Núcleo de Cristal.', reward: 'Espada del Eco (Legendaria)' },
                { id: 'forge_master', name: 'Maestría Ferrana', desc: 'Trae materiales de cada mazmorra para forjar el set completo.', reward: 'Armadura de Ferrano (Épica)' }
            ],
            'mira_nina': [
                { id: 'lost_ball', name: 'Recuerdos de Infancia', desc: 'Encuentra la pelota roja de Mira en el Bosque Susurrante.', reward: 'Eco de Recuerdo (Cristal Mágico)' },
                { id: 'find_father', name: 'Sombra del Pasado', desc: 'Encuentra al padre de Mira y descubre qué pasó realmente.', reward: 'Amuleto de la Familia (Raro)' }
            ],
            'soren_herido': [
                { id: 'heal_soren', name: 'Luz en la Oscuridad', desc: 'Lleva a Soren al Templo de la Luz para curar su herida.', reward: 'Soren se une a la party' },
                { id: 'deliver_maps', name: 'Informe Explorador', desc: 'Lleva los mapas de Soren a Aldric.', reward: 'Mapa de Cristales Oscuros' }
            ],
            'theron_mistico': [
                { id: 'purify_trees', name: 'Árboles Cantores', desc: 'Purifica 3 Árboles Cantores corrompidos con el Núcleo.', reward: 'Cántico de los Vientos' },
                { id: 'drakari_peace', name: 'Paz con los Drakari', desc: 'Convence a los Drakari de que no eres una amenaza.', reward: 'Acceso a la Guarida Drakari' }
            ]
        };
        return quests[npcId] || [];
    }

    // ============================================
    // MÉTODOS DE CONTROL
    // ============================================
    showLine() {
        const line = this.dialogues.first[this.currentLine] || this.dialogues.repeat[0];
        this.dialogueText.setText(line.text);

        // Cambiar emoción del sprite
        const emotions = {
            'happy': 0xffffaa, 'worried': 0xaaaaff, 'sad': 0xaaaaff,
            'pain': 0xffaaaa, 'angry': 0xff6666, 'neutral': 0xffffff,
            'proud': 0xffddaa, 'curious': 0xaaffaa, 'scared': 0xffaaaa,
            'mysterious': 0xaa88ff, 'determined': 0xff8844, 'joy': 0xffff88,
            'amazed': 0xaaffff, 'blessing': 0xffd700, 'warning': 0xff4444,
            'gift': 0xffd700, 'advice': 0x88ff88, 'oath': 0xff8844,
            'confessing': 0xffaaff, 'inspired': 0xffffaa, 'loyal': 0x88aaff,
            'grateful': 0xffffaa, 'hopeful': 0xaaffff, 'explaining': 0xaaffaa,
            'business': 0xffdd88, 'nostalgic': 0xffddaa, 'embarrassed': 0xffaaff,
            'secret': 0xff88ff, 'teaching': 0x88ff88, 'evaluating': 0xaaffaa,
            'ready': 0x88ff88, 'strict': 0xff8888, 'observant': 0xaaffaa,
            'surprised': 0xffffaa, 'bitter': 0xaaaaaa, 'bitter_smile': 0xffaa88,
            'annoyed': 0xff8888, 'annoyed_affection': 0xffaa88, 'trauma': 0xff4444,
            'question': 0xaaffaa, 'quest': 0xffd700, 'quest_hint': 0xffdd88,
            'pleading': 0xaaffff, 'crying': 0xaaaaff, 'whisper': 0x8888ff,
            'wise': 0xffd700, 'mystical': 0xaa88ff, 'intrigued': 0xaaffaa,
            'reflective': 0xaaaaaa, 'practical': 0xaaaaaa, 'confident': 0x88ff88
        };

        this.npcSprite.setTint(emotions[line.emotion] || 0xffffff);

        // Efecto de narrador (sin sprite)
        if (line.speaker === 'narrator') {
            this.npcSprite.setAlpha(0.3);
            this.dialogueText.setStyle({ fontStyle: 'italic', fill: '#aaa' });
        } else {
            this.npcSprite.setAlpha(1);
            this.dialogueText.setStyle({ fontStyle: 'normal', fill: '#fff' });
        }
    }

    nextLine() {
        this.currentLine++;
        const currentDialogue = this.dialogues.first || this.dialogues.repeat;

        if (this.currentLine >= currentDialogue.length) {
            if (this.quests.length > 0 && !this.showingQuest) {
                this.showQuest();
            } else {
                this.endDialogue();
            }
        } else {
            this.showLine();
        }
    }

    showQuest() {
        this.showingQuest = true;
        const quest = this.quests[0];
        this.dialogueText.setText(
            `[NUEVA MISIÓN]\n` +
            `${quest.name}\n` +
            `${quest.desc}\n` +
            `Recompensa: ${quest.reward}`
        );
        this.dialogueText.setStyle({ fill: '#ffd700', fontStyle: 'bold' });
    }

    endDialogue() {
        this.scene.scene.stop();
        this.scene.scene.resume(this.returnScene);
    }

    draw() {
        // Caja de diálogo
        this.scene.add.rectangle(400, 500, 760, 180, 0x16213e, 0.95)
            .setDepth(100)
            .setStrokeStyle(2, 0x0f3460);

        // Sprite del NPC
        this.npcSprite = this.scene.add.image(100, 480, this.npc.id)
            .setScale(2.5)
            .setDepth(100);

        // Nombre del NPC
        this.scene.add.text(180, 440, this.npc.displayName, {
            fontSize: '16px',
            fill: '#e94560',
            fontFamily: 'monospace',
            fontStyle: 'bold'
        }).setDepth(100);

        // Texto del diálogo
        this.dialogueText = this.scene.add.text(180, 470, '', {
            fontSize: '14px',
            fill: '#fff',
            fontFamily: 'monospace',
            wordWrap: { width: 580 }
        }).setDepth(100);

        // Indicador continuar
        this.continueText = this.scene.add.text(750, 560, '▼', {
            fontSize: '20px',
            fill: '#e94560'
        }).setDepth(100).setOrigin(0.5);

        this.scene.tweens.add({
            targets: this.continueText,
            y: 570,
            duration: 500,
            yoyo: true,
            repeat: -1
        });

        this.showLine();

        // Input
        this.scene.input.keyboard.on('keydown-ENTER', () => {
            this.nextLine();
        });
    }
}
