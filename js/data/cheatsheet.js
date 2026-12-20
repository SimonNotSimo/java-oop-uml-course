/* ==========================================================================
   CHEATSHEET IMPRIMABLE — Fiche Mémo Haute Densité Java POO & UML (A4 PDF)
   Inclut : Anatomie classe + equals/hashCode, Visibilités, Mémoire & String,
   4 Piliers + Casting, Abstract vs Interface, Exceptions & Collections/Tri, UML.
   ========================================================================== */

export const CHEATSHEET_SECTIONS = [
  {
    id: "cs-anatomie",
    title: "1. Squelette d'une Classe Java (Encapsulation & Contrat Object)",
    spanFull: false,
    code: `package ma.inpt.sesnum;
import java.util.Objects;

public class CompteBancaire {
    public static final String DEVISE = "MAD"; // Constante
    private static int nbComptes = 0;          // Attribut de classe

    private final String rib;                  // État privé d'instance
    private double solde;

    public CompteBancaire(String rib, double soldeInitial) {
        this.rib = Objects.requireNonNull(rib);
        this.solde = Math.max(0.0, soldeInitial);
        nbComptes++;
    }
    public CompteBancaire(String rib) { this(rib, 0.0); } // 1re ligne !

    public double getSolde() { return solde; }
    public boolean retirer(double m) {
        if (m <= 0 || m > solde) return false;
        solde -= m;
        return true;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof CompteBancaire c)) return false;
        return Objects.equals(this.rib, c.rib);
    }
    @Override
    public int hashCode() { return Objects.hash(rib); } // Obligatoire avec equals !
    @Override
    public String toString() { return "Compte[" + rib + ", " + solde + "]"; }
}`
  },

  {
    id: "cs-visibilites",
    title: "2. Visibilités, Mémoire (Stack/Heap) & Mots-clés",
    spanFull: false,
    table: {
      headers: ["Modificateur", "UML", "Classe", "Même pkg", "Fille (autre pkg)", "Partout"],
      rows: [
        ["<code>public</code>", "<code>+</code>", "Oui", "Oui", "Oui", "Oui"],
        ["<code>protected</code>", "<code>#</code>", "Oui", "Oui", "Oui", "Non"],
        ["<em>(défaut / package)</em>", "<code>~</code>", "Oui", "Oui", "Non", "Non"],
        ["<code>private</code>", "<code>-</code>", "Oui", "Non", "Non", "Non"]
      ]
    },
    notesHtml: `
      <ul style="font-size:0.82rem;margin-top:0.65rem;margin-bottom:0;">
        <li><strong>Passage par valeur :</strong> muter un paramètre objet (<code>c.deposer(10)</code>) persiste sur le Heap ; réaffecter le paramètre (<code>c = new Compte(...)</code>) ne change rien chez l'appelant.</li>
        <li><strong><code>String</code> immuable :</strong> réaffectez toujours (<code>s = s.toUpperCase();</code>) et comparez avec <code>.equals()</code> (jamais <code>==</code>).</li>
        <li><strong><code>static</code></strong> (<u>souligné</u> UML) : portée classe, sans <code>this</code>, non polymorphe.</li>
        <li><strong><code>final</code></strong> : variable = non réaffectable · méthode = non redéfinissable · classe = non héritable.</li>
        <li><strong><code>enum</code></strong> : classe à instances fixes pouvant avoir attributs <code>private final</code>, constructeur privé et <code>values()</code>.</li>
      </ul>
    `
  },

  {
    id: "cs-piliers",
    title: "3. Les 4 Piliers de la POO & Règles de Casting",
    spanFull: false,
    table: {
      headers: ["Pilier", "Mécanisme Java", "Règle critique à l'examen"],
      rows: [
        ["<strong>Encapsulation</strong>", "<code>private</code> + méthodes validées", "Protéger les invariants ; retourner des copies/vues non modifiables des listes."],
        ["<strong>Héritage</strong>", "<code>extends</code> (héritage simple)", "<code>super(...)</code> en 1re ligne du constructeur fille ; erreur si la mère n'a pas de constructeur vide."],
        ["<strong>Polymorphisme</strong>", "<code>@Override</code> + liaison dynamique", "Compilateur → vérifie sur <strong>type déclaré</strong> ; JVM → exécute le <strong>type réel</strong>."],
        ["<strong>Abstraction</strong>", "<code>abstract class</code> / <code>interface</code>", "<code>new</code> interdit. Une méthode d'interface implémentée doit rester <code>public</code>."]
      ]
    },
    notesHtml: `
      <p style="margin-top:0.6rem;font-size:0.82rem;"><strong>Upcasting</strong> (<code>Employe e = new Ingenieur();</code>) : implicite et sûr. <strong>Downcasting</strong> : vérifier <code>if (e instanceof Ingenieur i)</code> avant cast, sinon <code>ClassCastException</code> au runtime !</p>
    `
  },

  {
    id: "cs-abstract-vs-interface",
    title: "4. Surcharge vs Redéfinition & Abstract vs Interface",
    spanFull: false,
    table: {
      headers: ["Critère", "Classe Abstraite", "Interface"],
      rows: [
        ["Adoption", "<code>extends</code> (1 seule classe)", "<code>implements</code> (plusieurs interfaces)"],
        ["Attributs", "État d'instance autorisé", "Constantes <code>public static final</code>"],
        ["Constructeur", "Oui (via <code>super(...)</code>)", "Non"],
        ["Méthodes", "Abstraites + concrètes", "<code>abstract</code>, <code>default</code>, <code>static</code>"],
        ["Cas d'usage", "Identité & code communs", "Contrat de capacité (« sait faire »)"]
      ]
    },
    notesHtml: `
      <p style="margin-top:0.6rem;font-size:0.82rem;"><strong>Surcharge (Overloading)</strong> = même nom, paramètres différents → résolue à la <em>compilation</em>.<br/><strong>Redéfinition (Overriding)</strong> = même signature dans une sous-classe → résolue à l'<em>exécution</em>.</p>
    `
  },

  {
    id: "cs-exceptions",
    title: "5. Exceptions & try-with-resources",
    spanFull: false,
    code: `// Checked (extends Exception) : try/catch ou throws obligatoire
// Unchecked (extends RuntimeException) : NullPointer, IllegalArgument...
public double diviser(int a, int b) throws CalculException {
    if (b == 0) throw new CalculException("Division par 0");
    return (double) a / b; // Cast AVANT division entière !
}

// Fermeture garantie d'une ressource AutoCloseable :
try (Scanner sc = new Scanner(Path.of("data.txt"))) {
    System.out.println(diviser(Integer.parseInt(sc.nextLine()), 2));
} catch (CalculException | NumberFormatException e) { // Spécifique d'abord
    System.err.println(e.getMessage());
} catch (Exception e) {                               // Général en dernier
    e.printStackTrace();
} finally {
    // Exécuté TOUJOURS (même après un return dans try ou catch)
}`
  },

  {
    id: "cs-collections",
    title: "6. Collections Génériques & Tri (Comparable)",
    spanFull: false,
    code: `// Génériques : Wrappers uniquement (Integer, Double, Character)
List<Etudiant> promo = new ArrayList<>(); // Indexée, doublons OK
promo.add(new Etudiant("Lina", 17.5));
// Attention sur List<Integer> : remove(1) = indice 1 vs remove(Integer.valueOf(1))

Set<String> villes = new HashSet<>();     // Unicité (equals + hashCode !)
Map<String, Double> notes = new HashMap<>();
notes.put("Lina", 17.5);                  // Écrase si la clé existe déjà

// Trier une liste : class Etudiant implements Comparable<Etudiant>
// @Override public int compareTo(Etudiant o) {
//     return Double.compare(o.moyenne, this.moyenne);
// }
Collections.sort(promo); // ou promo.sort(Comparator.comparing(Etudiant::getNom));`
  },

  {
    id: "cs-uml",
    title: "7. Traduction Diagramme de Classes UML 2.5 → Java (Règles INPT)",
    spanFull: true,
    table: {
      headers: ["Notation UML", "Relation", "Signification", "Traduction Java"],
      rows: [
        ["<code>Fille ———▷ Mere</code>", "Généralisation", "Spécialisation permanente (« est un »)", "<code>public class Fille extends Mere</code>"],
        ["<code>Classe - - - ▷ «interface» I</code>", "Réalisation", "Implémentation de contrat", "<code>public class Classe implements I</code>"],
        ["<code>A ———> [1] B</code> / <code>[0..*] B</code>", "Association orientée", "Lien durable en mémoire", "Attribut <code>private B b;</code> ou <code>private List&lt;B&gt; bs;</code>"],
        ["<code>Tout ◇——— [*] Partie</code>", "Agrégation", "Tout/Partie faible (vie indépendante)", "<code>Partie</code> créée dehors et passée à <code>Tout</code>"],
        ["<code>Comp ◆——— [1..*] Elem</code>", "Composition", "Exclusivité & suppression en cascade", "<code>Elem</code> créé et détenu exclusivement par <code>Comp</code>"],
        ["<code>A - - - > B</code>", "Dépendance", "Usage ponctuel (« utilise »)", "Paramètre de méthode ou variable locale (aucun attribut)"]
      ]
    },
    notesHtml: `
      <p style="margin-top:0.5rem;font-size:0.82rem;"><strong>4 pièges d'examen UML :</strong> (1) Multiplicité lue à l'<strong>extrémité opposée</strong> (inverse de Merise) · (2) <strong>Zéro clé étrangère</strong> (<code>idClient</code> interdit) · (3) <strong>Classe d'association</strong> = au plus 1 lien par couple d'objets (sinon créer une vraie classe) · (4) <strong>Héritage ≠ rôle temporaire</strong> + rôles obligatoires sur une association réflexive.</p>
    `
  }
];
