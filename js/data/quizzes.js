/* ==========================================================================
   QUIZ MULTIPLES — 4 Thèmes Ciblés + 1 Examen Blanc Mixte (40 Questions)
   Chaque question inclut une explication pédagogique immédiate en français.
   ========================================================================== */

export const QUIZ_DECKS = [
  /* ========================================================================
     THÈME 1 — Bases, Mémoire & Encapsulation (8 Questions)
     ======================================================================== */
  {
    id: "bases-encapsulation",
    title: "1. Bases, Mémoire & Encapsulation",
    shortMeta: "8 questions · Stack/Heap, paramètres, this, visibilités",
    description: "Références mémoire, passage par valeur, immuabilité de String, constructeurs et protection des invariants.",
    questions: [
      {
        id: "be-1",
        question: "Après l'exécution de ces instructions, combien d'objets Compte existent réellement dans le Tas (Heap) ?",
        code: `Compte a = new Compte("Lina", 1000);
Compte b = a;
Compte c = null;`,
        options: [
          "3 objets Compte",
          "2 objets Compte",
          "1 seul objet Compte",
          "Aucun tant qu'aucune méthode n'est appelée"
        ],
        correctIndex: 2,
        explanation: "Seul l'opérateur new alloue une instance sur le Heap. 'b = a' copie uniquement l'adresse vers le même objet, et 'c = null' ne pointe vers aucune instance : il n'y a donc qu'un seul objet Compte."
      },
      {
        id: "be-2",
        question: "Que va afficher ce programme illustrant le passage de paramètres en Java ?",
        code: `static void maj(Compte c1, Compte c2) {
    c1.deposer(300);
    c2 = new Compte("Autre", 9000);
}
// Dans main :
Compte a = new Compte("Lina", 1000);
Compte b = new Compte("Amine", 500);
maj(a, b);
System.out.println(a.getSolde() + " / " + b.getSolde());`,
        options: [
          "1000 / 500",
          "1300 / 9000",
          "1300 / 500",
          "1000 / 9000"
        ],
        correctIndex: 2,
        explanation: "Java passe les références par VALEUR : c1.deposer(300) suit l'adresse copiée et modifie l'objet de 'a' sur le Heap (1300). En revanche, 'c2 = new Compte(...)' écrase uniquement la variable locale c2 sans toucher à la référence 'b' de main (qui reste à 500) !"
      },
      {
        id: "be-3",
        question: "Que va afficher ce code manipulant une chaîne String ?",
        code: `String filiere = "sesnum";
filiere.replace("ses", "SES");
filiere.toUpperCase();
System.out.println(filiere);`,
        options: [
          "SESNUM",
          "SESnum",
          "sesnum",
          "null"
        ],
        correctIndex: 2,
        explanation: "En Java, la classe String est totalement IMMUABLE : replace() et toUpperCase() créent et retournent de nouvelles chaînes sans jamais modifier l'objet existant. Comme la valeur de retour n'est pas réaffectée à 'filiere', elle vaut toujours \"sesnum\"."
      },
      {
        id: "be-4",
        question: "Pourquoi la classe Test ci-dessous provoque-t-elle une erreur de compilation ?",
        code: `class Capteur {
    private String code;
    public Capteur(String code) {
        this.code = code;
    }
}

public class Test {
    public static void main(String[] args) {
        Capteur c = new Capteur();
    }
}`,
        options: [
          "L'attribut code est private",
          "Dès qu'un constructeur avec paramètres est défini, Java ne génère plus le constructeur vide par défaut",
          "Une classe non publique ne peut pas avoir de constructeur public",
          "Il manque un type de retour void sur public Capteur(String code)"
        ],
        correctIndex: 1,
        explanation: "Le compilateur ne fournit un constructeur sans argument implicite QUE si vous n'écrivez aucun constructeur dans la classe. Ici Capteur(String) existe, donc new Capteur() n'existe plus."
      },
      {
        id: "be-5",
        question: "Quel modificateur d'accès rend un attribut visible dans son propre paquetage ET dans les sous-classes situées dans un autre paquetage ?",
        options: [
          "private",
          "Aucun mot-clé (visibilité par défaut / package)",
          "protected",
          "final"
        ],
        correctIndex: 2,
        explanation: "protected autorise l'accès à toutes les classes du même package ainsi qu'aux classes filles (extends), même lorsqu'elles appartiennent à un autre package."
      },
      {
        id: "be-6",
        question: "Que va afficher ce code ?",
        code: `public class Boite {
    private int poids = 5;

    public void changerPoids(int poids) {
        poids = poids;
    }

    public static void main(String[] args) {
        Boite b = new Boite();
        b.changerPoids(42);
        System.out.println(b.poids);
    }
}`,
        options: [
          "42",
          "5",
          "0",
          "Erreur de compilation"
        ],
        correctIndex: 1,
        explanation: "Dans changerPoids(int poids), le paramètre local 'poids' masque l'attribut d'instance. L'instruction 'poids = poids;' réaffecte le paramètre à lui-même ! Sans 'this.poids = poids;', l'attribut garde sa valeur 5."
      },
      {
        id: "be-7",
        question: "Quelle est la meilleure pratique POO pour modéliser le solde d'un CompteBancaire ?",
        options: [
          "Déclarer public double solde; pour éviter d'écrire des méthodes inutiles",
          "Déclarer private double solde; avec un setSolde(double s) public sans condition",
          "Déclarer private double solde;, un accesseur getSolde() et des méthodes métiers deposer() / retirer() validant les montants",
          "Déclarer public static double solde; pour le partager entre tous les comptes"
        ],
        correctIndex: 2,
        explanation: "L'encapsulation ne consiste pas à générer mécaniquement des setters publics : elle sert à garantir les invariants métiers (montant > 0, solde suffisant) à chaque transition d'état."
      },
      {
        id: "be-8",
        question: "Où doit obligatoirement se placer l'appel this(...) lorsqu'un constructeur délègue à un autre constructeur de la même classe ?",
        options: [
          "À la toute dernière ligne du constructeur",
          "En toute première instruction du constructeur",
          "N'importe où dans le constructeur, voire dans une condition if",
          "Dans une méthode static d'initialisation"
        ],
        correctIndex: 1,
        explanation: "Le chaînage de constructeurs via this(...) (tout comme super(...)) doit être la première instruction exécutée dans le corps du constructeur, sous peine d'erreur de compilation."
      }
    ]
  },

  /* ========================================================================
     THÈME 2 — Héritage, Polymorphisme & Abstraction (7 Questions)
     ======================================================================== */
  {
    id: "heritage-polymorphisme",
    title: "2. Héritage, Polymorphisme & Abstraction",
    shortMeta: "7 questions · extends, super, @Override, cast, interface",
    description: "Liaison dynamique, type déclaré vs réel, downcasting/instanceof et contrats abstraits.",
    questions: [
      {
        id: "hp-1",
        question: "Pourquoi la sous-classe Camion ne compile-t-elle pas ?",
        code: `class Vehicule {
    private String immatriculation;
    public Vehicule(String imm) {
        this.immatriculation = imm;
    }
}

class Camion extends Vehicule {
    private double tonnage;
    public Camion(String imm, double tonnage) {
        this.tonnage = tonnage;
    }
}`,
        options: [
          "L'attribut immatriculation devrait être public",
          "Java interdit d'hériter d'une classe ayant un attribut private",
          "Camion n'appelle pas super(imm), donc Java tente d'insérer super() sans argument qui n'existe pas dans Vehicule",
          "Il manque @Override devant le constructeur Camion"
        ],
        correctIndex: 2,
        explanation: "En l'absence d'appel explicite à super(...), Java insère super(); en 1re ligne du constructeur fille. Comme Vehicule n'a pas de constructeur Vehicule(), la compilation échoue. Solution : ajouter super(imm); en 1re ligne."
      },
      {
        id: "hp-2",
        question: "Quelle différence fondamentale sépare la surcharge (overloading) de la redéfinition (overriding) ?",
        options: [
          "La surcharge change la liste des paramètres (résolue à la compilation) ; la redéfinition garde la même signature dans une sous-classe (résolue à l'exécution)",
          "La surcharge nécessite extends ; la redéfinition se fait dans la même classe",
          "La surcharge utilise @Override ; la redéfinition utilise static",
          "Il n'y a aucune différence en Java, les deux mots sont synonymes"
        ],
        correctIndex: 0,
        explanation: "Surcharge = même nom mais paramètres différents (choix fixé par le compilateur). Redéfinition = même nom, mêmes paramètres et retour compatible dans une sous-classe (liaison dynamique par la JVM au runtime)."
      },
      {
        id: "hp-3",
        question: "Que va afficher ce programme ?",
        code: `class Instrument {
    public String jouer() { return "Son générique"; }
}
class Piano extends Instrument {
    @Override
    public String jouer() { return "Accord de piano"; }
}

public class Concert {
    public static void main(String[] args) {
        Instrument inst = new Piano();
        System.out.println(inst.jouer());
    }
}`,
        options: [
          "Son générique",
          "Accord de piano",
          "Erreur de compilation (types incompatibles)",
          "ClassCastException à l'exécution"
        ],
        correctIndex: 1,
        explanation: "Grâce à la liaison dynamique (dynamic binding), bien que le type déclaré de 'inst' soit Instrument, son type réel en mémoire est Piano : c'est donc Piano.jouer() qui est exécutée."
      },
      {
        id: "hp-4",
        question: "Que produit ce downcasting ?",
        code: `class Animal {}
class Chien extends Animal {}
class Chat extends Animal {}

// Dans main :
Animal a = new Chat();
Chien c = (Chien) a;`,
        options: [
          "Erreur de compilation : impossible de caster un Animal en Chien",
          "Compile sans erreur, mais lève ClassCastException à l'exécution car l'objet réel est un Chat",
          "Compile et affecte automatiquement null à la variable c",
          "Transforme dynamiquement l'objet Chat en Chien sur le Heap"
        ],
        correctIndex: 1,
        explanation: "Chien étant une sous-classe d'Animal, le compilateur autorise le cast explicite (Chien) a. Mais au runtime, la JVM constate que l'instance réelle en mémoire est un Chat et lève ClassCastException. Il faut toujours tester if (a instanceof Chien) avant !"
      },
      {
        id: "hp-5",
        question: "Parmi ces affirmations sur les classes abstraites et les interfaces en Java moderne, laquelle est EXACTE ?",
        options: [
          "Une classe peut hériter de plusieurs classes abstraites (extends A, B)",
          "Une interface peut posséder un constructeur pour initialiser des attributs privés d'instance",
          "Une classe ne peut étendre qu'une seule classe (abstraite ou non), mais peut implémenter plusieurs interfaces (implements I1, I2)",
          "Une classe abstraite est obligée d'avoir uniquement des méthodes abstraites"
        ],
        correctIndex: 2,
        explanation: "Java impose l'héritage simple de classe (un seul extends) mais autorise l'implémentation multiple d'interfaces. Une classe abstraite peut très bien mélanger attributs d'instance, constructeurs, méthodes concrètes et méthodes abstraites."
      },
      {
        id: "hp-6",
        question: "Que va afficher ce code mêlant méthode static et héritage ?",
        code: `class Parent {
    public static String type() { return "Parent"; }
}
class Enfant extends Parent {
    public static String type() { return "Enfant"; }
}
// Dans main :
Parent p = new Enfant();
System.out.println(p.type());`,
        options: [
          "Enfant",
          "Parent",
          "Parent Enfant",
          "NullPointerException"
        ],
        correctIndex: 1,
        explanation: "Piège classique ! Les méthodes static appartiennent à la classe et ne sont JAMAIS soumises au polymorphisme dynamique (masquage / hiding, pas d'overriding). L'appel est résolu à la compilation sur le type déclaré Parent."
      },
      {
        id: "hp-7",
        question: "Quel est l'intérêt principal d'écrire systématiquement l'annotation @Override devant une méthode redéfinie ?",
        options: [
          "Accélérer la vitesse d'exécution de la boucle par un facteur 2",
          "Rendre la méthode automatiquement public static",
          "Demander au compilateur de vérifier qu'on redéfinit bien une méthode existante du parent (évite une faute de signature transformant la redéfinition en surcharge accidentelle)",
          "Autoriser l'accès aux attributs private de la super-classe"
        ],
        correctIndex: 2,
        explanation: "Si vous écrivez public boolean equals(Etudiant e) au lieu de equals(Object o) avec @Override, le compilateur vous alerte immédiatement de l'erreur de signature !"
      }
    ]
  },

  /* ========================================================================
     THÈME 3 — Pièges de Compilation & Exécution (8 Questions)
     ======================================================================== */
  {
    id: "pieges-compilation",
    title: "3. Pièges de Compilation & Exécution",
    shortMeta: "8 questions · ==, hashCode, tableaux, casts, exceptions",
    description: "Les grands classiques des contrôles écrits : promotion entière, tableaux partiels, HashSet, Scanner et catch.",
    questions: [
      {
        id: "pc-1",
        question: "Que va afficher ce fragment de code ?",
        code: `String a = "INPT";
String b = new String("INPT");
System.out.println((a == b) + " / " + a.equals(b));`,
        options: [
          "true / true",
          "false / true",
          "false / false",
          "true / false"
        ],
        correctIndex: 1,
        explanation: "new String(\"INPT\") force l'allocation d'une nouvelle instance distincte hors du String Pool : les adresses diffèrent donc (a == b vaut false), tandis que a.equals(b) compare les caractères un à un (true)."
      },
      {
        id: "pc-2",
        question: "Une classe Etudiant(String cne) redéfinit correctement equals(Object o) sur le CNE, mais OUBLIE de redéfinir hashCode(). Que se passe-t-il ci-dessous ?",
        code: `Set<Etudiant> inscrits = new HashSet<>();
inscrits.add(new Etudiant("N100"));
inscrits.add(new Etudiant("N100"));
System.out.println(inscrits.size());`,
        options: [
          "Affiche 1 grâce à equals()",
          "Affiche 2 (ou comportement incohérent) car HashSet compare d'abord les hashCode(), qui diffèrent par défaut entre deux instances distinctes",
          "Erreur de compilation : javac interdit equals() sans hashCode()",
          "Lève NullPointerException"
        ],
        correctIndex: 1,
        explanation: "Contrat fondamental d'Object : HashSet range et recherche les objets dans des compartiments (buckets) calculés via hashCode() AVANT d'appeler equals(). Sans redéfinir hashCode(), les deux instances reçoivent deux codes de hachage différents et le doublon n'est pas détecté !"
      },
      {
        id: "pc-3",
        question: "Parmi ces deux lignes manipulant un byte (exercice TD1), que fait le compilateur ?",
        code: `byte b = 10;
b++;         // Ligne A
b = b + 1;   // Ligne B`,
        options: [
          "Les deux lignes compilent sans erreur",
          "La ligne A ne compile pas, mais la ligne B compile",
          "La ligne A compile (cast implicite intégré à ++), mais la ligne B échoue car (b + 1) est promu en int",
          "Aucune des deux lignes ne compile sur un byte"
        ],
        correctIndex: 2,
        explanation: "En Java, toute opération arithmétique binaire (b + 1) promeut les opérandes byte/short en int : ranger un int dans un byte exige un cast explicite b = (byte) (b + 1);. À l'inverse, l'opérateur b++ inclut ce cast implicite !"
      },
      {
        id: "pc-4",
        question: "Que se passe-t-il à l'exécution de ce code sur un tableau partiellement rempli (TP5) ?",
        code: `String[] certifications = new String[3];
certifications[0] = "TOEIC";
for (int i = 0; i < certifications.length; i++) {
    System.out.println(certifications[i].length());
}`,
        options: [
          "Affiche 5, puis 0, puis 0",
          "Affiche 5, puis lève NullPointerException à l'indice i = 1",
          "Lève ArrayIndexOutOfBoundsException à l'indice i = 1",
          "Erreur de compilation sur certifications.length"
        ],
        correctIndex: 1,
        explanation: "Les cases 1 et 2 d'un tableau de String fraîchement créé valent null (pas \"\"). À i = 1, appeler certifications[1].length() revient à faire null.length() → NullPointerException ! Il faut parcourir jusqu'au compteur logique nbCertifications."
      },
      {
        id: "pc-5",
        question: "Pourquoi ce bloc try/catch (inspiré du TP6) est-il rejeté par javac ?",
        code: `try {
    int x = Integer.parseInt("abc");
} catch (Exception e) {
    System.out.println("Erreur générale");
} catch (NumberFormatException e) {
    System.out.println("Format numérique invalide");
}`,
        options: [
          "NumberFormatException n'existe pas en Java",
          "Il manque obligatoirement un bloc finally",
          "catch (Exception e) attrape déjà NumberFormatException : le second catch est du code mort inatteignable, ce que le compilateur interdit",
          "Integer.parseInt ne peut lever aucune exception"
        ],
        correctIndex: 2,
        explanation: "Les blocs catch doivent TOUJOURS être ordonnés de la sous-classe la plus spécifique (NumberFormatException) vers la super-classe la plus générale (Exception)."
      },
      {
        id: "pc-6",
        question: "Quel problème classique survient lors de cet enchaînement Scanner (TD2) ?",
        code: `System.out.print("Âge : ");
int age = scanner.nextInt();
System.out.print("Ville : ");
String ville = scanner.nextLine();`,
        options: [
          "nextInt() ferme automatiquement le flux System.in",
          "nextLine() n'attend pas la saisie de la ville et lit immédiatement une chaîne vide \"\" correspondant au '\\n' laissé par nextInt()",
          "Erreur de compilation : un même Scanner ne peut pas lire un int puis un String",
          "NumberFormatException systématique"
        ],
        correctIndex: 1,
        explanation: "nextInt() consomme uniquement les chiffres mais laisse le retour à la ligne '\\n' dans le buffer d'entrée. Le nextLine() suivant consomme ce '\\n' et renvoie \"\". Remède : lire chaque ligne avec nextLine() + Integer.parseInt()."
      },
      {
        id: "pc-7",
        question: "Que contient la liste valeurs à la fin de ce code ?",
        code: `List<Integer> valeurs = new ArrayList<>();
valeurs.add(3);
valeurs.add(2);
valeurs.add(1);
valeurs.remove(1);
valeurs.remove(Integer.valueOf(1));`,
        options: [
          "[3]",
          "[3, 2]",
          "[2]",
          "[3, 1]"
        ],
        correctIndex: 0,
        explanation: "Au départ : [3, 2, 1]. D'abord remove(1) prend un int primitif → supprime à l'INDICE 1 (l'élément 2), il reste [3, 1]. Ensuite remove(Integer.valueOf(1)) prend un Object → supprime l'OBJET de valeur 1, il reste [3] !"
      },
      {
        id: "pc-8",
        question: "Que se passe-t-il avec ce mot-clé final ?",
        code: `final List<String> modules = new ArrayList<>();
modules.add("POO Java");
modules.add("UML");`,
        options: [
          "Erreur de compilation sur modules.add(...) car la liste est final",
          "UnsupportedOperationException à l'exécution",
          "Le code compile et fonctionne parfaitement : final verrouille la référence 'modules', pas le contenu interne de l'objet ArrayList",
          "Seul le premier add() est accepté"
        ],
        correctIndex: 2,
        explanation: "final sur une variable référence interdit uniquement de la réaffecter (modules = new ArrayList<>() ne compilerait pas), mais l'instance pointée reste mutable !"
      }
    ]
  },

  /* ========================================================================
     THÈME 4 — Lecture & Modélisation UML (6 Questions)
     ======================================================================== */
  {
    id: "uml-conception",
    title: "4. Diagrammes de Classes UML",
    shortMeta: "6 questions · Visibilités, multiplicités, relations",
    description: "Lecture des diagrammes UML 2.5 (cours INPT) et traduction fidèle en code Java.",
    questions: [
      {
        id: "uml-1",
        question: "Dans une boîte de classe UML, comment représente-t-on respectivement un membre static et une méthode abstract ?",
        options: [
          "static en gras, abstract entre parenthèses",
          "static souligné, abstract en italique (ou {abstract})",
          "static précédé de $, abstract précédé de @",
          "static en italique, abstract souligné"
        ],
        correctIndex: 1,
        explanation: "Convention officielle OMG UML : un membre de portée classe (static) est souligné (ex. + COMPTEUR : int), tandis qu'une classe ou opération abstraite s'écrit en italique."
      },
      {
        id: "uml-2",
        question: "Comment lit-on les multiplicités sur le diagramme UML suivant : Immeuble [1] ◆——— [1..*] Appartement ?",
        options: [
          "Un Immeuble contient exactement 1 Appartement, et un Appartement appartient à 1..* Immeubles",
          "Un Immeuble est composé de 1 à plusieurs Appartements, et chaque Appartement appartient à exactement 1 Immeuble (et disparaît si l'Immeuble est détruit)",
          "Un Appartement peut exister sans Immeuble",
          "Immeuble hérite de la classe Appartement"
        ],
        correctIndex: 1,
        explanation: "En UML (à l'inverse de Merise !), la multiplicité se lit du côté de la classe cible : de Immeuble vers Appartement on lit '1..*', et le losange plein ◆ côté Immeuble indique une composition forte (cycle de vie lié)."
      },
      {
        id: "uml-3",
        question: "Quelle différence de traduction Java sépare une Association orientée (Facture ———> Client) d'une simple Dépendance (Facture - - - > GrilleTarifaire) ?",
        options: [
          "Aucune, les deux deviennent un extends en Java",
          "L'association durable se traduit par un attribut dans Facture (private Client client;), tandis que la dépendance ponctuelle correspond à un simple paramètre de méthode ou variable locale sans attribut stocké",
          "La dépendance correspond à implements alors que l'association correspond à import",
          "La dépendance crée une collection statique"
        ],
        correctIndex: 1,
        explanation: "Une association (trait plein) représente un lien structurel durable en mémoire (attribut d'instance), tandis qu'une dépendance (flèche ouverte pointillée - - ->) exprime un usage temporaire (ex. calculerTTC(GrilleTarifaire g))."
      },
      {
        id: "uml-4",
        question: "Quelle erreur méthodologique majeure apparaît si l'on écrit l'attribut '- idClient : int' dans une classe Commande reliée par une association à la classe Client ?",
        options: [
          "Aucune, c'est obligatoire en UML comme en SQL",
          "On introduit une clé étrangère relationnelle dans un modèle objet : en UML/POO, l'association elle-même exprime déjà la référence objet (private Client client;)",
          "L'identifiant devrait être public (+ idClient)",
          "Il faut utiliser un float au lieu d'un int"
        ],
        correctIndex: 1,
        explanation: "Règle d'or du cours UML : pas de clés étrangères dans un diagramme de classes ! Les liens entre objets sont portés par les associations (traduites par des références d'objets ou collections en Java)."
      },
      {
        id: "uml-5",
        question: "Quand a-t-on le droit d'utiliser une Classe d'Association (reliée en pointillés au trait d'association entre A et B) ?",
        options: [
          "Uniquement s'il existe au plus UN seul lien porteur d'attributs par couple d'instances (a, b)",
          "Dès qu'un même patient peut effectuer plusieurs consultations à des dates différentes chez le même médecin",
          "Pour remplacer un héritage multiple en Java",
          "Pour représenter une interface fonctionnelle"
        ],
        correctIndex: 0,
        explanation: "Piège classique du TD UML : une classe d'association identifie chaque lien par le couple unique (a, b). Si le lien peut se répéter entre les deux mêmes objets (ex. consultations successives), il faut créer une VRAIE classe intermédiaire Consultation !"
      },
      {
        id: "uml-6",
        question: "Quelle flèche UML correspond au mot-clé Java 'implements' ?",
        options: [
          "Trait plein avec triangle fermé vide (———▷)",
          "Trait pointillé avec triangle fermé vide (- - - ▷) pointant vers «interface»",
          "Trait plein avec losange plein (◆———)",
          "Trait pointillé avec flèche ouverte simple (- - - >)"
        ],
        correctIndex: 1,
        explanation: "La réalisation d'interface se note par un trait pointillé terminé par un triangle vide (- - - ▷), tandis que le trait plein + triangle vide (———▷) représente l'héritage de classe (extends)."
      }
    ]
  },

  /* ========================================================================
     THÈME 5 — Examen Blanc Mixte (Synthèse Générale — 11 Questions)
     ======================================================================== */
  {
    id: "examen-final-mixte",
    title: "5. Examen Blanc Final (Mixte)",
    shortMeta: "11 questions · Synthèse complète Java POO & UML",
    description: "Simulation complète couvrant l'ensemble du programme SESNum : mémoire, 4 piliers, enum, exceptions, collections/Comparable et UML.",
    questions: [
      {
        id: "ef-1",
        question: "Que va afficher ce programme combinant héritage, constructeurs et polymorphisme ?",
        code: `class Base {
    public Base() { System.out.print("1 "); }
    public void info() { System.out.print("Base "); }
}
class Derivee extends Base {
    public Derivee() { System.out.print("2 "); }
    @Override
    public void info() { System.out.print("Derivee "); }
}
// Dans main :
Base obj = new Derivee();
obj.info();`,
        options: [
          "2 1 Derivee ",
          "1 2 Base ",
          "1 2 Derivee ",
          "2 Base "
        ],
        correctIndex: 2,
        explanation: "Lors de new Derivee(), le constructeur parent Base() s'exécute d'abord ('1 '), suivi de Derivee() ('2 '). Puis obj.info() utilise la liaison dynamique vers le type réel Derivee ('Derivee ')."
      },
      {
        id: "ef-2",
        question: "Attention au piège de la SURCHARGE combinée au type déclaré ! Que va afficher ce code ?",
        code: `class Forme {}
class Cercle extends Forme {}

class Afficheur {
    public void decrire(Forme f)  { System.out.println("Forme quelconque"); }
    public void decrire(Cercle c) { System.out.println("Cercle précis"); }
}
// Dans main :
Forme f = new Cercle();
new Afficheur().decrire(f);`,
        options: [
          "Cercle précis",
          "Forme quelconque",
          "Les deux lignes l'une après l'autre",
          "Erreur d'ambiguïté à la compilation"
        ],
        correctIndex: 1,
        explanation: "decrire(Forme) et decrire(Cercle) sont deux méthodes SURCHARGÉES (paramètres différents), pas redéfinies ! Or la surcharge est résolue à la COMPILATION selon le TYPE DÉCLARÉ de l'argument passé ('f' est déclarée Forme) → affiche 'Forme quelconque'."
      },
      {
        id: "ef-3",
        question: "Que vaut l'expression suivante en Java : 17 / 5 + \" DH\" + 2 + 3 ?",
        options: [
          "3.4 DH5",
          "3 DH5",
          "3 DH23",
          "3.4 DH23"
        ],
        correctIndex: 2,
        explanation: "L'évaluation se fait de gauche à droite : 17 / 5 est une division entière entre deux int → 3. Ensuite 3 + \" DH\" donne \"3 DH\" (String). Dès lors, les + suivants font de la concaténation de chaînes : \"3 DH\" + 2 → \"3 DH2\", puis + 3 → \"3 DH23\" !"
      },
      {
        id: "ef-4",
        question: "Parmi ces déclarations de collections génériques, laquelle compile sans erreur ?",
        options: [
          "List<double> mesures = new ArrayList<>();",
          "List<Double> mesures = new List<>();",
          "List<Double> mesures = new ArrayList<>();",
          "ArrayList<Object> mesures = new ArrayList<Double>();"
        ],
        correctIndex: 2,
        explanation: "(1) double primitif est interdit en générique (utiliser Double). (2) List est une interface, donc new List<>() est interdit. (4) En Java les génériques sont invariants : ArrayList<Double> n'est PAS un sous-type de ArrayList<Object> ! Seule List<Double> mesures = new ArrayList<>(); est valide."
      },
      {
        id: "ef-5",
        question: "Pour pouvoir trier une List<Etudiant> directement avec Collections.sort(liste) selon un ordre naturel, que doit faire la classe Etudiant ?",
        options: [
          "Étendre la classe abstraite ArrayList",
          "Implémenter l'interface Comparable<Etudiant> et redéfinir public int compareTo(Etudiant autre)",
          "Déclarer tous ses attributs static",
          "Redéfinir uniquement la méthode toString()"
        ],
        correctIndex: 1,
        explanation: "Collections.sort(List<T>) s'appuie sur l'ordre naturel défini par l'interface Comparable<T> et sa méthode compareTo(T o) (négatif si this < o, 0 si égal, positif si this > o)."
      },
      {
        id: "ef-6",
        question: "Une méthode déclare : public void chargerFichier() throws IOException. Qu'impose le compilateur à toute méthode qui l'appelle ?",
        options: [
          "Rien, IOException est une RuntimeException facultative",
          "L'appelant doit obligatoirement soit capturer IOException dans un try/catch, soit la propager dans sa propre signature avec throws",
          "L'appelant doit être déclaré static",
          "L'appelant doit fermer la JVM avec System.exit(0)"
        ],
        correctIndex: 1,
        explanation: "IOException est une exception vérifiée (checked exception, sous-classe directe d'Exception et non de RuntimeException) : la règle Handle or Declare (attraper ou propager avec throws) s'applique strictement à la compilation."
      },
      {
        id: "ef-7",
        question: "Que va afficher cet extrait utilisant un HashSet et un HashMap (TP8) ?",
        code: `Set<String> villes = new HashSet<>();
villes.add("Rabat");
villes.add("Fès");
villes.add("Rabat");

Map<String, Integer> codes = new HashMap<>();
codes.put("Rabat", 10000);
codes.put("Rabat", 10100);

System.out.println(villes.size() + " - " + codes.get("Rabat"));`,
        options: [
          "3 - 10000",
          "2 - 10000",
          "2 - 10100",
          "3 - 10100"
        ],
        correctIndex: 2,
        explanation: "Un Set ignore les doublons : villes contient seulement {\"Rabat\", \"Fès\"} (taille 2). Dans une Map, appeler put() avec une clé déjà présente écrase l'ancienne valeur par la nouvelle (10100)."
      },
      {
        id: "ef-8",
        question: "Pourquoi ne peut-on pas écrire directement 'System.out.println(nom);' dans public static void main(String[] args) si 'private String nom;' est un attribut non statique de la même classe ?",
        options: [
          "Parce que nom est private",
          "Parce que main() est static (exécutée sans instance courante 'this') : un attribut d'instance n'existe qu'à travers un objet créé avec new",
          "Parce que main() ne retourne rien (void)",
          "Parce que String ne peut pas être affiché avec println"
        ],
        correctIndex: 1,
        explanation: "Un contexte static n'est rattaché à aucune instance (pas de 'this'). Pour accéder à un attribut ou une méthode d'instance depuis main(), il faut d'abord instancier un objet."
      },
      {
        id: "ef-9",
        question: "Dans un diagramme UML, vous voyez : ServiceHospitalier ◇——— [0..*] Medecin. Que signifie le losange VIDE (◇) côté ServiceHospitalier ?",
        options: [
          "Une composition forte : si le service ferme, tous les objets Medecin sont détruits en mémoire",
          "Une agrégation (relation Tout/Partie faible) : le service regroupe des médecins, mais leurs cycles de vie restent indépendants",
          "Medecin est une classe abstraite héritant de ServiceHospitalier",
          "ServiceHospitalier est une interface implémentée par Medecin"
        ],
        correctIndex: 1,
        explanation: "Losange vide ◇ = Agrégation (regroupement à cycle de vie indépendant, partage possible). Losange plein ◆ = Composition (possession exclusive et destruction en cascade)."
      },
      {
        id: "ef-10",
        question: "Si vous ne redéfinissez PAS la méthode equals(Object o) dans votre classe Point(int x, int y), que retourne p1.equals(p2) pour Point p1 = new Point(2, 5) et Point p2 = new Point(2, 5) ?",
        options: [
          "true, car Java compare automatiquement tous les attributs d'une classe",
          "false, car l'implémentation héritée de java.lang.Object fait simplement return (this == obj);",
          "Erreur de compilation tant que equals n'est pas écrite",
          "Une NullPointerException"
        ],
        correctIndex: 1,
        explanation: "Par défaut, Object.equals(Object) teste uniquement l'égalité des adresses mémoire (this == obj) ! Pour comparer deux instances par leurs attributs métiers, vous devez redéfinir equals() et hashCode()."
      },
      {
        id: "ef-11",
        question: "Une étudiante modélise un système universitaire en faisant hériter EtudiantBoursier et EtudiantNonBoursier de Etudiant. En cours d'année, un étudiant obtient une bourse. Quel principe de modélisation UML/POO cela illustre-t-il ?",
        options: [
          "C'est un usage idéal de l'héritage en Java",
          "Piège du rôle/état temporaire : en Java un objet ne peut jamais changer de classe après son new ! Un statut évolutif doit être modélisé par composition/association (ex. Bourse 0..1), pas par héritage",
          "Il suffit de faire un cast (EtudiantBoursier) etudiant pour changer sa classe",
          "Il faut déclarer la classe Etudiant final"
        ],
        correctIndex: 1,
        explanation: "Principe fondamental enseigné en UML : l'héritage (généralisation) exprime une classification permanente et intrinsèque. Pour un rôle ou statut susceptible d'évoluer durant la vie de l'objet, privilégiez la composition ou une association !"
      }
    ]
  }
];
