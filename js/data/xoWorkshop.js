/* ==========================================================================
   ATELIER PRATIQUE — Projet XO (Morpion Console 2 Joueurs : Player, Board, Game)
   Basé sur XO.zip, structuré en 4 étapes progressives + recul critique POO.
   ========================================================================== */

export const XO_WORKSHOP_META = {
  title: "Projet Pratique : Jeu XO (Morpion) en Terminal",
  subtitle: "Atelier guidé pas-à-pas (Humain vs. Humain) autour des 3 classes Player, Board et Game pour appliquer l'encapsulation, la composition UML et les références d'objets.",
  zipUrl: "./downloads/XO.zip",
  diagramId: "xo-architecture-uml"
};

export const XO_STEPS = [
  /* ------------------------------------------------------------------------
     ÉTAPE 1 — Architecture UML & Classe Player
     ------------------------------------------------------------------------ */
  {
    id: "etape-1",
    number: "Étape 1",
    shortTitle: "Architecture UML & Classe Player",
    title: "Étape 1 — Architecture Orientée Objet (UML) & Classe Player",
    goal: "Découper le jeu XO en 3 classes cohérentes (Player, Board, Game) et coder la première brique encapsulée : Player.",
    concepts: ["Diagramme de classes UML", "Responsabilité unique", "Encapsulation (private)", "Constructeur & this", "Accesseurs (getters)"],
    introHtml: `
      <p>Plutôt que d'écrire tout le Morpion dans une seule méthode <code>main()</code> procédurale, notre projet <strong>XO</strong> répartit les responsabilités entre <strong>3 classes complémentaires</strong> :</p>
      <ul>
        <li><code>Player</code> : représente un joueur humain avec son nom (<code>name</code>) et son pion (<code>symbol</code> : <code>'X'</code> ou <code>'O'</code>).</li>
        <li><code>Board</code> : encapsule la grille <code>3×3</code> (<code>char[][] grid</code>), compte les coups joués (<code>moveCount</code>), affiche le plateau et vérifie les règles (coup valide, victoire, match nul).</li>
        <li><code>Game</code> : crée le plateau et les deux joueurs (<em>composition forte</em>), maintient une référence <code>currentPlayer</code> vers le joueur dont c'est le tour et pilote la boucle <code>Scanner</code> en terminal.</li>
      </ul>
    `,
    showDiagram: true,
    tasks: [
      "Créer le fichier Player.java contenant la classe publique Player.",
      "Déclarer deux attributs privés : private String name; et private char symbol;.",
      "Écrire le constructeur public Player(String name, char symbol) utilisant le mot-clé this pour initialiser les deux attributs.",
      "Exposer uniquement deux accesseurs publics : getName() et getSymbol() (aucun setter, car l'identité d'un joueur ne change pas en cours de partie !)."
    ],
    tip: "Remarquez l'absence volontaire de setName() et setSymbol() dans Player : en POO, ne pas écrire de mutateur garantit que le symbole ('X' ou 'O') d'un joueur reste immuable toute la partie.",
    terminalOutput: `$ javac Player.java
# Compilation réussie — Player est prête à être utilisée par Game !
# Joueur 1 : "Player 1" ('X')
# Joueur 2 : "Player 2" ('O')`,
    files: [
      {
        filename: "Player.java",
        status: "new",
        code: `public class Player {
    // Attributs privés (encapsulation de l'état du joueur)
    private String name;
    private char symbol;

    // Constructeur : lève l'ambiguïté de nommage grâce à this
    public Player(String name, char symbol) {
        this.name = name;
        this.symbol = symbol;
    }

    // Accesseurs en lecture seule (aucun setter)
    public String getName() {
        return name;
    }

    public char getSymbol() {
        return symbol;
    }
}`
      }
    ]
  },

  /* ------------------------------------------------------------------------
     ÉTAPE 2 — Encapsulation de la Grille (Board : État, Affichage & placeMove)
     ------------------------------------------------------------------------ */
  {
    id: "etape-2",
    number: "Étape 2",
    shortTitle: "Classe Board : Grille & placeMove",
    title: "Étape 2 — Encapsulation de la Grille 3×3 (Board : État, Affichage & placeMove)",
    goal: "Construire la grille 3×3 initialisée avec '-', l'afficher proprement dans le terminal (indices 0 à 2) et sécuriser la pose d'un pion.",
    concepts: ["Tableau 2D char[][]", "Invariant moveCount", "Validation des bornes (0..2)", "Affichage console ASCII"],
    introHtml: `
      <p>La classe <code>Board</code> protège deux attributs privés indissociables :</p>
      <ul>
        <li><code>private char[][] grid;</code> : matrice <code>3×3</code> où une case libre est représentée par le caractère <code>'-'</code>.</li>
        <li><code>private int moveCount;</code> : compteur remis à <code>0</code> dans <code>initializeBoard()</code> et incrémenté <strong>exclusivement</strong> lorsqu'un coup valide est posé via <code>placeMove(...)</code>.</li>
      </ul>
    `,
    showDiagram: false,
    tasks: [
      "Créer Board.java avec les attributs privés char[][] grid; et int moveCount;.",
      "Dans le constructeur Board(), allouer new char[3][3] et appeler initializeBoard(), qui remet moveCount = 0 et remplit chaque case avec '-'.",
      "Écrire displayBoard() pour afficher les en-têtes de colonnes (0   1   2), les séparateurs +---+---+---+ et chaque ligne préfixée par son indice (0, 1, 2).",
      "Écrire public boolean placeMove(int row, int col, char symbol) qui vérifie que row et col sont entre 0 et 2 inclus ET que grid[row][col] == '-'. Si oui : affecter symbol, incrémenter moveCount++ et retourner true ; sinon retourner false."
    ],
    tip: "Deux pièges classiques à éviter ici : (1) dans la condition de bornes, vérifiez bien col >= 0 && col <= 2 (attention au copier-coller row <= 2 deux fois !) ; (2) placez bien moveCount = 0 à l'intérieur de initializeBoard() pour qu'une réinitialisation de grille remette aussi le compteur à zéro !",
    terminalOutput: `    0   1   2
  +---+---+---+
0 | X | - | - | 
  +---+---+---+
1 | - | O | - | 
  +---+---+---+
2 | - | - | - | 
  +---+---+---+`,
    files: [
      {
        filename: "Board.java",
        status: "new",
        code: `public class Board {
    private char[][] grid;
    private int moveCount;

    public Board() {
        grid = new char[3][3];
        initializeBoard();
    }

    // Réinitialise la grille ET le compteur (préserve l'invariant moveCount)
    public final void initializeBoard() {
        moveCount = 0;
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                grid[i][j] = '-';
            }
        }
    }

    // Affichage formaté dans le terminal avec repères 0, 1, 2
    public void displayBoard() {
        System.out.println("\\n    0   1   2");
        System.out.println("  +---+---+---+");
        for (int i = 0; i < 3; i++) {
            System.out.print(i + " | ");
            for (int j = 0; j < 3; j++) {
                System.out.print(grid[i][j] + " | ");
            }
            System.out.println();
            System.out.println("  +---+---+---+");
        }
    }

    // Valide les bornes (0..2) et la disponibilité de la case avant écriture
    public boolean placeMove(int row, int col, char symbol) {
        if (row >= 0 && row <= 2 && col >= 0 && col <= 2 && grid[row][col] == '-') {
            grid[row][col] = symbol;
            moveCount++;
            return true;
        } else {
            return false;
        }
    }
}`
      }
    ]
  },

  /* ------------------------------------------------------------------------
     ÉTAPE 3 — Détection de Victoire & Match Nul (checkWin & isFull)
     ------------------------------------------------------------------------ */
  {
    id: "etape-3",
    number: "Étape 3",
    shortTitle: "Victoire & Match Nul (checkWin / isFull)",
    title: "Étape 3 — Règles de Fin de Partie dans Board (checkWin & isFull)",
    goal: "Détecter les 8 alignements gagnants possibles et savoir en temps constant O(1) si la grille est pleine.",
    concepts: ["Parcours lignes & colonnes", "Diagonales d'une matrice 3×3", "Invariant moveCount == 9", "Complexité O(1)"],
    introHtml: `
      <p>Complétons maintenant <code>Board.java</code> avec les deux méthodes d'arbitrage interrogées après chaque coup valide :</p>
      <ul>
        <li><code>checkWin(char symbol)</code> : une seule boucle <code>for (int i = 0; i &lt; 3; i++)</code> suffit pour tester simultanément la <strong>ligne <code>i</code></strong> et la <strong>colonne <code>i</code></strong>, suivie du test des <strong>2 diagonales</strong> passant par le centre <code>(1, 1)</code>.</li>
        <li><code>isFull()</code> : grâce à l'encapsulation de <code>moveCount</code> dans <code>placeMove()</code> et <code>initializeBoard()</code>, inutile de reparcourir toute la matrice ! Il suffit de tester <code>return moveCount == 9;</code>.</li>
      </ul>
    `,
    showDiagram: false,
    showSimulator: true,
    tasks: [
      "Dans Board.java, ajouter public boolean checkWin(char symbol).",
      "Dans une boucle i de 0 à 2, retourner true si les 3 cases de la ligne i valent symbol OU si les 3 cases de la colonne i valent symbol.",
      "Après la boucle, retourner true si la diagonale principale (0,0)-(1,1)-(2,2) ou l'anti-diagonale (0,2)-(1,1)-(2,0) contient 3 fois symbol.",
      "Ajouter public boolean isFull() qui retourne simplement moveCount == 9;."
    ],
    tip: "Voilà un excellent exemple concret d'encapsulation : si grid était public, une classe externe pourrait écrire grid[0][0] = 'X' sans incrémenter moveCount, et isFull() deviendrait faux ! Parce que grid est private, l'invariant (moveCount == nombre de cases occupées) est garanti à 100 %.",
    terminalOutput: `# Simulation après 5 coups (X en (0,0), (1,1), (2,2)) :
board.placeMove(2, 2, 'X') -> true  (moveCount = 5)
board.checkWin('X')        -> true
board.isFull()             -> false`,
    files: [
      {
        filename: "Board.java",
        status: "mod",
        code: `public class Board {
    private char[][] grid;
    private int moveCount;

    public Board() {
        grid = new char[3][3];
        initializeBoard();
    }

    public final void initializeBoard() {
        moveCount = 0;
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                grid[i][j] = '-';
            }
        }
    }

    public void displayBoard() {
        System.out.println("\\n    0   1   2");
        System.out.println("  +---+---+---+");
        for (int i = 0; i < 3; i++) {
            System.out.print(i + " | ");
            for (int j = 0; j < 3; j++) {
                System.out.print(grid[i][j] + " | ");
            }
            System.out.println();
            System.out.println("  +---+---+---+");
        }
    }

    public boolean placeMove(int row, int col, char symbol) {
        if (row >= 0 && row <= 2 && col >= 0 && col <= 2 && grid[row][col] == '-') {
            grid[row][col] = symbol;
            moveCount++;
            return true;
        } else {
            return false;
        }
    }

    // Vérifie les 3 lignes, les 3 colonnes et les 2 diagonales
    public boolean checkWin(char symbol) {
        for (int i = 0; i < 3; i++) {
            if ((grid[i][0] == symbol && grid[i][1] == symbol && grid[i][2] == symbol) ||
                (grid[0][i] == symbol && grid[1][i] == symbol && grid[2][i] == symbol)) {
                return true;
            }
        }
        return (grid[0][0] == symbol && grid[1][1] == symbol && grid[2][2] == symbol) ||
               (grid[0][2] == symbol && grid[1][1] == symbol && grid[2][0] == symbol);
    }

    // Vérification en O(1) grâce au compteur encapsulé
    public boolean isFull() {
        return moveCount == 9;
    }
}`
      }
    ]
  },

  /* ------------------------------------------------------------------------
     ÉTAPE 4 — Boucle de Jeu, Alternance des Références & Recul Critique POO
     ------------------------------------------------------------------------ */
  {
    id: "etape-4",
    number: "Étape 4",
    shortTitle: "Classe Game : Boucle 2J & Recul POO",
    title: "Étape 4 — Orchestration Complète Humain vs. Humain (Classe Game)",
    goal: "Assembler Board et les deux instances de Player dans Game, alterner le joueur courant par référence et analyser les pistes d'évolution POO.",
    concepts: ["Composition UML", "Référence active currentPlayer", "Comparaison d'identité ==", "Boucle Scanner en terminal"],
    introHtml: `
      <p>La classe <code>Game</code> relie toutes nos briques POO sans dupliquer aucune règle de grille :</p>
      <ul>
        <li>Dans le constructeur <code>Game(String p1Name, String p2Name)</code>, elle instancie son propre <code>Board</code>, crée <code>player1</code> (<code>'X'</code>) et <code>player2</code> (<code>'O'</code>), et fait pointer la référence <code>currentPlayer</code> sur <code>player1</code>.</li>
        <li>Observez <code>switchPlayer()</code> : <code>currentPlayer = (currentPlayer == player1) ? player2 : player1;</code>. Aucun 3<sup>e</sup> objet <code>Player</code> n'est créé sur le Heap ! La variable référence <code>currentPlayer</code> bascule simplement d'une adresse à l'autre.</li>
      </ul>
    `,
    showDiagram: false,
    showSimulator: false,
    tasks: [
      "Créer Game.java avec les attributs privés : Board board, Player player1, Player player2, Player currentPlayer et Scanner scanner.",
      "Écrire le constructeur public Game(String p1Name, String p2Name) initialisant le plateau, les deux joueurs ('X' et 'O'), currentPlayer = player1 et scanner = new Scanner(System.in).",
      "Écrire la méthode privée switchPlayer() avec l'opérateur ternaire : currentPlayer = (currentPlayer == player1) ? player2 : player1;.",
      "Écrire public void start() avec la boucle while (!gameEnded) : afficher le plateau -> lire row et col (0–2) -> tenter board.placeMove(...) -> tester checkWin, sinon isFull, sinon switchPlayer() -> fermer scanner.close() en fin de partie.",
      "Ajouter public static void main(String[] args) qui instancie new Game(\"Player 1\", \"Player 2\") et appelle xoGame.start()."
    ],
    tip: "Question bonus à poser en classe : pourquoi a-t-on le droit d'utiliser '==' dans (currentPlayer == player1) alors qu'on utilise .equals() sur les String ? Parce qu'ici on veut précisément tester si les deux références pointent vers la MÊME instance physique sur le Heap (Module 02 & Module 08) !",
    critiqueHtml: `
      <h3>Recul critique POO — 3 défis d'évolution pour aller plus loin</h3>
      <ul>
        <li><strong>Défi 1 (Module 08 — Constantes &amp; <code>enum</code>) :</strong> remplacer les valeurs littérales <code>3</code> et <code>'-'</code> dans <code>Board</code> par des constantes <code>private static final int SIZE = 3;</code>, ou remplacer <code>char symbol</code> par une énumération <code>enum Symbol { X, O, EMPTY }</code> pour interdire tout caractère invalide dès la compilation.</li>
        <li><strong>Défi 2 (Module 09 — Exceptions Clavier) :</strong> sécuriser <code>scanner.nextInt()</code> dans <code>Game.start()</code> avec un bloc <code>try / catch (InputMismatchException e)</code> (en vidant le jeton fautif via <code>scanner.next()</code>) pour qu'une faute de frappe comme <code>a</code> ne fasse pas planter la partie.</li>
        <li><strong>Défi 3 (Module 04 — État &amp; Revanche) :</strong> ajouter un attribut <code>private int score;</code> dans <code>Player</code> et proposer une boucle <em>« Rejouer ? (o/n) »</em> appelant <code>board.initializeBoard()</code> sans recréer les objets !</li>
      </ul>
    `,
    terminalOutput: `$ javac Player.java Board.java Game.java && java Game

    0   1   2
  +---+---+---+
0 | - | - | - | 
  +---+---+---+
1 | - | - | - | 
  +---+---+---+
2 | - | - | - | 
  +---+---+---+

Player 1 (X), enter row and column (0-2): 
0 0
...
    0   1   2
  +---+---+---+
0 | X | O | O | 
  +---+---+---+
1 | - | X | - | 
  +---+---+---+
2 | - | - | X | 
  +---+---+---+

🎉 Player 1 wins!`,
    files: [
      {
        filename: "Game.java",
        status: "new",
        code: `import java.util.Scanner;

public class Game {
    private Board board;
    private Player player1;
    private Player player2;
    private Player currentPlayer;
    private Scanner scanner;

    public Game(String p1Name, String p2Name) {
        board = new Board();
        player1 = new Player(p1Name, 'X');
        player2 = new Player(p2Name, 'O');
        currentPlayer = player1;
        scanner = new Scanner(System.in);
    }

    public void start() {
        boolean gameEnded = false;

        while (!gameEnded) {
            board.displayBoard();
            System.out.println("\\n" + currentPlayer.getName() + " (" + currentPlayer.getSymbol() + "), enter row and column (0-2): ");

            int row = scanner.nextInt();
            int col = scanner.nextInt();

            if (board.placeMove(row, col, currentPlayer.getSymbol())) {
                if (board.checkWin(currentPlayer.getSymbol())) {
                    board.displayBoard();
                    System.out.println("\\n🎉 " + currentPlayer.getName() + " wins!");
                    gameEnded = true;
                } else if (board.isFull()) {
                    board.displayBoard();
                    System.out.println("\\n🤝 It's a draw!");
                    gameEnded = true;
                } else {
                    switchPlayer();
                }
            } else {
                System.out.println("❌ Invalid move! Cell occupied or out of bounds. Try again.");
            }
        }
        scanner.close();
    }

    // Bascule la référence currentPlayer entre les 2 instances existantes sur le Heap
    private void switchPlayer() {
        currentPlayer = (currentPlayer == player1) ? player2 : player1;
    }

    public static void main(String[] args) {
        Game xoGame = new Game("Player 1", "Player 2");
        xoGame.start();
    }
}`
      },
      {
        filename: "Board.java",
        status: "mod",
        code: `public class Board {
    private char[][] grid;
    private int moveCount;

    public Board() {
        grid = new char[3][3];
        initializeBoard();
    }

    public final void initializeBoard() {
        moveCount = 0;
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                grid[i][j] = '-';
            }
        }
    }

    public void displayBoard() {
        System.out.println("\\n    0   1   2");
        System.out.println("  +---+---+---+");
        for (int i = 0; i < 3; i++) {
            System.out.print(i + " | ");
            for (int j = 0; j < 3; j++) {
                System.out.print(grid[i][j] + " | ");
            }
            System.out.println();
            System.out.println("  +---+---+---+");
        }
    }

    public boolean placeMove(int row, int col, char symbol) {
        if (row >= 0 && row <= 2 && col >= 0 && col <= 2 && grid[row][col] == '-') {
            grid[row][col] = symbol;
            moveCount++;
            return true;
        } else {
            return false;
        }
    }

    public boolean checkWin(char symbol) {
        for (int i = 0; i < 3; i++) {
            if ((grid[i][0] == symbol && grid[i][1] == symbol && grid[i][2] == symbol) ||
                (grid[0][i] == symbol && grid[1][i] == symbol && grid[2][i] == symbol)) {
                return true;
            }
        }
        return (grid[0][0] == symbol && grid[1][1] == symbol && grid[2][2] == symbol) ||
               (grid[0][2] == symbol && grid[1][1] == symbol && grid[2][0] == symbol);
    }

    public boolean isFull() {
        return moveCount == 9;
    }
}`
      },
      {
        filename: "Player.java",
        status: "mod",
        code: `public class Player {
    private String name;
    private char symbol;

    public Player(String name, char symbol) {
        this.name = name;
        this.symbol = symbol;
    }

    public String getName() {
        return name;
    }

    public char getSymbol() {
        return symbol;
    }
}`
      }
    ]
  }
];
