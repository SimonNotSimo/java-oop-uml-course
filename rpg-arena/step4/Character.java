public abstract class Character {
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
    public boolean isAlive() { return hp > 0; }
    public static int getTotalCount() { return totalCount; }

    public void setHp(int hp) {
        this.hp = (hp < 0) ? 0 : hp;
    }

    public void takeDamage(int amount) {
        setHp(this.hp - amount);
    }

    public void receiveHeal(int amount) {
        if (amount > 0) setHp(this.hp + amount);
    }

    protected void checkAlive() throws CharacterDeadException {
        if (!isAlive()) {
            throw new CharacterDeadException(name + " is dead and cannot act!");
        }
    }

    public abstract void attack(Character target) throws CharacterDeadException;

    @Override
    public String toString() {
        return name + " [HP=" + hp + "]";
    }
}
