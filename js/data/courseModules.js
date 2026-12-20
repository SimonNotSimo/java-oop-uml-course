/* ==========================================================================
   COURS INTERACTIF — 11 Progressive Modules (Java, POO & UML — SESNum / INPT)
   Covers TD1-TD4, TP5-TP8, Modélisation UML 1-2 & Complete OOP Fundamentals.
   ========================================================================== */

export const COURSE_GROUPS = [
  { id: "fondations", label: "I. Bases Java & Mémoire" },
  { id: "piliers", label: "II. Les 4 Piliers de la POO" },
  { id: "mecanismes", label: "III. Mécanismes Clés & UML" }
];

export const COURSE_MODULES = [
  /* ------------------------------------------------------------------------
     MODULE 01 — Fondamentaux Java, Casts, String & Tableaux (Pont TD1–TD3)
     ------------------------------------------------------------------------ */
  {
    id: "fondamentaux-string-tableaux",
    number: "01",
    group: "fondations",
    keywords: "primitifs cast byte int double division string immuable pool stringbuilder tableaux length td1 td2 td3",
    title: "Fondamentaux Java, Casts, String & Tableaux",
    subtitle: "Consolider les réflexes essentiels des TD1 à TD3 avant de concevoir des systèmes orientés objet.",
    objectives: [
      "Maîtriser la division entière, les conversions implicites/explicites et la promotion arithmétique.",
      "Comprendre l'immuabilité de String, le String Pool et l'intérêt de StringBuilder.",
      "Manipuler sans erreur les tableaux 1D/2D et les tableaux partiellement remplis."
    ],
    summaryHtml: `
      <p>Java est un langage <strong>fortement et statiquement typé</strong> compilé en <em>bytecode</em> exécuté par la <strong>JVM</strong>. Il distingue 8 <strong>types primitifs</strong> (<code>byte, short, int, long, float, double, char, boolean</code>) des <strong>types références</strong> (tableaux, <code>String</code>, classes).</p>
      <ul>
        <li><strong>Conversions :</strong> une conversion <em>élargissante</em> (<code>int → double</code>) est implicite ; une conversion <em>rétrécissante</em> (<code>double → int</code>) exige un cast explicite <code>(int) 3.9</code> (troncature à <code>3</code>).</li>
        <li><strong><code>String</code> est immuable :</strong> toute méthode comme <code>toUpperCase()</code>, <code>trim()</code> ou <code>replace()</code> retourne une <strong>nouvelle chaîne</strong> sans jamais modifier l'originale ! Pour concaténer dans une boucle, utilisez <code>StringBuilder</code>.</li>
        <li><strong>Tableaux :</strong> taille fixe connue via l'attribut <code>tab.length</code> (sans parenthèses, contrairement à <code>texte.length()</code>).</li>
      </ul>
    `,
    comparison: {
      title: "Tableaux pleins vs Tableaux partiellement remplis (Piège TP5)",
      beforeTitle: "Parcours naïf jusqu'à tab.length",
      beforeCode: `String[] certifs = new String[5];
certifs[0] = "TOEIC";
certifs[1] = "PIX";

for (int i = 0; i < certifs.length; i++) {
    // Crash à i = 2 : certifs[2] vaut null !
    System.out.println(certifs[i].toLowerCase());
}`,
      beforeNote: "Un tableau d'objets fraîchement alloué est rempli de références null : appeler une méthode sur une case libre lève NullPointerException.",
      afterTitle: "Compteur logique nbElements & initialisation min/max",
      afterCode: `String[] certifs = new String[5];
int nbCertifs = 0;
certifs[nbCertifs++] = "TOEIC";
certifs[nbCertifs++] = "PIX";

// On s'arrête toujours au compteur logique nbCertifs !
for (int i = 0; i < nbCertifs; i++) {
    System.out.println(certifs[i].toLowerCase());
}`,
      afterNote: "Autre réflexe TD3 : pour chercher le min ou max d'un tableau, initialisez toujours à tab[0] (jamais à 0, faux si tous les nombres sont négatifs)."
    },
    walkthrough: {
      title: "3 subtilités fréquentes aux contrôles écrits (TD1 & TD2)",
      code: `int a = 17, b = 5;
System.out.println(a / b);          // 3   (division entière)
System.out.println((double) a / b); // 3.4 (conversion avant division)

byte k = 10;
k++;               // Compile : ++ inclut un cast implicite vers byte
// k = k + 1;      // ERREUR : (k + 1) est promu en int ! Il faut (byte)(k + 1)

String ecole = "inpt";
ecole.toUpperCase();                // Résultat ignoré !
System.out.println(ecole);          // Affiche toujours "inpt"`,
      steps: [
        { badge: "Division", text: "Entre deux <code>int</code>, <code>/</code> effectue une division entière. Écrire <code>(double) (a / b)</code> est trop tard (donne <code>3.0</code>) : il faut caster l'un des opérandes <strong>avant</strong> la division : <code>(double) a / b</code>." },
        { badge: "Promotion", text: "Tout opérateur binaire (<code>+</code>, <code>-</code>, <code>*</code>) promeut les <code>byte</code> et <code>short</code> en <code>int</code>. Seuls les opérateurs combinés (<code>k++</code>, <code>k += 1</code>) reconvertissent implicitement." },
        { badge: "Immuabilité", text: "Pour conserver la transformation d'un <code>String</code>, réaffectez toujours la référence : <code>ecole = ecole.toUpperCase();</code>." }
      ]
    },
    trap: {
      title: "Piège classique : String Pool vs new String(...) et concaténation gauche-droite",
      bodyHtml: `<p><strong>1.</strong> Deux littéraux identiques <code>String s1 = "SESNum"; String s2 = "SESNum";</code> partagent la même instance dans le <em>String Pool</em> (<code>s1 == s2</code> vaut <code>true</code>), mais <code>new String("SESNum")</code> force un nouvel objet hors du pool (<code>==</code> vaut <code>false</code>). Utilisez <strong>toujours</strong> <code>.equals()</code> !<br/><strong>2.</strong> L'opérateur <code>+</code> s'évalue de gauche à droite : <code>2 + 3 + " DH"</code> donne <code>"5 DH"</code>, mais <code>"Prix : " + 2 + 3</code> donne <code>"Prix : 23"</code> !</p>`
    },
    miniCheck: {
      question: "Que va afficher ce fragment de code ?",
      code: `String code = "sesnum";
code.toUpperCase();
String msg = code + "-" + 2 + 4;
System.out.println(msg);`,
      options: [
        "SESNUM-6",
        "SESNUM-24",
        "sesnum-24",
        "sesnum-6"
      ],
      correctIndex: 2,
      explanation: "D'abord, code.toUpperCase() n'est pas réaffecté à 'code' (immuabilité de String) : 'code' vaut donc toujours \"sesnum\". Ensuite, l'évaluation de gauche à droite concatène \"sesnum-\" + 2 → \"sesnum-2\", puis + 4 → \"sesnum-24\"."
    }
  },

  /* ------------------------------------------------------------------------
     MODULE 02 — Classes, Objets, Mémoire (Stack vs Heap) & Paramètres
     ------------------------------------------------------------------------ */
  {
    id: "classes-memoire",
    number: "02",
    group: "fondations",
    keywords: "classe objet instance new stack heap pile tas reference aliasing null passage par valeur parametre",
    title: "Classes, Objets, Mémoire (Stack/Heap) & Paramètres",
    subtitle: "Comprendre l'allocation d'objets sur le Tas, l'aliasing de références et le passage de paramètres en Java.",
    objectives: [
      "Distinguer une classe (plan) d'une instance allouée sur le Tas (Heap) avec new.",
      "Visualiser les références sur la Pile (Stack) et l'aliasing (Compte c2 = c1).",
      "Maîtriser le passage par valeur en Java lors d'un appel de méthode (mutation vs réaffectation)."
    ],
    summaryHtml: `
      <p>En <strong>Programmation Orientée Objet (POO)</strong>, chaque objet réunit 3 caractéristiques : une <strong>identité</strong> (adresse mémoire unique), un <strong>état</strong> (ses <em>attributs d'instance</em>) et un <strong>comportement</strong> (ses <em>méthodes d'instance</em>).</p>
      <ul>
        <li><strong>La Pile (Stack)</strong> stocke les variables locales primitives (<code>int</code>, <code>double</code>...) et les <strong>références</strong> (adresses) vers les objets.</li>
        <li><strong>Le Tas (Heap)</strong> héberge tous les objets créés dynamiquement avec <code>new</code>, nettoyés automatiquement par le <em>Garbage Collector</em> lorsqu'aucune référence ne pointe plus vers eux.</li>
      </ul>
    `,
    comparison: {
      title: "Avant / Après POO : pourquoi abandonner les tableaux parallèles ?",
      beforeTitle: "Approche procédurale (données dispersées)",
      beforeCode: `String[] titulaires = {"Lina", "Amine"};
double[] soldes = {1800.0, 450.0};

// Aucune cohésion ni protection métier :
soldes[1] = -9999.0;`,
      beforeNote: "Trier un tableau sans l'autre corrompt immédiatement les données.",
      afterTitle: "Approche Orientée Objet (capsule cohérente)",
      afterCode: `public class Compte {
    String titulaire;
    double solde;

    void deposer(double montant) {
        if (montant > 0) solde += montant;
    }
}`,
      afterNote: "État et règles métiers voyagent ensemble dans chaque instance."
    },
    diagramId: "stack-heap",
    walkthrough: {
      title: "Passage de paramètres en Java : « Tout est passé par VALEUR » !",
      code: `static void modifier(int x, Compte cA, Compte cB) {
    x = 999;                        // 1. Modifie la copie locale du primitif
    cA.deposer(200.0);              // 2. Suit l'adresse et mute l'objet sur le Heap !
    cB = new Compte("Autre", 0.0);  // 3. Écrase seulement la référence locale cB !
}

// Dans main :
int n = 10;
Compte k1 = new Compte("Lina", 1000.0);
Compte k2 = new Compte("Amine", 500.0);
modifier(n, k1, k2);
// Résultat dans main : n == 10 | k1.solde == 1200.0 | k2 est TOUJOURS Amine (500.0) !`,
      steps: [
        { badge: "Cas 1 (Primitif)", text: "<code>x</code> reçoit une copie de la valeur <code>10</code>. Modifier <code>x</code> dans la méthode ne touche jamais <code>n</code> dans <code>main</code>." },
        { badge: "Cas 2 (Mutation)", text: "<code>cA</code> reçoit une copie de l'<strong>adresse</strong> de <code>k1</code>. Appeler <code>cA.deposer(200)</code> modifie l'objet partagé sur le Heap : <code>k1.solde</code> passe bien à <code>1200.0</code>." },
        { badge: "Cas 3 (Réaffectation)", text: "<code>cB = new Compte(...)</code> fait pointer le paramètre local <code>cB</code> ailleurs, mais la variable <code>k2</code> de <code>main</code> pointe toujours vers le compte d'Amine !" }
      ]
    },
    trap: {
      title: "Piège classique : Référence null et NullPointerException",
      bodyHtml: `<p>Déclarer <code>Compte c;</code> ou <code>Compte c = null;</code> ne crée <strong>aucun objet</strong> en mémoire. Appeler <code>c.deposer(100)</code> compile parfaitement, mais lève immédiatement <code>java.lang.NullPointerException</code> à l'exécution.</p>`
    },
    miniCheck: {
      question: "C'est un grand classique d'examen sur le passage de paramètres. Que va afficher ce programme ?",
      code: `public class TestMemoire {
    static void transformer(Etudiant e1, Etudiant e2) {
        e1.moyenne = 18.0;
        e2 = new Etudiant("Sara", 19.5);
        e2.moyenne = 20.0;
    }

    public static void main(String[] args) {
        Etudiant a = new Etudiant("Lina", 14.0);
        Etudiant b = new Etudiant("Yassine", 15.0);
        transformer(a, b);
        System.out.println(a.moyenne + " / " + b.nom + " : " + b.moyenne);
    }
}`,
      options: [
        "14.0 / Yassine : 15.0",
        "18.0 / Sara : 20.0",
        "18.0 / Yassine : 15.0",
        "18.0 / Yassine : 20.0"
      ],
      correctIndex: 2,
      explanation: "e1.moyenne = 18.0 mute directement l'objet de 'a' (Lina) sur le Heap → 18.0. En revanche, e2 = new Etudiant(\"Sara\", 19.5) réaffecte uniquement la variable locale e2 vers un nouvel objet : la référence 'b' de main pointe toujours vers Yassine (15.0) !"
    }
  },

  /* ------------------------------------------------------------------------
     MODULE 03 — Constructeurs, Surcharge & Référence this
     ------------------------------------------------------------------------ */
  {
    id: "constructeurs-this",
    number: "03",
    group: "fondations",
    keywords: "constructeur surcharge this chainage masquage initialisation defaut",
    title: "Constructeurs, Surcharge & Auto-référence this",
    subtitle: "Garantir que chaque objet naît dans un état cohérent dès son instanciation.",
    objectives: [
      "Écrire plusieurs constructeurs surchargés sans type de retour.",
      "Utiliser this.attribut contre le masquage et this(...) en 1re ligne pour chaîner.",
      "Savoir exactement quand le compilateur supprime le constructeur vide implicite."
    ],
    summaryHtml: `
      <p>Un <strong>constructeur</strong> porte <strong>exactement le nom de la classe</strong> et ne déclare <strong>aucun type de retour</strong> (pas même <code>void</code>). Il est invoqué automatiquement à chaque appel de <code>new</code>.</p>
      <ul>
        <li><code>this</code> référence l'<strong>objet courant</strong> : il lève l'ambiguïté lorsqu'un paramètre masque le nom d'un attribut.</li>
        <li><code>this(...)</code> délègue l'initialisation à un autre constructeur de la même classe (doit être la <strong>1<sup>re</sup> instruction</strong>).</li>
      </ul>
    `,
    codeExample: {
      filename: "Etudiant.java",
      code: `public class Etudiant {
    private String cne;
    private String nom;
    private String filiere;

    // Constructeur principal (centralise les validations)
    public Etudiant(String cne, String nom, String filiere) {
        this.cne = cne;
        this.nom = nom;
        this.filiere = filiere;
    }

    // Constructeur surchargé : délègue au principal via this(...)
    public Etudiant(String cne, String nom) {
        this(cne, nom, "SESNum"); // Obligatoirement en 1re ligne !
    }
}`
    },
    walkthrough: {
      title: "Les 3 règles du compilateur sur les constructeurs",
      code: `class Capteur {
    int id;
    public Capteur(int id) { this.id = id; }
}
// new Capteur(); -> ERREUR DE COMPILATION !`,
      steps: [
        { badge: "Règle 1", text: "Si vous n'écrivez <strong>aucun</strong> constructeur, Java fournit gratuitement un constructeur implicite sans paramètre <code>Capteur() {}</code>." },
        { badge: "Règle 2", text: "Dès que vous définissez <strong>au moins un</strong> constructeur (ex. <code>Capteur(int)</code>), le constructeur vide implicite disparaît !" },
        { badge: "Règle 3", text: "Écrire <code>public void Capteur()</code> crée une simple méthode ordinaire (et non un constructeur) : un piège sournois en QCM." }
      ]
    },
    trap: {
      title: "Piège classique du cours INPT (diapo 97) : valeur = this.valeur",
      bodyHtml: `<p>Écrire <code>valeur = valeur;</code> ou <code>valeur = this.valeur;</code> dans un constructeur laisse l'attribut d'instance à sa valeur par défaut (<code>0</code>, <code>false</code> ou <code>null</code>) ! L'attribut à modifier doit toujours être à gauche : <code>this.valeur = valeur;</code>.</p>`
    },
    miniCheck: {
      question: "Que va afficher ce code ?",
      code: `public class Compteur {
    int valeur = 10;

    public Compteur(int valeur) {
        valeur = this.valeur;
    }

    public static void main(String[] args) {
        Compteur c = new Compteur(99);
        System.out.println(c.valeur);
    }
}`,
      options: [
        "99",
        "10",
        "0",
        "Erreur de compilation"
      ],
      correctIndex: 1,
      explanation: "valeur = this.valeur copie l'attribut d'instance (10) dans le paramètre local (qui valait 99). L'attribut c.valeur n'a jamais été modifié et vaut toujours 10."
    }
  },

  /* ------------------------------------------------------------------------
     MODULE 04 — Pilier 1 : Encapsulation & Visibilités
     ------------------------------------------------------------------------ */
  {
    id: "encapsulation",
    number: "04",
    group: "piliers",
    keywords: "encapsulation visibilite private public protected package accesseur getter mutateur setter invariant",
    title: "Pilier 1 — Encapsulation & Visibilités",
    subtitle: "Masquer la représentation interne et garantir les invariants métiers à chaque instant.",
    objectives: [
      "Distinguer les 4 niveaux d'accès : private, défaut (package), protected, public.",
      "Protéger les invariants via des méthodes métiers plutôt que des setters aveugles.",
      "Empêcher la fuite de références vers des collections ou tableaux internes."
    ],
    summaryHtml: `
      <p>L'<strong>encapsulation</strong> verrouille l'accès direct aux données (attributs <code>private</code>) et oblige tout code client à passer par des opérations contrôlées (<em>accesseurs</em>, <em>mutateurs/modifieurs</em> ou méthodes métiers).</p>
      <ul>
        <li><code>private</code> : accessible uniquement dans la classe elle-même.</li>
        <li><em>(aucun mot-clé / package)</em> : accessible uniquement dans le même paquetage.</li>
        <li><code>protected</code> : même paquetage <strong>+</strong> sous-classes (même hors paquetage).</li>
        <li><code>public</code> : accessible depuis n'importe quelle classe.</li>
      </ul>
    `,
    comparison: {
      title: "Avant / Après Encapsulation : protéger l'invariant métier (TD4)",
      beforeTitle: "Setter aveugle (fausse encapsulation)",
      beforeCode: `public class CompteBancaire {
    private double solde;
    public void setSolde(double s) {
        this.solde = s; // Autorise setSolde(-50000) !
    }
}`,
      beforeNote: "Mettre private puis générer tous les setters sans validation ne protège aucun invariant.",
      afterTitle: "Encapsulation par opérations métiers validées",
      afterCode: `public class CompteBancaire {
    private double solde; // Invariant : solde >= 0

    public double getSolde() { return solde; }

    public boolean retirer(double montant) {
        if (montant <= 0 || montant > solde) return false;
        solde -= montant;
        return true;
    }
}`,
      afterNote: "Impossible de violer l'invariant solde >= 0 depuis l'extérieur de la classe."
    },
    trap: {
      title: "Piège classique : fuite d'une référence mutable interne",
      bodyHtml: `<p>Si un getter retourne directement un attribut <code>private List&lt;String&gt; notes;</code>, l'appelant peut vider votre liste privée avec <code>etudiant.getNotes().clear()</code> ! Retournez une vue en lecture seule : <code>Collections.unmodifiableList(notes)</code> ou une copie défensive <code>new ArrayList&lt;&gt;(notes)</code>.</p>`
    },
    miniCheck: {
      question: "Dans l'exercice TD4 (classe Etudiant), que va afficher ce code ?",
      code: `public class Etudiant {
    private double moyenne = 12.0;

    public void setMoyenne(double m) {
        if (m >= 0.0 && m <= 20.0) {
            this.moyenne = m;
        }
    }
    public double getMoyenne() { return moyenne; }

    public static void main(String[] args) {
        Etudiant e = new Etudiant();
        e.setMoyenne(15.5);
        e.setMoyenne(24.0);
        System.out.println(e.getMoyenne());
    }
}`,
      options: [
        "24.0",
        "12.0",
        "15.5",
        "0.0"
      ],
      correctIndex: 2,
      explanation: "15.5 respecte l'intervalle [0, 20] et met à jour l'attribut. L'appel suivant setMoyenne(24.0) est rejeté par la garde, préservant l'état valide 15.5."
    }
  },

  /* ------------------------------------------------------------------------
     MODULE 05 — Pilier 2 : Héritage (extends, super & Object)
     ------------------------------------------------------------------------ */
  {
    id: "heritage-super",
    number: "05",
    group: "piliers",
    keywords: "heritage extends super sous-classe super-classe protected object constructeur",
    title: "Pilier 2 — Héritage (extends & super)",
    subtitle: "Factoriser l'état et les comportements communs dans une hiérarchie « est une sorte de ».",
    objectives: [
      "Étendre une classe avec extends (héritage simple) et utiliser protected à bon escient.",
      "Chaîner les constructeurs avec super(...) en 1re instruction.",
      "Réutiliser une méthode parente redéfinie via super.methode()."
    ],
    summaryHtml: `
      <p>L'<strong>héritage</strong> exprime une spécialisation permanente (<code>Ingenieur</code> <em>est une sorte d'</em><code>Employe</code>). La sous-classe hérite des membres accessibles de sa super-classe, peut ajouter de nouveaux attributs et redéfinir des méthodes.</p>
      <ul>
        <li><strong>Héritage simple :</strong> une classe Java ne peut étendre qu'<strong>une seule</strong> classe directe (<code>class B extends A</code>).</li>
        <li><strong>Racine universelle :</strong> toute classe sans <code>extends</code> hérite implicitement de <code>java.lang.Object</code>.</li>
      </ul>
    `,
    diagramId: "inheritance-employe",
    walkthrough: {
      title: "Chaîne d'appel des constructeurs Mère → Fille avec super(...)",
      code: `public class Employe {
    protected String nom;
    protected double salaireBase;

    public Employe(String nom, double salaireBase) {
        this.nom = nom;
        this.salaireBase = salaireBase;
    }
    public double calculerSalaire() { return salaireBase; }
}

public class Ingenieur extends Employe {
    private double primeProjet;

    public Ingenieur(String nom, double salaireBase, double primeProjet) {
        super(nom, salaireBase); // OBLIGATOIRE en 1re ligne !
        this.primeProjet = primeProjet;
    }

    @Override
    public double calculerSalaire() {
        return super.calculerSalaire() + primeProjet;
    }
}`,
      steps: [
        { badge: "1. super(...)", text: "Les constructeurs ne sont pas hérités : le constructeur fille initialise d'abord la tranche parente via <code>super(...)</code> en toute première ligne." },
        { badge: "2. super.m()", text: "<code>super.calculerSalaire()</code> permet d'enrichir le calcul de la super-classe sans copier-coller sa formule." }
      ]
    },
    trap: {
      title: "Piège classique : absence de constructeur sans argument dans la mère",
      bodyHtml: `<p>Si vous n'écrivez pas <code>super(...)</code> dans le constructeur fille, Java insère automatiquement <code>super();</code> (sans argument). Si la classe mère possède uniquement un constructeur paramétré (comme <code>Employe(String, double)</code>), la sous-classe <strong>ne compile pas</strong> !</p>`
    },
    miniCheck: {
      question: "Quel est l'affichage exact lors de l'exécution de new C() ?",
      code: `class A { public A() { System.out.print("A "); } }
class B extends A { public B() { System.out.print("B "); } }
class C extends B { public C() { System.out.print("C "); } }`,
      options: [
        "C B A ",
        "A B C ",
        "C ",
        "Erreur de compilation"
      ],
      correctIndex: 1,
      explanation: "Chaque constructeur appelle implicitement super() avant son propre corps : l'exécution remonte jusqu'à A ('A '), redescend dans B ('B ') puis termine par C ('C ')."
    }
  },

  /* ------------------------------------------------------------------------
     MODULE 06 — Pilier 3 : Polymorphisme, Liaison Dynamique & Casting
     ------------------------------------------------------------------------ */
  {
    id: "polymorphisme",
    number: "06",
    group: "piliers",
    keywords: "polymorphisme liaison dynamique surcharge overloading redefinition overriding override upcasting downcasting instanceof classcastexception",
    title: "Pilier 3 — Polymorphisme, Liaison Dynamique & Casting",
    subtitle: "Comprendre le duo Type Déclaré / Type Réel, la redéfinition et le downcasting sécurisé avec instanceof.",
    objectives: [
      "Opposer Surcharge (compilation) et Redéfinition @Override (exécution / liaison dynamique).",
      "Distinguer ce qu'autorise le Type Déclaré de ce qu'exécute le Type Réel.",
      "Maîtriser Upcasting implicite, Downcasting explicite, ClassCastException et instanceof."
    ],
    summaryHtml: `
      <p>Grâce au <strong>polymorphisme de sous-typage</strong>, une variable de type parent peut référencer une instance de n'importe quelle sous-classe : <code>Forme f = new Cercle(3.0);</code> (<em>upcasting</em> implicite, toujours sûr).</p>
      <ul>
        <li><strong>Surcharge (Overloading)</strong> : même nom, <strong>paramètres différents</strong> → choisie dès la <strong>compilation</strong> selon le type déclaré des arguments.</li>
        <li><strong>Redéfinition (Overriding)</strong> : même signature dans une sous-classe (<code>@Override</code>) → choisie à l'<strong>exécution</strong> par la JVM selon le <strong>type réel</strong> de l'objet en mémoire.</li>
      </ul>
    `,
    diagramId: "polymorphism-binding",
    walkthrough: {
      title: "Upcasting vs Downcasting sécurisé avec instanceof",
      code: `Employe e = new Ingenieur("Lina", 14000, 3000); // Upcasting implicite (sûr)
// e.deployerCode(); // ERREUR COMPILATION : absent du type déclaré Employe !

// Downcasting sécurisé (évite ClassCastException) :
if (e instanceof Ingenieur ing) {
    ing.deployerCode(); // OK : Java sait que e est réellement un Ingenieur
}

Employe m = new Manager("Amine", 16000, 4500);
// Ingenieur faux = (Ingenieur) m; // Compile, mais CRASH : ClassCastException !`,
      steps: [
        { badge: "Compilation", text: "Le compilateur ne regarde que le <strong>type déclaré</strong> (<code>Employe</code>) pour vérifier si une méthode existe." },
        { badge: "Downcasting", text: "Un cast explicite <code>(Ingenieur) m</code> rassure le compilateur, mais la JVM vérifie le type réel au runtime et lève <code>ClassCastException</code> si l'objet est un <code>Manager</code>." },
        { badge: "instanceof", text: "Testez <strong>toujours</strong> avec <code>instanceof</code> avant un downcasting (note : <code>null instanceof X</code> renvoie proprement <code>false</code> sans planter)." }
      ]
    },
    trap: {
      title: "Piège classique : méthodes static et attributs ne sont JAMAIS polymorphes !",
      bodyHtml: `<p>La liaison dynamique ne s'applique qu'aux <strong>méthodes d'instance non privées et non finales</strong>. Un accès à un attribut (<code>p.nom</code>) ou un appel de méthode <code>static</code> (<code>p.type()</code>) est toujours résolu à la compilation sur le <em>type déclaré</em> !</p>`
    },
    miniCheck: {
      question: "Que se passe-t-il lors de la compilation et de l'exécution de ce code ?",
      code: `class Forme {}
class Cercle extends Forme { public double rayon = 5.0; }
class Carre extends Forme  { public double cote = 4.0; }

// Dans main :
Forme f = new Carre();
Cercle c = (Cercle) f;
System.out.println(c.rayon);`,
      options: [
        "Affiche 5.0",
        "Affiche 4.0",
        "Erreur de compilation sur Cercle c = (Cercle) f;",
        "Compile sans erreur, mais lève ClassCastException à l'exécution"
      ],
      correctIndex: 3,
      explanation: "Comme Cercle est une sous-classe de Forme, le compilateur accepte le downcasting (Cercle) f. Mais à l'exécution, l'objet réel pointé par 'f' est un Carre (qui n'est pas un Cercle) : la JVM lève immédiatement ClassCastException !"
    }
  },

  /* ------------------------------------------------------------------------
     MODULE 07 — Pilier 4 : Abstraction (abstract class vs interface)
     ------------------------------------------------------------------------ */
  {
    id: "abstraction-interfaces",
    number: "07",
    group: "piliers",
    keywords: "abstraction abstract class interface implements default contrat tp7",
    title: "Pilier 4 — Abstraction : Classe Abstraite vs Interface",
    subtitle: "Imposer des contrats d'architecture tout en découplant le « quoi » du « comment ».",
    objectives: [
      "Trancher méthodiquement entre abstract class (extends) et interface (implements).",
      "Combiner héritage simple de classe et implémentation multiple d'interfaces.",
      "Respecter la visibilité public imposée par les méthodes d'une interface."
    ],
    summaryHtml: `
      <p>Une classe abstraite comme une interface ne peuvent <strong>pas être instanciées directement</strong> avec <code>new</code>, mais on peut les utiliser comme <strong>types déclarés polymorphes</strong> (ex. <code>List&lt;Forme&gt; formes</code>).</p>
    `,
    comparison: {
      title: "Classe Abstraite vs Interface : quand choisir l'une ou l'autre ?",
      beforeTitle: "Classe Abstraite (identité & état partagés)",
      beforeCode: `public abstract class CapteurIoT {
    protected String id; // Attribut d'instance

    public CapteurIoT(String id) { // Constructeur !
        this.id = id;
    }

    public abstract double lireMesure();
}`,
      beforeNote: "Idéale pour factoriser des attributs d'instance, un constructeur et du code commun (un seul extends possible).",
      afterTitle: "Interface (contrat de capacité « sait faire »)",
      afterCode: `public interface ExportableJSON {
    // Constante public static final implicite
    String ENCODAGE = "UTF-8";

    // Méthode public abstract implicite
    String toJson();

    // Méthode par défaut réutilisable (Java 8+)
    default void imprimerJson() {
        System.out.println(toJson());
    }
}`,
      afterNote: "Implémentation multiple autorisée : class CapteurTemp extends CapteurIoT implements ExportableJSON, Comparable<CapteurTemp>."
    },
    trap: {
      title: "Piège classique (TP7 Interfaces) : réduction de visibilité interdite",
      bodyHtml: `<p>Dans une interface, <code>double aire();</code> est implicitement <code>public abstract</code>. Si la classe concrète écrit <code>double aire() { ... }</code> sans le mot-clé <code>public</code>, elle réduit la visibilité à <em>package</em> → <strong>erreur de compilation</strong> !</p>`
    },
    miniCheck: {
      question: "Pourquoi la classe Carre ci-dessous (TP7) est-elle rejetée par le compilateur ?",
      code: `public interface Forme {
    double aire();
    double perimetre();
}

public class Carre implements Forme {
    private double cote;
    public Carre(double c) { this.cote = c; }
    double aire() { return cote * cote; }
    public double perimetre() { return 4 * cote; }
}`,
      options: [
        "Forme devrait utiliser le mot-clé abstract devant double aire()",
        "Carre devrait écrire extends Forme",
        "La méthode aire() dans Carre n'est pas déclarée public",
        "Une interface interdit les attributs privés dans Carre"
      ],
      correctIndex: 2,
      explanation: "Toute méthode d'interface implémentée dans une classe doit obligatoirement être déclarée public, car elle est implicitement public dans l'interface."
    }
  },

  /* ------------------------------------------------------------------------
     MODULE 08 — static, final, enum & Contrat Object (equals, hashCode, toString)
     ------------------------------------------------------------------------ */
  {
    id: "static-final-object",
    number: "08",
    group: "mecanismes",
    keywords: "static final enum enumeration values valueof equals hashcode tostring package import",
    title: "static, final, enum & Contrat Object (equals / hashCode)",
    subtitle: "Maîtriser les membres de classe, les énumérations typées et l'égalité logique des objets.",
    objectives: [
      "Utiliser static (portée classe), final (variable, méthode, classe) et package / import.",
      "Concevoir une énumération Java riche (enum avec attributs, constructeur et méthodes).",
      "Respecter le contrat indissociable equals() + hashCode() et redéfinir toString()."
    ],
    summaryHtml: `
      <ul>
        <li><strong><code>static</code></strong> : membre rattaché à la <strong>classe</strong> (partagé par toutes les instances, appelable via <code>Classe.membre</code>, sans accès à <code>this</code>).</li>
        <li><strong><code>final</code></strong> : sur une variable → affectable une seule fois ; sur une méthode → non redéfinissable ; sur une classe (<code>String</code>) → non héritable.</li>
        <li><strong><code>enum</code> (Cours INPT)</strong> : en Java, une énumération est une véritable classe possédant un ensemble fini d'instances constantes (ex. <code>Priorite.HAUTE</code>), pouvant embarquer attributs <code>private final</code>, constructeur privé et méthodes (ainsi que <code>values()</code>, <code>valueOf(String)</code> et <code>ordinal()</code>).</li>
      </ul>
    `,
    codeExample: {
      filename: "NiveauAlerte.java",
      code: `public enum NiveauAlerte {
    INFO(1, "Information"),
    CRITIQUE(3, "Intervention immédiate");

    private final int code;
    private final String description;

    // Constructeur d'un enum : toujours privé (implicite)
    NiveauAlerte(int code, String description) {
        this.code = code;
        this.description = description;
    }

    public int getCode() { return code; }
    public String getDescription() { return description; }
}`
    },
    comparison: {
      title: "== vs Contrat complet equals() + hashCode()",
      beforeTitle: "== (compare uniquement les adresses mémoire)",
      beforeCode: `Etudiant e1 = new Etudiant("N123");
Etudiant e2 = new Etudiant("N123");

System.out.println(e1 == e2);      // false (@0x10 != @0x20)
// Sans redéfinition, Object.equals fait aussi (this == o) -> false !`,
      beforeNote: "De plus, System.out.println(e1) sans toString() affiche Etudiant@4f023edb.",
      afterTitle: "equals() + hashCode() + toString() cohérents",
      afterCode: `public class Etudiant {
    private final String cne;
    public Etudiant(String cne) { this.cne = cne; }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Etudiant autre)) return false;
        return Objects.equals(this.cne, autre.cne);
    }

    @Override
    public int hashCode() { return Objects.hash(cne); }

    @Override
    public String toString() { return "Etudiant[" + cne + "]"; }
}`,
      afterNote: "Règle d'or : deux objets égaux selon equals() DOIVENT retourner le même hashCode(), sinon HashSet et HashMap échouent à détecter les doublons !"
    },
    trap: {
      title: "Piège classique : redéfinir equals() en oubliant hashCode() (ou avec la mauvaise signature)",
      bodyHtml: `<p><strong>1.</strong> Écrire <code>public boolean equals(Etudiant e)</code> au lieu de <code>equals(Object o)</code> est une <strong>surcharge</strong> et non une redéfinition : <code>ArrayList.contains()</code> l'ignorera totalement ! Mettez toujours <code>@Override</code>.<br/><strong>2.</strong> Si <code>e1.equals(e2)</code> vaut <code>true</code> mais que <code>hashCode()</code> n'est pas redéfini, un <code>HashSet&lt;Etudiant&gt;</code> acceptera d'insérer <code>e1</code> ET <code>e2</code> comme s'ils étaient différents !</p>`
    },
    miniCheck: {
      question: "Que va afficher ce programme utilisant static et un enum ?",
      code: `enum Statut { ACTIF, SUSPENDU }

public class Compte {
    private static int total = 0;
    private int id;
    private Statut statut = Statut.ACTIF;

    public Compte() { this.id = ++total; }

    public static void main(String[] args) {
        Compte c1 = new Compte();
        Compte c2 = new Compte();
        System.out.println(c1.id + " - " + Compte.total + " - " + Statut.values().length);
    }
}`,
      options: [
        "2 - 2 - 2",
        "1 - 2 - 2",
        "1 - 1 - 2",
        "0 - 2 - 2"
      ],
      correctIndex: 1,
      explanation: "c1 reçoit ++total soit id = 1. Lors de new Compte() pour c2, l'attribut static 'total' passe à 2 (mais c1.id reste propre à c1 et vaut 1). Enfin, Statut.values() renvoie le tableau des 2 constantes de l'enum."
    }
  },

  /* ------------------------------------------------------------------------
     MODULE 09 — Gestion des Exceptions (try/catch/finally & try-with-resources)
     ------------------------------------------------------------------------ */
  {
    id: "exceptions",
    number: "09",
    group: "mecanismes",
    keywords: "exception try catch finally throw throws checked unchecked runtimeexception scanner autocloseable tp6",
    title: "Gestion des Exceptions & try-with-resources",
    subtitle: "Gérer proprement les erreurs d'exécution et la fermeture automatique des ressources.",
    objectives: [
      "Distinguer Checked Exceptions (Exception : déclaration obligatoire) et Unchecked (RuntimeException).",
      "Utiliser throw (lever) vs throws (annoncer) et ordonner les blocs catch.",
      "Fermer proprement fichiers et flux avec finally ou try-with-resources."
    ],
    summaryHtml: `
      <p>La hiérarchie <code>Throwable</code> sépare les pannes JVM (<code>Error</code>) des exceptions applicatives (<code>Exception</code>) :</p>
      <ul>
        <li><strong>Checked Exceptions</strong> (héritent d'<code>Exception</code> hors <code>RuntimeException</code>, ex. <code>IOException</code>) : règle <em>Handle or Declare</em> vérifiée par le compilateur (<code>try/catch</code> ou <code>throws</code> obligatoire).</li>
        <li><strong>Unchecked Exceptions</strong> (héritent de <code>RuntimeException</code>, ex. <code>NullPointerException</code>, <code>IllegalArgumentException</code>, <code>NumberFormatException</code>) : non imposées dans la signature.</li>
      </ul>
    `,
    walkthrough: {
      title: "Exception métier personnalisée & fermeture automatique try-with-resources",
      code: `public class SoldeInsuffisantException extends Exception { // Checked
    public SoldeInsuffisantException(String msg) { super(msg); }
}

public void retirer(double m) throws SoldeInsuffisantException {
    if (m > solde) throw new SoldeInsuffisantException("Solde dépassé");
    solde -= m;
}

// try-with-resources (Java 7+) : ferme automatiquement toute ressource AutoCloseable !
try (BufferedReader br = Files.newBufferedReader(Path.of("notes.txt"))) {
    System.out.println(br.readLine());
} catch (IOException e) {
    System.err.println("Erreur lecture : " + e.getMessage());
}`,
      steps: [
        { badge: "throw vs throws", text: "<code>throw new ...</code> déclenche l'exception dans le code ; <code>throws ...</code> l'annonce dans la signature de la méthode." },
        { badge: "Ordre des catch", text: "Toujours capturer la sous-classe <strong>plus spécifique avant</strong> la super-classe générale (ex. <code>FileNotFoundException</code> avant <code>IOException</code>)." },
        { badge: "try-with-resources", text: "Toute classe implémentant <code>AutoCloseable</code> déclarée dans <code>try (...)</code> est fermée automatiquement à la sortie du bloc, même en cas d'exception." }
      ]
    },
    trap: {
      title: "Pièges classiques (TP6 & Scanner TD2)",
      bodyHtml: `<p><strong>1.</strong> Écrire <code>catch (Exception e)</code> avant <code>catch (ArithmeticException e)</code> empêche la compilation (code mort).<br/><strong>2.</strong> Le bloc <code>finally</code> s'exécute <strong>même si</strong> <code>try</code> ou <code>catch</code> contient un <code>return</code> !<br/><strong>3.</strong> Après <code>scanner.nextInt()</code>, le caractère <code>\\n</code> reste dans le tampon : un <code>scanner.nextLine()</code> immédiat lira une chaîne vide <code>""</code>.</p>`
    },
    miniCheck: {
      question: "Que va afficher ce code ?",
      code: `public static int calculer() {
    try {
        int r = 12 / 0;
        return 1;
    } catch (ArithmeticException e) {
        System.out.print("Catch ");
        return 2;
    } finally {
        System.out.print("Finally ");
    }
}
// Appel : System.out.println(calculer());`,
      options: [
        "Catch 2",
        "Catch Finally 2",
        "Finally Catch 2",
        "Erreur de compilation"
      ],
      correctIndex: 1,
      explanation: "La division par zéro saute dans le catch ('Catch ') qui prépare le retour 2. Juste avant de quitter la méthode, Java exécute obligatoirement le bloc finally ('Finally '), puis retourne 2."
    }
  },

  /* ------------------------------------------------------------------------
     MODULE 10 — Collections Génériques & Tri (Comparable / Comparator)
     ------------------------------------------------------------------------ */
  {
    id: "collections-arraylist",
    number: "10",
    group: "mecanismes",
    keywords: "collections arraylist list set hashset treeset map hashmap generique integer comparable compareto comparator tri tp8",
    title: "Collections Génériques (List, Set, Map) & Tri (Comparable)",
    subtitle: "Manipuler et trier dynamiquement des collections d'objets métiers en toute sécurité de typage.",
    objectives: [
      "Choisir entre ArrayList (liste indexée), HashSet/TreeSet (unicité) et HashMap (clé → valeur).",
      "Utiliser les Wrappers (Integer, Double) et typer par l'interface (List<T>).",
      "Trier une liste d'objets métiers via Comparable<T> (compareTo) ou Comparator."
    ],
    summaryHtml: `
      <p>L'API Collections (<code>java.util</code>) remplace avantageusement les tableaux de taille fixe grâce aux <strong>types génériques</strong> <code>&lt;T&gt;</code> :</p>
      <ul>
        <li><code>List&lt;T&gt;</code> (<code>ArrayList</code>) : séquence ordonnée indexée (<code>add</code>, <code>get(i)</code>, <code>set</code>, <code>remove</code>, <code>size()</code>), doublons permis.</li>
        <li><code>Set&lt;T&gt;</code> (<code>HashSet</code> rapide, <code>TreeSet</code> trié) : <strong>aucun doublon</strong>.</li>
        <li><code>Map&lt;K, V&gt;</code> (<code>HashMap</code>) : table clé → valeur (<code>put(k, v)</code> écrase si la clé existe, <code>get(k)</code>, <code>getOrDefault</code>, <code>entrySet()</code>).</li>
      </ul>
    `,
    codeExample: {
      filename: "EtudiantComparable.java",
      code: `public class Etudiant implements Comparable<Etudiant> {
    private String nom;
    private double moyenne;

    public Etudiant(String nom, double moyenne) {
        this.nom = nom;
        this.moyenne = moyenne;
    }

    // Ordre naturel : tri par moyenne décroissante
    @Override
    public int compareTo(Etudiant autre) {
        return Double.compare(autre.moyenne, this.moyenne);
    }
}
// Tri direct d'une List<Etudiant> promo :
// Collections.sort(promo);
// Ou tri ponctuel par nom : promo.sort(Comparator.comparing(e -> e.nom));`
    },
    trap: {
      title: "3 pièges classiques sur les Collections (TP8)",
      bodyHtml: `<p><strong>1.</strong> Pas de primitifs entre chevrons : <code>List&lt;int&gt;</code> est illégal → écrivez <code>List&lt;Integer&gt;</code>.<br/><strong>2.</strong> Sur <code>List&lt;Integer&gt;</code>, <code>notes.remove(1)</code> supprime l'<strong>indice 1</strong> ; écrivez <code>notes.remove(Integer.valueOf(1))</code> pour retirer la valeur <code>1</code>.<br/><strong>3.</strong> Appeler <code>liste.remove(...)</code> pendant une boucle <code>for-each</code> lève <code>ConcurrentModificationException</code> (préférez <code>liste.removeIf(...)</code> ou un <code>Iterator</code>).</p>`
    },
    miniCheck: {
      question: "Que va afficher ce programme ?",
      code: `List<Integer> notes = new ArrayList<>();
notes.add(10);
notes.add(20);
notes.add(1);
notes.remove(1);
System.out.println(notes);`,
      options: [
        "[10, 20]",
        "[10, 1]",
        "[20, 1]",
        "ConcurrentModificationException"
      ],
      correctIndex: 1,
      explanation: "Avec un argument int primitif, Java résout la surcharge vers remove(int index) et retire l'élément situé à l'indice 1 (20), laissant [10, 1]."
    }
  },

  /* ------------------------------------------------------------------------
     MODULE 11 — Lire & Traduire un Diagramme de Classes UML (Complet INPT)
     ------------------------------------------------------------------------ */
  {
    id: "uml-diagramme-classes",
    number: "11",
    group: "mecanismes",
    keywords: "uml diagramme classes visibilite multiplicite merise association agregation composition heritage realisation dependance classe association reflexive",
    title: "Lire & Traduire un Diagramme de Classes UML",
    subtitle: "Maîtriser toutes les relations UML 2.5 du cours INPT et éviter les erreurs de modélisation classiques.",
    objectives: [
      "Lire les symboles (+, -, #, ~, italique, souligné, /dérivé) et les multiplicités UML.",
      "Traduire Héritage (—▷), Réalisation (- - ▷), Composition (◆—), Agrégation (◇—) et Dépendance (- - >).",
      "Appliquer les règles sur les classes d'association, les liens réflexifs et l'héritage vs rôle."
    ],
    summaryHtml: `
      <p>Chaque classe UML comporte 3 compartiments : <strong>Nom</strong> (en <em>italique</em> si abstraite, précédé de <code>«interface»</code> ou <code>«enumeration»</code>), <strong>Attributs</strong> (<code>vis [/] nom : Type</code>, où <code>/age</code> indique un attribut dérivé calculé) et <strong>Opérations</strong>. Tout membre <u>souligné</u> est <code>static</code>.</p>
      <ul>
        <li><strong>Association (<code>—</code> / <code>—&gt;</code>)</strong> : lien structurel durable traduit par un attribut référence (<code>1</code>) ou une collection (<code>*</code>). Si une classe est reliée à elle-même (<strong>association réflexive</strong>, ex. <code>Employe</code> <em>supérieur / subordonné</em>), les <strong>noms de rôles</strong> aux extrémités sont obligatoires !</li>
        <li><strong>Agrégation (<code>◇—</code>) vs Composition (<code>◆—</code>)</strong> : losange vide = regroupement faible (cycles de vie indépendants) ; losange plein côté composite = possession exclusive et destruction en cascade.</li>
        <li><strong>Dépendance (<code>- - - &gt;</code>)</strong> : usage ponctuel (paramètre d'une méthode ou variable locale) <strong>sans attribut conservé</strong> dans la classe.</li>
      </ul>
    `,
    diagramId: "uml-relations-overview",
    walkthrough: {
      title: "Les 4 règles méthodologiques incontournables aux examens UML (Cours INPT)",
      code: `// Traduction de Ordonnance [1] ◆——— [1..*] LigneOrdonnance ———> [1] Medicament
public class Ordonnance implements Facturable {
    // Composition ◆— : liste privée gérée exclusivement par Ordonnance
    private final List<LigneOrdonnance> lignes = new ArrayList<>();

    // Dépendance - - > GrilleTarifaire : reçue en paramètre, pas stockée en attribut !
    public double calculerRemboursement(GrilleTarifaire grille) { ... }
}`,
      steps: [
        { badge: "1. UML ≠ Merise", text: "En UML, la multiplicité s'écrit à l'<strong>extrémité opposée</strong> ! Sur <code>Ordonnance [1] ◆— [1..*] Ligne</code>, 1 ordonnance possède 1 à N lignes." },
        { badge: "2. Zéro clé étrangère", text: "N'écrivez <strong>jamais</strong> <code>- idMedecin : int</code> comme attribut UML lorsqu'une association relie déjà les deux classes." },
        { badge: "3. Classe d'association", text: "Une classe d'association (reliée en pointillés au trait) n'autorise qu'<strong>UN SEUL lien par couple d'objets</strong>. Si le lien peut se répéter dans le temps (ex. plusieurs consultations entre un même patient et médecin), créez une <strong>vraie classe intermédiaire</strong> <code>Consultation</code> !" },
        { badge: "4. Héritage ≠ Rôle", text: "N'utilisez jamais l'héritage pour un statut temporaire (ex. <code>EtudiantBoursier extends Etudiant</code>), car en Java un objet ne peut jamais changer de classe après <code>new</code> ! Préférez une association/composition." }
      ]
    },
    trap: {
      title: "Récapitulatif éclair : ne confondez jamais les 4 flèches UML !",
      bodyHtml: `<p><code>———▷</code> (trait plein + triangle vide) = <code>extends</code> · <code>- - - ▷</code> (pointillé + triangle vide) = <code>implements</code> · <code>———&gt;</code> (trait plein + flèche ouverte) = association navigable (attribut durable) · <code>- - - &gt;</code> (pointillé + flèche ouverte) = dépendance ponctuelle (paramètre/variable locale).</p>`
    },
    miniCheck: {
      question: "Sur le lien UML : Etudiant [0..*] ————> [1] Filiere, quelle traduction Java est exacte ?",
      code: `// Association orientée : Etudiant (0..*) -----> (1) Filiere`,
      options: [
        "Dans Etudiant : private List<Filiere> filieres;",
        "Dans Etudiant : private int idFiliere;",
        "Dans Etudiant : private Filiere filiere; (et aucun attribut Etudiant dans Filiere)",
        "Dans Filiere : private Filiere etudiant;"
      ],
      correctIndex: 2,
      explanation: "La navigabilité part d'Etudiant vers Filiere avec la multiplicité 1 côté cible (Filiere) : chaque Etudiant possède donc une référence unique private Filiere filiere;, sans clé étrangère relationnelle ni référence retour."
    }
  }
];
