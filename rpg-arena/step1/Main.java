public class Main {
    public static void main(String[] args) {
        Character hero = new Character("Arthur", 100, 20);
        Character goblin = new Character("Goblin", 30, 8);

        hero.attack(goblin);
        goblin.setHp(-50); // clamped to 0

        System.out.println(hero);
        System.out.println(goblin);
        System.out.println("Total characters: " + Character.getTotalCount());
    }
}
