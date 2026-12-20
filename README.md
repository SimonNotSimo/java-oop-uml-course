# Java POO & UML — Support de Cours Interactif

Support minimaliste et interactif pour animer une séance de 3 à 4 heures en **Programmation Orientée Objet (Java)** et **UML (Diagrammes de classes)**.

**Site en ligne :** https://mouid-mohamed.github.io/java-oop-uml-course/

## Contenu

1. **Fiche Mémo** — Anatomie d'une classe, table de visibilité, 4 piliers de la POO, Collections (`ArrayList`, `HashSet`, `HashMap`), Exceptions, légende UML et export PDF imprimable (1–2 pages A4).
2. **Projet Live (4 Étapes) — Mini RPG Battle Arena** — 4 checkpoints progressifs compilables, diagrammes de classes UML vectoriels, notes du présentateur et archive téléchargeable (`downloads/mini-rpg-battle-arena.zip`).
3. **Pièges d'Examen** — 6 quiz interactifs (`==` vs `.equals()`, surcharge vs redéfinition, type déclaré vs type réel, `static`, `super()`, ordre des `catch` & `finally`).

## Lancer le projet Java en local

```bash
cd rpg-arena
javac step4/*.java
java -cp step4 Main
```

Ou via les scripts fournis : `bash run.sh 4` (macOS/Linux) ou `run.bat 4` (Windows), avec `1`, `2`, `3` ou `4`.
