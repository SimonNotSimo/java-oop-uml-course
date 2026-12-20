public class Main {
    public static void main(String[] args) {
        Warrior thorin = new Warrior("Thorin", 60, 15, 10);
        Mage lyra = new Mage("Lyra", 80, 12, 30);
        Potion elixir = new Potion("Elixir", 30);

        lyra.attack(thorin);

        Healable[] healers = { lyra, elixir };
        for (Healable h : healers) {
            h.heal(thorin);
        }
        System.out.println(thorin);
    }
}
