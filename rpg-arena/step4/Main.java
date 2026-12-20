public class Main {
    public static void main(String[] args) {
        Arena arena = new Arena();
        Warrior thorin = new Warrior("Thorin", 50, 20, 15);
        Mage lyra = new Mage("Lyra", 30, 12, 20);

        arena.addFighter(thorin);
        arena.addFighter(lyra);

        try {
            arena.duel(thorin, lyra); // Lyra drops to 0 HP
            arena.duel(lyra, thorin); // throws CharacterDeadException!
        } catch (CharacterDeadException e) {
            System.out.println("Blocked: " + e.getMessage());
        } finally {
            arena.printScoreboard();
        }
    }
}
