# Java, POO & UML — Plateforme Interactive de Cours (SESNum / INPT)

Application web pédagogique statique, moderne et sans étape de compilation complexe, conçue pour enseigner **Java**, la **Programmation Orientée Objet (POO)** et la lecture de **diagrammes de classes UML** aux élèves-ingénieurs **SESNum** (en amphithéâtre/salle projetée comme en révision autonome).

**URL GitHub Pages :** `https://mouid-mohamed.github.io/java-oop-uml-course/`

---

## Fonctionnalités & Organisation (4 Sections)

1. **Cours Interactif (11 Modules progressifs)**
   - *I. Bases Java & Mémoire* : Fondamentaux TD1–TD3 (primitifs, casts, division entière, immuabilité de `String`, tableaux partiels), Classes/Objets, Pile vs Tas (**Stack vs Heap**), passage de paramètres par valeur, constructeurs, surcharge et auto-référence `this`.
   - *II. Les 4 Piliers de la POO* : **Encapsulation** (visibilités, protection des invariants), **Héritage** (`extends`, `super`), **Polymorphisme** (surcharge vs redéfinition, type déclaré vs type réel, liaison dynamique, upcasting/downcasting & `instanceof`), **Abstraction** (`abstract class` vs `interface`).
   - *III. Mécanismes Clés & UML* : `static`, `final`, `enum` riches, contrat `equals()` + `hashCode()`, `toString()`, Exceptions (`try/catch/finally`, `try-with-resources`, `throw` vs `throws`), Collections génériques (`ArrayList<T>`, `HashSet`, `HashMap`, tri via `Comparable<T>`) et traduction complète de diagrammes de classes **UML 2.5 → Java**.
   - Chaque module intègre des comparateurs **Avant / Après POO**, des schémas vectoriels SVG, des explications pas-à-pas dépliables, les **Pièges classiques d'examen** et un mini-check interactif *« Que va afficher ce code ? »*.

2. **Projet Pratique : Jeu XO (Morpion) en Terminal (Humain vs. Humain)**
   - Atelier guidé en **4 checkpoints compilables** autour des 3 classes `Player`, `Board` et `Game` avec diagramme UML, cahier des charges, solutions repliées par défaut, simulateur interactif `Board` (indices `0–2`, `moveCount`), défis d'évolution POO et archive téléchargeable (`downloads/XO.zip`).

3. **Quiz Multiples (40 Questions commentées)**
   - 4 quiz thématiques (*Bases & Encapsulation*, *Héritage & Polymorphisme*, *Pièges de Compilation & Exécution*, *Diagrammes de Classes UML*) + 1 **Examen Blanc Final Mixte** avec feedback instantané.

4. **Cheatsheet Imprimable (Export PDF A4)**
   - Fiche mémo haute densité avec bouton **« Imprimer / Exporter en PDF »** et règles CSS `@media print` dédiées (masquage automatique de la barre de navigation, coupures de pages propres et rendu clair économe en encre même si le thème sombre est actif).

### Outils pour l'enseignant
- **Thème Clair / Sombre** : Mode clair à fort contraste activé par défaut pour la projection en classe, avec bascule instantanée vers un mode sombre confortable.
- **Mode Présentation** : Agrandit la typographie pour une lecture depuis le fond de la salle, épure l'interface, replie toutes les solutions de code et masque les réponses aux quiz jusqu'au clic en direct (navigation rapide via les flèches `←` et `→`).

---

## Architecture Modulaire des Fichiers

Les données pédagogiques sont strictement séparées des composants d'affichage pour faciliter toute mise à jour du cours :

```text
.
├── index.html                  # Point d'entrée sémantique (chemins 100 % relatifs)
├── .nojekyll                   # Désactive Jekyll sur GitHub Pages
├── css/
│   ├── tokens.css              # Variables de thème (Clair, Sombre, Mode Présentation)
│   ├── layout.css              # Grille responsive & barre de navigation
│   ├── components.css          # Cartes, blocs de code, SVG UML, quiz
│   └── print.css               # Mise en page A4 dédiée à l'export PDF
├── js/
│   ├── app.js                  # Routeur par hash (#section/id), état & raccourcis
│   ├── components/
│   │   ├── diagrams.js         # Schémas vectoriels SVG (Stack/Heap, Héritage, UML, XO)
│   │   ├── highlighter.js      # Coloration syntaxique Java & copie presse-papiers
│   │   └── renderers.js        # Rendu modulaire des 4 sections
│   └── data/
│       ├── courseModules.js    # Contenu des 10 modules du cours
│       ├── xoWorkshop.js       # Contenu des 4 étapes de l'atelier XO (Player, Board, Game)
│       ├── quizzes.js          # Les 5 séries de quiz (33 questions + explications)
│       └── cheatsheet.js       # Données de la fiche mémo imprimable
├── xo-project/                 # Code source Java compilable (Player.java, Board.java, Game.java)
└── downloads/
    └── XO.zip                  # Archive téléchargeable par les étudiants
```

---

## Aperçu en Local & Exécution du Projet Java XO

### 1. Lancer l'application web en local
Comme l'application utilise des modules ES6 natifs (`type="module"`), servez simplement le dossier via n'importe quel serveur statique :

```bash
python3 -m http.server 8080
# Puis ouvrez http://localhost:8080
```
*(Ou `npx serve .` avec Node.js, ou l'extension **Live Server** dans VS Code).*

### 2. Compiler et jouer au Jeu XO (Morpion) en terminal
```bash
cd xo-project
javac Player.java Board.java Game.java
java Game
```

---

## Déployer et Activer GitHub Pages

L'application utilise exclusivement des **chemins relatifs (`./`)**, un fichier **`.nojekyll`** et un **routage par hash (`#cours/...`, `#quiz/...`)** : aucun rafraîchissement de page ne générera jamais d'erreur `404` sur GitHub Pages, et aucune action de build n'est requise.

### Étapes exactes :

1. **Pousser le code sur la branche `main` de votre dépôt GitHub :**
   ```bash
   git add .
   git commit -m "Mise à jour de la plateforme interactive Java POO & UML (SESNum)"
   git push origin main
   ```

2. **Activer GitHub Pages (une seule fois sur GitHub.com) :**
   - Ouvrez votre dépôt sur GitHub : `https://github.com/Mouid-Mohamed/java-oop-uml-course`
   - Cliquez sur l'onglet **Settings** (Paramètres) → menu latéral **Pages** (section *Code and automation*).
   - Sous **Build and deployment** → **Source**, choisissez **Deploy from a branch**.
   - Sous **Branch**, sélectionnez **`main`** et le dossier **`/ (root)`**, puis cliquez sur **Save**.

3. **Accéder au site en ligne :**
   - Patientez 30 à 60 secondes : votre application est publiée à l'adresse :
     **https://mouid-mohamed.github.io/java-oop-uml-course/**
