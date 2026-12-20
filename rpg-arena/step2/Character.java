public class Character {
    private String name;
    private int hp;
    private int damage;
    private static int totalCount = 0;

    public Character(String name, int hp, int damage) {
        this.name = name;
        setHp(hp);
        this.damage = damage;
        totalCount++;
    }

    public String getName() { return name; }
    public int getHp() { return hp; }
    public int getDamage() { return damage; }
    public static int getTotalCount() { return totalCount; }

    public void setHp(int hp) {
        this.hp = (hp < 0) ? 0 : hp;
    }

    public void takeDamage(int amount) {
        setHp(this.hp - amount);
    }

    public void attack(Character target) {
        target.takeDamage(this.damage);
        System.out.println(name + " hits " + target.getName() + " (-" + damage + " HP)");
    }

    @Override
    public String toString() {
        return name + " [HP=" + hp + ", DMG=" + damage + "]";
    }
}
