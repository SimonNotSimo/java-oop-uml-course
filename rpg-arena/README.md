# Mini RPG Battle Arena — Java POO & UML (4 Étapes)

Projet progressif en 4 checkpoints autonomes et exécutables avec le JDK standard (Java 11+).

## Structure

- `step1/` — **Classes & Encapsulation** : `Character` (`private`, `this`, setter `hp >= 0`, `static totalCount`) + `Main`
- `step2/` — **Héritage & Polymorphisme** : `Warrior` et `Mage` (`extends`, `super`, `@Override attack()`), tableau `Character[]`
- `step3/` — **Abstrait & Interfaces** : `Character` en `abstract`, interface `Healable` implémentée par `Mage` et `Potion`
- `step4/` — **Collections & Exceptions** : `Arena` (`ArrayList` + `HashMap`), `CharacterDeadException` (`try / catch / finally`)

## Compiler et exécuter sur votre PC

### Option 1 — En ligne de commande (Windows, macOS, Linux)

Depuis le dossier `mini-rpg-battle-arena` :

```bash
# Exemple pour l'étape 4 (remplacer step4 par step1, step2 ou step3)
javac step4/*.java
java -cp step4 Main
```

### Option 2 — Scripts prêts à l'emploi

- **macOS / Linux :** `./run.sh 4` (ou `1`, `2`, `3`)
- **Windows (Invite de commandes / PowerShell) :** `run.bat 4`

### Option 3 — Dans IntelliJ IDEA / Eclipse / VS Code

Ouvrez un dossier d'étape (`step1`, `step2`, `step3` ou `step4`) individuellement comme projet Java et lancez `Main.java`.
