public class Main {
    public static void main(String[] args) {
        Character[] team = {
            new Warrior("Thorin", 120, 15, 10),
            new Mage("Lyra", 80, 12, 10)
        };
        Character boss = new Character("Dragon", 150, 18);

        for (Character fighter : team) {
            fighter.attack(boss); // dynamic polymorphism
        }
        team[1].attack(boss); // Lyra out of mana -> super.attack()
        System.out.println(boss);
    }
}
