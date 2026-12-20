/* ==========================================================================
   VECTOR DIAGRAMS (SVG) — Stack/Heap, Inheritance, Polymorphism, UML & XO
   Theme-aware via CSS classes defined in css/components.css
   ========================================================================== */

export const DIAGRAMS = {
  "stack-heap": {
    caption: "Pile (Stack) : stocke les primitifs et les références (adresses). Tas (Heap) : stocke les objets créés avec new. Ici, c1 et c2 pointent vers la MÊME instance (@0x4A2).",
    svg: `
      <svg class="uml-svg" viewBox="0 0 740 250" width="740" height="250" role="img" aria-label="Schéma mémoire Stack vs Heap en Java">
        <defs>
          <marker id="arrow-ref" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" class="uml-head-filled" />
          </marker>
        </defs>

        <!-- STACK -->
        <rect x="20" y="16" width="265" height="218" rx="8" class="uml-box" />
        <rect x="21" y="17" width="263" height="32" rx="7" class="uml-header-bg" />
        <line x1="20" y1="49" x2="285" y2="49" class="uml-divider" />
        <text x="152" y="38" text-anchor="middle" class="uml-title">PILE (Stack) — Cadre main()</text>

        <!-- Primitive -->
        <rect x="38" y="64" width="228" height="38" rx="5" class="uml-accent-box" />
        <text x="50" y="88" class="uml-member">int annee = 2026</text>

        <!-- Ref c1 -->
        <rect x="38" y="114" width="228" height="38" rx="5" class="uml-accent-box" />
        <text x="50" y="138" class="uml-member">Compte c1 = @0x4A2</text>

        <!-- Ref c2 = c1 -->
        <rect x="38" y="164" width="228" height="38" rx="5" class="uml-accent-box" />
        <text x="50" y="188" class="uml-member">Compte c2 = @0x4A2</text>

        <!-- HEAP -->
        <rect x="355" y="16" width="365" height="218" rx="8" class="uml-box" />
        <rect x="356" y="17" width="363" height="32" rx="7" class="uml-header-bg" />
        <line x1="355" y1="49" x2="720" y2="49" class="uml-divider" />
        <text x="537" y="38" text-anchor="middle" class="uml-title">TAS (Heap) — Instances (new)</text>

        <!-- Object @0x4A2 -->
        <rect x="405" y="72" width="280" height="92" rx="7" class="uml-heap-box" />
        <text x="420" y="95" class="uml-title">Instance Compte  [@0x4A2]</text>
        <line x1="405" y1="104" x2="685" y2="104" class="uml-divider" />
        <text x="420" y="126" class="uml-member">titulaire : "Lina"</text>
        <text x="420" y="147" class="uml-member">solde     : 1800.0</text>

        <!-- Unreferenced object -->
        <rect x="405" y="178" width="280" height="42" rx="6" class="uml-box" stroke-dasharray="4 3" opacity="0.68" />
        <text x="420" y="203" class="uml-note-text">Objet sans référence → éligible au Garbage Collector</text>

        <!-- Reference Arrows -->
        <path d="M 266 133 C 325 133, 345 108, 402 108" class="uml-line" marker-end="url(#arrow-ref)" />
        <path d="M 266 183 C 330 183, 345 132, 402 132" class="uml-line" marker-end="url(#arrow-ref)" />
      </svg>
    `
  },

  "inheritance-employe": {
    caption: "Généralisation UML (flèche fermée vide —▷ pointant vers la super-classe). Ingenieur et Manager héritent des membres non privés d'Employe.",
    svg: `
      <svg class="uml-svg" viewBox="0 0 680 275" width="680" height="275" role="img" aria-label="Diagramme UML d'héritage Employe">
        <!-- Superclass Employe -->
        <rect x="210" y="14" width="260" height="102" rx="4" class="uml-box" />
        <rect x="211" y="15" width="258" height="28" class="uml-header-bg" />
        <text x="340" y="34" text-anchor="middle" class="uml-title">Employe</text>
        <line x1="210" y1="43" x2="470" y2="43" class="uml-divider" />
        <text x="222" y="62" class="uml-member"># nom : String</text>
        <text x="222" y="80" class="uml-member"># salaireBase : double</text>
        <line x1="210" y1="90" x2="470" y2="90" class="uml-divider" />
        <text x="222" y="108" class="uml-member">+ calculerSalaire() : double</text>

        <!-- Subclass Ingenieur -->
        <rect x="35" y="168" width="275" height="92" rx="4" class="uml-box" />
        <rect x="36" y="169" width="273" height="28" class="uml-header-bg" />
        <text x="172" y="188" text-anchor="middle" class="uml-title">Ingenieur</text>
        <line x1="35" y1="197" x2="310" y2="197" class="uml-divider" />
        <text x="47" y="216" class="uml-member">- specialite : String</text>
        <line x1="35" y1="228" x2="310" y2="228" class="uml-divider" />
        <text x="47" y="248" class="uml-member">+ calculerSalaire() : double</text>

        <!-- Subclass Manager -->
        <rect x="370" y="168" width="275" height="92" rx="4" class="uml-box" />
        <rect x="371" y="169" width="273" height="28" class="uml-header-bg" />
        <text x="507" y="188" text-anchor="middle" class="uml-title">Manager</text>
        <line x1="370" y1="197" x2="645" y2="197" class="uml-divider" />
        <text x="382" y="216" class="uml-member">- primeEquipe : double</text>
        <line x1="370" y1="228" x2="645" y2="228" class="uml-divider" />
        <text x="382" y="248" class="uml-member">+ calculerSalaire() : double</text>

        <!-- Inheritance connectors + hollow triangle -->
        <path d="M 172 168 L 172 142 L 507 142 L 507 168" class="uml-line" />
        <line x1="340" y1="142" x2="340" y2="128" class="uml-line" />
        <polygon points="340,117 333,129 347,129" class="uml-head-open" />
      </svg>
    `
  },

  "polymorphism-binding": {
    caption: "Règle d'or : le compilateur vérifie l'appel sur le TYPE DÉCLARÉ (Forme), mais la JVM exécute la méthode redéfinie du TYPE RÉEL (Cercle ou Rectangle) à l'exécution.",
    svg: `
      <svg class="uml-svg" viewBox="0 0 730 195" width="730" height="195" role="img" aria-label="Type déclaré vs Type réel en liaison dynamique">
        <defs>
          <marker id="arrow-poly" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" class="uml-head-filled" />
          </marker>
        </defs>

        <!-- Compile-time box -->
        <rect x="20" y="22" width="305" height="150" rx="8" class="uml-accent-box" />
        <text x="38" y="48" class="uml-title">1. Compilation (Type Déclaré)</text>
        <line x1="20" y1="60" x2="325" y2="60" class="uml-divider" />
        <text x="38" y="88" class="uml-member">Forme f = new Cercle(3.0);</text>
        <text x="38" y="116" class="uml-note-text">✓ f.aire() autorisé (existe dans Forme)</text>
        <text x="38" y="140" class="uml-note-text">✗ f.getRayon() refusé sans cast</text>

        <!-- Runtime box -->
        <rect x="405" y="22" width="305" height="150" rx="8" class="uml-heap-box" />
        <text x="423" y="48" class="uml-title">2. Exécution JVM (Type Réel)</text>
        <line x1="405" y1="60" x2="710" y2="60" class="uml-divider" />
        <text x="423" y="88" class="uml-member">Objet réel en mémoire : Cercle</text>
        <text x="423" y="116" class="uml-note-text">→ Liaison dynamique (Dynamic Binding)</text>
        <text x="423" y="140" class="uml-member">Exécute Cercle.aire() → 28.27</text>

        <line x1="326" y1="97" x2="401" y2="97" class="uml-line" marker-end="url(#arrow-poly)" />
      </svg>
    `
  },

  "uml-relations-overview": {
    caption: "Synthèse visuelle des relations UML : Héritage (—▷), Réalisation (- - ▷), Composition forte (◆— cycle de vie lié) et Agrégation/Association (◇— / —>).",
    svg: `
      <svg class="uml-svg" viewBox="0 0 810 285" width="810" height="285" role="img" aria-label="Exemple complet de diagramme de classes UML">
        <!-- Interface Facturable -->
        <rect x="20" y="18" width="225" height="78" rx="4" class="uml-box" />
        <rect x="21" y="19" width="223" height="38" class="uml-header-bg" />
        <text x="132" y="34" text-anchor="middle" class="uml-stereo">«interface»</text>
        <text x="132" y="50" text-anchor="middle" class="uml-title">Facturable</text>
        <line x1="20" y1="57" x2="245" y2="57" class="uml-divider" />
        <text x="32" y="78" class="uml-member">+ montantTTC() : double</text>

        <!-- Ordonnance -->
        <rect x="20" y="162" width="225" height="102" rx="4" class="uml-box" />
        <rect x="21" y="163" width="223" height="28" class="uml-header-bg" />
        <text x="132" y="182" text-anchor="middle" class="uml-title">Ordonnance</text>
        <line x1="20" y1="191" x2="245" y2="191" class="uml-divider" />
        <text x="32" y="210" class="uml-member">- date : LocalDate</text>
        <line x1="20" y1="221" x2="245" y2="221" class="uml-divider" />
        <text x="32" y="240" class="uml-member">+ ajouterLigne(...) : void</text>
        <text x="32" y="256" class="uml-member">+ montantTTC() : double</text>

        <!-- Realization dashed arrow Ordonnance ..|> Facturable -->
        <line x1="132" y1="162" x2="132" y2="109" class="uml-dashed" />
        <polygon points="132,97 125,109 139,109" class="uml-head-open" />

        <!-- LigneOrdonnance -->
        <rect x="315" y="162" width="225" height="96" rx="4" class="uml-box" />
        <rect x="316" y="163" width="223" height="28" class="uml-header-bg" />
        <text x="427" y="182" text-anchor="middle" class="uml-title">LigneOrdonnance</text>
        <line x1="315" y1="191" x2="540" y2="191" class="uml-divider" />
        <text x="327" y="211" class="uml-member">- quantite : int</text>
        <text x="327" y="229" class="uml-member">- posologie : String</text>

        <!-- Composition Ordonnance ◆— 1..* LigneOrdonnance -->
        <polygon points="246,210 256,204 266,210 256,216" class="uml-head-filled" />
        <line x1="266" y1="210" x2="315" y2="210" class="uml-line" />
        <text x="268" y="200" class="uml-note-text">1</text>
        <text x="289" y="200" class="uml-note-text">1..*</text>

        <!-- Medicament -->
        <rect x="605" y="162" width="185" height="96" rx="4" class="uml-box" />
        <rect x="606" y="163" width="183" height="28" class="uml-header-bg" />
        <text x="697" y="182" text-anchor="middle" class="uml-title">Medicament</text>
        <line x1="605" y1="191" x2="790" y2="191" class="uml-divider" />
        <text x="617" y="211" class="uml-member">- code : String</text>
        <text x="617" y="229" class="uml-member">- prix : double</text>

        <!-- Directed Association LigneOrdonnance —> 1 Medicament -->
        <line x1="540" y1="210" x2="603" y2="210" class="uml-line" />
        <polyline points="595,204 604,210 595,216" class="uml-line" />
        <text x="548" y="200" class="uml-note-text">*</text>
        <text x="588" y="200" class="uml-note-text">1</text>

        <!-- Abstract Personne & Medecin -->
        <rect x="300" y="18" width="225" height="84" rx="4" class="uml-box" />
        <rect x="301" y="19" width="223" height="28" class="uml-header-bg" />
        <text x="412" y="38" text-anchor="middle" class="uml-title uml-italic">Personne</text>
        <line x1="300" y1="47" x2="525" y2="47" class="uml-divider" />
        <text x="312" y="67" class="uml-member"># nom : String</text>
        <text x="312" y="86" class="uml-member uml-italic">+ afficherProfil() : void</text>

        <rect x="570" y="18" width="220" height="84" rx="4" class="uml-box" />
        <rect x="571" y="19" width="218" height="28" class="uml-header-bg" />
        <text x="680" y="38" text-anchor="middle" class="uml-title">Medecin</text>
        <line x1="570" y1="47" x2="790" y2="47" class="uml-divider" />
        <text x="582" y="67" class="uml-member">- specialite : String</text>
        <text x="582" y="86" class="uml-member">+ afficherProfil() : void</text>

        <!-- Medecin —▷ Personne -->
        <line x1="570" y1="58" x2="538" y2="58" class="uml-line" />
        <polygon points="526,58 538,51 538,65" class="uml-head-open" />
      </svg>
    `
  },

  "xo-architecture-uml": {
    caption: "Diagramme de classes UML du projet XO : Game orchestre la partie par composition d'un Board (1) et de deux instances de Player (player1, player2), tandis que currentPlayer référence le joueur actif.",
    svg: `
      <svg class="uml-svg" viewBox="0 0 885 265" width="885" height="265" role="img" aria-label="Diagramme de classes UML du projet XO (Player, Game, Board)">
        <!-- Class Player -->
        <rect x="16" y="42" width="230" height="158" rx="4" class="uml-box" />
        <rect x="17" y="43" width="228" height="28" class="uml-header-bg" />
        <text x="131" y="62" text-anchor="middle" class="uml-title">Player</text>
        <line x1="16" y1="71" x2="246" y2="71" class="uml-divider" />
        <text x="28" y="92" class="uml-member">- name : String</text>
        <text x="28" y="111" class="uml-member">- symbol : char</text>
        <line x1="16" y1="123" x2="246" y2="123" class="uml-divider" />
        <text x="28" y="144" class="uml-member">+ Player(name, symbol)</text>
        <text x="28" y="163" class="uml-member">+ getName() : String</text>
        <text x="28" y="182" class="uml-member">+ getSymbol() : char</text>

        <!-- Class Game -->
        <rect x="316" y="18" width="256" height="222" rx="4" class="uml-box" />
        <rect x="317" y="19" width="254" height="28" class="uml-header-bg" />
        <text x="444" y="38" text-anchor="middle" class="uml-title">Game</text>
        <line x1="316" y1="47" x2="572" y2="47" class="uml-divider" />
        <text x="328" y="67" class="uml-member">- board : Board</text>
        <text x="328" y="85" class="uml-member">- player1 : Player</text>
        <text x="328" y="103" class="uml-member">- player2 : Player</text>
        <text x="328" y="121" class="uml-member">- currentPlayer : Player</text>
        <text x="328" y="139" class="uml-member">- scanner : Scanner</text>
        <line x1="316" y1="150" x2="572" y2="150" class="uml-divider" />
        <text x="328" y="170" class="uml-member">+ Game(p1Name, p2Name)</text>
        <text x="328" y="188" class="uml-member">+ start() : void</text>
        <text x="328" y="206" class="uml-member">- switchPlayer() : void</text>
        <text x="328" y="224" class="uml-member" text-decoration="underline">+ main(args : String[]) : void</text>

        <!-- Composition Game ◆— 2 Player -->
        <polygon points="316,102 306,96 296,102 306,108" class="uml-head-filled" />
        <line x1="296" y1="102" x2="246" y2="102" class="uml-line" />
        <text x="255" y="93" class="uml-note-text">2</text>

        <!-- Directed ref currentPlayer —> 1 Player -->
        <line x1="316" y1="156" x2="248" y2="156" class="uml-dashed" />
        <polyline points="256,150 247,156 256,162" class="uml-line" />
        <text x="262" y="147" class="uml-note-text">1</text>

        <!-- Class Board -->
        <rect x="622" y="22" width="248" height="214" rx="4" class="uml-box" />
        <rect x="623" y="23" width="246" height="28" class="uml-header-bg" />
        <text x="746" y="42" text-anchor="middle" class="uml-title">Board</text>
        <line x1="622" y1="51" x2="870" y2="51" class="uml-divider" />
        <text x="634" y="72" class="uml-member">- grid : char[3][3]</text>
        <text x="634" y="90" class="uml-member">- moveCount : int</text>
        <line x1="622" y1="101" x2="870" y2="101" class="uml-divider" />
        <text x="634" y="121" class="uml-member">+ Board()</text>
        <text x="634" y="139" class="uml-member">+ initializeBoard() : void</text>
        <text x="634" y="157" class="uml-member">+ displayBoard() : void</text>
        <text x="634" y="175" class="uml-member">+ placeMove(r, c, s) : boolean</text>
        <text x="634" y="193" class="uml-member">+ checkWin(s) : boolean</text>
        <text x="634" y="211" class="uml-member">+ isFull() : boolean</text>

        <!-- Composition Game ◆— 1 Board -->
        <polygon points="572,118 582,112 592,118 582,124" class="uml-head-filled" />
        <line x1="592" y1="118" x2="622" y2="118" class="uml-line" />
        <text x="604" y="109" class="uml-note-text">1</text>
      </svg>
    `
  }
};

/* ==========================================================================
   5-STEP INTERACTIVE STACK VS HEAP EXECUTION VISUALIZER (Module 02)
   ========================================================================== */
export const STACK_HEAP_CODE_LINES = [
  '1  int annee = 2026;',
  '2  Compte c1 = new Compte("Lina", 1800.0);',
  '3  Compte c2 = c1;                         // Aliasing',
  '4  c2.deposer(200.0);                      // Mutation sur le Heap',
  '5  c2 = new Compte("Amine", 500.0);        // Réaffectation de c2',
  '6  c1 = null;                              // @0x4A2 éligible au GC'
];

export const STACK_HEAP_STEPS = [
  {
    label: "1. Instanciation (new)",
    activeLine: 1,
    explanation: "new Compte(\"Lina\", 1800.0) alloue l'instance @0x4A2 dans le Tas (Heap) et range son adresse dans la variable locale c1 sur la Pile (Stack).",
    svg: `
      <svg class="uml-svg" viewBox="0 0 740 235" width="740" height="235" role="img" aria-label="Étape 1 : allocation de c1 sur le Heap">
        <defs>
          <marker id="sh-arr-1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" class="uml-head-filled" />
          </marker>
        </defs>
        <rect x="20" y="14" width="265" height="206" rx="8" class="uml-box" />
        <rect x="21" y="15" width="263" height="30" rx="7" class="uml-header-bg" />
        <line x1="20" y1="45" x2="285" y2="45" class="uml-divider" />
        <text x="152" y="35" text-anchor="middle" class="uml-title">PILE (Stack) — main()</text>

        <rect x="38" y="60" width="228" height="36" rx="5" class="uml-box" />
        <text x="50" y="83" class="uml-member">int annee = 2026</text>

        <rect x="38" y="108" width="228" height="36" rx="5" class="uml-accent-box" />
        <text x="50" y="131" class="uml-member">Compte c1 = @0x4A2</text>

        <rect x="355" y="14" width="365" height="206" rx="8" class="uml-box" />
        <rect x="356" y="15" width="363" height="30" rx="7" class="uml-header-bg" />
        <line x1="355" y1="45" x2="720" y2="45" class="uml-divider" />
        <text x="537" y="35" text-anchor="middle" class="uml-title">TAS (Heap) — Objets</text>

        <rect x="405" y="66" width="280" height="76" rx="7" class="uml-heap-box" />
        <text x="420" y="87" class="uml-title">Compte [@0x4A2]</text>
        <line x1="405" y1="95" x2="685" y2="95" class="uml-divider" />
        <text x="420" y="114" class="uml-member">titulaire : "Lina"</text>
        <text x="420" y="132" class="uml-member">solde     : 1800.0</text>

        <path d="M 266 126 C 325 126, 345 102, 402 102" class="uml-line" marker-end="url(#sh-arr-1)" />
      </svg>
    `
  },
  {
    label: "2. Aliasing (c2 = c1)",
    activeLine: 2,
    explanation: "Compte c2 = c1 copie UNIQUEMENT l'adresse @0x4A2 sur la Pile. Il n'y a toujours qu'UN SEUL objet Compte dans le Tas, partagé par c1 et c2 !",
    svg: `
      <svg class="uml-svg" viewBox="0 0 740 235" width="740" height="235" role="img" aria-label="Étape 2 : aliasing c2 = c1">
        <defs>
          <marker id="sh-arr-2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" class="uml-head-filled" />
          </marker>
        </defs>
        <rect x="20" y="14" width="265" height="206" rx="8" class="uml-box" />
        <rect x="21" y="15" width="263" height="30" rx="7" class="uml-header-bg" />
        <line x1="20" y1="45" x2="285" y2="45" class="uml-divider" />
        <text x="152" y="35" text-anchor="middle" class="uml-title">PILE (Stack) — main()</text>

        <rect x="38" y="60" width="228" height="36" rx="5" class="uml-box" />
        <text x="50" y="83" class="uml-member">int annee = 2026</text>

        <rect x="38" y="108" width="228" height="36" rx="5" class="uml-box" />
        <text x="50" y="131" class="uml-member">Compte c1 = @0x4A2</text>

        <rect x="38" y="156" width="228" height="36" rx="5" class="uml-accent-box" />
        <text x="50" y="179" class="uml-member">Compte c2 = @0x4A2</text>

        <rect x="355" y="14" width="365" height="206" rx="8" class="uml-box" />
        <rect x="356" y="15" width="363" height="30" rx="7" class="uml-header-bg" />
        <line x1="355" y1="45" x2="720" y2="45" class="uml-divider" />
        <text x="537" y="35" text-anchor="middle" class="uml-title">TAS (Heap) — 1 seul objet !</text>

        <rect x="405" y="66" width="280" height="76" rx="7" class="uml-heap-box" />
        <text x="420" y="87" class="uml-title">Compte [@0x4A2]</text>
        <line x1="405" y1="95" x2="685" y2="95" class="uml-divider" />
        <text x="420" y="114" class="uml-member">titulaire : "Lina"</text>
        <text x="420" y="132" class="uml-member">solde     : 1800.0</text>

        <path d="M 266 126 C 325 126, 345 96, 402 96" class="uml-line" marker-end="url(#sh-arr-2)" />
        <path d="M 266 174 C 330 174, 345 118, 402 118" class="uml-line" marker-end="url(#sh-arr-2)" />
      </svg>
    `
  },
  {
    label: "3. Mutation (c2.deposer)",
    activeLine: 3,
    explanation: "c2.deposer(200.0) suit la flèche @0x4A2 et modifie le solde à 2000.0 sur le Tas. Comme c1 pointe aussi vers @0x4A2, c1.solde vaut immédiatement 2000.0 !",
    svg: `
      <svg class="uml-svg" viewBox="0 0 740 235" width="740" height="235" role="img" aria-label="Étape 3 : mutation partagée de @0x4A2">
        <defs>
          <marker id="sh-arr-3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" class="uml-head-filled" />
          </marker>
        </defs>
        <rect x="20" y="14" width="265" height="206" rx="8" class="uml-box" />
        <rect x="21" y="15" width="263" height="30" rx="7" class="uml-header-bg" />
        <line x1="20" y1="45" x2="285" y2="45" class="uml-divider" />
        <text x="152" y="35" text-anchor="middle" class="uml-title">PILE (Stack) — main()</text>

        <rect x="38" y="60" width="228" height="36" rx="5" class="uml-box" />
        <text x="50" y="83" class="uml-member">int annee = 2026</text>

        <rect x="38" y="108" width="228" height="36" rx="5" class="uml-box" />
        <text x="50" y="131" class="uml-member">Compte c1 = @0x4A2</text>

        <rect x="38" y="156" width="228" height="36" rx="5" class="uml-box" />
        <text x="50" y="179" class="uml-member">Compte c2 = @0x4A2</text>

        <rect x="355" y="14" width="365" height="206" rx="8" class="uml-box" />
        <rect x="356" y="15" width="363" height="30" rx="7" class="uml-header-bg" />
        <line x1="355" y1="45" x2="720" y2="45" class="uml-divider" />
        <text x="537" y="35" text-anchor="middle" class="uml-title">TAS (Heap) — État modifié</text>

        <rect x="405" y="66" width="280" height="76" rx="7" class="uml-accent-box" />
        <text x="420" y="87" class="uml-title">Compte [@0x4A2]</text>
        <line x1="405" y1="95" x2="685" y2="95" class="uml-divider" />
        <text x="420" y="114" class="uml-member">titulaire : "Lina"</text>
        <text x="420" y="132" class="uml-member" font-weight="700">solde     : 2000.0  (+200)</text>

        <path d="M 266 126 C 325 126, 345 96, 402 96" class="uml-line" marker-end="url(#sh-arr-3)" />
        <path d="M 266 174 C 330 174, 345 118, 402 118" class="uml-line" marker-end="url(#sh-arr-3)" />
      </svg>
    `
  },
  {
    label: "4. Réaffectation (c2 = new)",
    activeLine: 4,
    explanation: "c2 = new Compte(\"Amine\", 500.0) alloue un SECOND objet [@0x8F0] et redirige uniquement la flèche de c2. L'objet de c1 (Lina, 2000.0) reste intact !",
    svg: `
      <svg class="uml-svg" viewBox="0 0 740 235" width="740" height="235" role="img" aria-label="Étape 4 : réaffectation de c2 vers un nouvel objet">
        <defs>
          <marker id="sh-arr-4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" class="uml-head-filled" />
          </marker>
        </defs>
        <rect x="20" y="14" width="265" height="206" rx="8" class="uml-box" />
        <rect x="21" y="15" width="263" height="30" rx="7" class="uml-header-bg" />
        <line x1="20" y1="45" x2="285" y2="45" class="uml-divider" />
        <text x="152" y="35" text-anchor="middle" class="uml-title">PILE (Stack) — main()</text>

        <rect x="38" y="60" width="228" height="36" rx="5" class="uml-box" />
        <text x="50" y="83" class="uml-member">int annee = 2026</text>

        <rect x="38" y="108" width="228" height="36" rx="5" class="uml-box" />
        <text x="50" y="131" class="uml-member">Compte c1 = @0x4A2</text>

        <rect x="38" y="156" width="228" height="36" rx="5" class="uml-accent-box" />
        <text x="50" y="179" class="uml-member">Compte c2 = @0x8F0</text>

        <rect x="355" y="14" width="365" height="206" rx="8" class="uml-box" />
        <rect x="356" y="15" width="363" height="30" rx="7" class="uml-header-bg" />
        <line x1="355" y1="45" x2="720" y2="45" class="uml-divider" />
        <text x="537" y="35" text-anchor="middle" class="uml-title">TAS (Heap) — 2 objets distincts</text>

        <rect x="405" y="54" width="280" height="72" rx="7" class="uml-box" />
        <text x="420" y="73" class="uml-title">Compte [@0x4A2]</text>
        <line x1="405" y1="80" x2="685" y2="80" class="uml-divider" />
        <text x="420" y="98" class="uml-member">titulaire : "Lina"</text>
        <text x="420" y="115" class="uml-member">solde     : 2000.0</text>

        <rect x="405" y="138" width="280" height="72" rx="7" class="uml-heap-box" />
        <text x="420" y="157" class="uml-title">Compte [@0x8F0]</text>
        <line x1="405" y1="164" x2="685" y2="164" class="uml-divider" />
        <text x="420" y="182" class="uml-member">titulaire : "Amine"</text>
        <text x="420" y="199" class="uml-member">solde     : 500.0</text>

        <path d="M 266 126 C 325 126, 345 90, 402 90" class="uml-line" marker-end="url(#sh-arr-4)" />
        <path d="M 266 174 C 330 174, 345 174, 402 174" class="uml-line" marker-end="url(#sh-arr-4)" />
      </svg>
    `
  },
  {
    label: "5. c1 = null & Garbage Collector",
    activeLine: 5,
    explanation: "c1 = null coupe la dernière référence pointant vers @0x4A2. Devenu inatteignable depuis la Pile, l'objet @0x4A2 sera automatiquement recyclé par le Garbage Collector !",
    svg: `
      <svg class="uml-svg" viewBox="0 0 740 235" width="740" height="235" role="img" aria-label="Étape 5 : c1 = null et Garbage Collector">
        <defs>
          <marker id="sh-arr-5" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" class="uml-head-filled" />
          </marker>
        </defs>
        <rect x="20" y="14" width="265" height="206" rx="8" class="uml-box" />
        <rect x="21" y="15" width="263" height="30" rx="7" class="uml-header-bg" />
        <line x1="20" y1="45" x2="285" y2="45" class="uml-divider" />
        <text x="152" y="35" text-anchor="middle" class="uml-title">PILE (Stack) — main()</text>

        <rect x="38" y="60" width="228" height="36" rx="5" class="uml-box" />
        <text x="50" y="83" class="uml-member">int annee = 2026</text>

        <rect x="38" y="108" width="228" height="36" rx="5" class="uml-accent-box" />
        <text x="50" y="131" class="uml-member">Compte c1 = null</text>

        <rect x="38" y="156" width="228" height="36" rx="5" class="uml-box" />
        <text x="50" y="179" class="uml-member">Compte c2 = @0x8F0</text>

        <rect x="355" y="14" width="365" height="206" rx="8" class="uml-box" />
        <rect x="356" y="15" width="363" height="30" rx="7" class="uml-header-bg" />
        <line x1="355" y1="45" x2="720" y2="45" class="uml-divider" />
        <text x="537" y="35" text-anchor="middle" class="uml-title">TAS (Heap) — Nettoyage GC</text>

        <rect x="405" y="54" width="280" height="72" rx="7" class="uml-box" stroke-dasharray="5 4" opacity="0.52" />
        <text x="420" y="75" class="uml-title" opacity="0.6">Compte [@0x4A2] — Orphelin</text>
        <text x="420" y="102" class="uml-note-text">0 référence → éligible au Garbage Collector</text>

        <rect x="405" y="138" width="280" height="72" rx="7" class="uml-heap-box" />
        <text x="420" y="157" class="uml-title">Compte [@0x8F0]</text>
        <line x1="405" y1="164" x2="685" y2="164" class="uml-divider" />
        <text x="420" y="182" class="uml-member">titulaire : "Amine"</text>
        <text x="420" y="199" class="uml-member">solde     : 500.0</text>

        <path d="M 266 174 C 330 174, 345 174, 402 174" class="uml-line" marker-end="url(#sh-arr-5)" />
      </svg>
    `
  }
];

/* ==========================================================================
   INTERACTIVE "UML → SQUELETTE JAVA" TRAINER (Module 11)
   ========================================================================== */
export const UML_TRANSLATION_CASES = [
  {
    id: "uml-ex-1",
    tabLabel: "1. Composition 1..* & Association",
    prompt: "Traduisez en Java : Commande (- date : String) est composée exclusivement de 1..* LigneCommande (- quantite : int), et chaque LigneCommande pointe vers exactement 1 Produit.",
    checkpoints: [
      "Utiliser une List<LigneCommande> privée et final instanciée à l'intérieur de Commande (composition ◆—).",
      "Référencer private Produit produit; dans LigneCommande (et surtout PAS d'attribut int idProduit !)."
    ],
    javaCode: `import java.util.ArrayList;
import java.util.List;

public class Commande {
    private String date;
    // Composition ◆— 1..* : cycle de vie contrôlé par Commande
    private final List<LigneCommande> lignes = new ArrayList<>();

    public Commande(String date, int qteInitiale, Produit premierProduit) {
        this.date = date;
        ajouterLigne(qteInitiale, premierProduit); // Garantit le "1..*" !
    }

    public void ajouterLigne(int quantite, Produit produit) {
        this.lignes.add(new LigneCommande(quantite, produit));
    }
}

class LigneCommande {
    private int quantite;
    private Produit produit; // Association orientée ———> [1] Produit

    public LigneCommande(int quantite, Produit produit) {
        this.quantite = quantite;
        this.produit = produit;
    }
}`
  },
  {
    id: "uml-ex-2",
    tabLabel: "2. Classe Abstraite + Interface",
    prompt: "Traduisez : Capteur (italique, # id : String, + lire() : double en italique) a pour sous-classe CapteurTemp (- unite : String), qui réalise également «interface» Exportable (+ exporter() : String).",
    checkpoints: [
      "Déclarer public abstract class Capteur avec public abstract double lire();.",
      "Combiner extends Capteur implements Exportable et garder public sur lire() et exporter() !"
    ],
    javaCode: `public interface Exportable {
    String exporter(); // Implicitement public abstract
}

public abstract class Capteur {
    protected String id; // # en UML

    public Capteur(String id) {
        this.id = id;
    }

    public abstract double lire(); // Italique en UML
}

public class CapteurTemp extends Capteur implements Exportable {
    private String unite;

    public CapteurTemp(String id, String unite) {
        super(id); // Appel obligatoire au constructeur parent
        this.unite = unite;
    }

    @Override
    public double lire() { return 23.5; }

    @Override
    public String exporter() { return id + ":" + lire() + unite; }
}`
  },
  {
    id: "uml-ex-3",
    tabLabel: "3. Association réflexive & Dépendance",
    prompt: "Traduisez : Employe (- nom : String) possède une association réflexive orientée 'superieur' (0..1) vers Employe, et une dépendance (- - ->) vers SimulateurImpots lors du calcul du salaire net.",
    checkpoints: [
      "Traduire le rôle réflexif 'superieur (0..1)' par un attribut private Employe superieur; (peut valoir null pour le PDG).",
      "Traduire la dépendance (- - ->) par un simple paramètre de méthode : aucun attribut SimulateurImpots dans Employe !"
    ],
    javaCode: `public class Employe {
    private String nom;
    // Association réflexive (0..1) identifiée par son nom de rôle UML :
    private Employe superieur;

    public Employe(String nom, Employe superieur) {
        this.nom = nom;
        this.superieur = superieur; // null si 0 supérieur
    }

    // Dépendance (- - ->) : usage ponctuel en paramètre, pas d'attribut !
    public double calculerNet(SimulateurImpots simulateur, double brut) {
        return brut - simulateur.calculerRetenue(brut);
    }
}`
  }
];
