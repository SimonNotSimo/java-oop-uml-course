public class Warrior extends Character {
    private int rageBonus;

    public Warrior(String name, int hp, int damage, int rageBonus) {
        super(name, hp, damage);
        this.rageBonus = rageBonus;
    }

    @Override
    public void attack(Character target) throws CharacterDeadException {
        checkAlive();
        int total = getDamage() + rageBonus;
        target.takeDamage(total);
        System.out.println(getName() + " slashes " + target.getName() + " (-" + total + " HP)");
    }
}
