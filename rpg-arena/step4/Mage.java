public class Mage extends Character implements Healable {
    private int mana;

    public Mage(String name, int hp, int damage, int mana) {
        super(name, hp, damage);
        this.mana = mana;
    }

    @Override
    public void attack(Character target) throws CharacterDeadException {
        checkAlive();
        int dmg = (mana >= 10) ? getDamage() * 2 : getDamage();
        if (mana >= 10) mana -= 10;
        target.takeDamage(dmg);
        System.out.println(getName() + " blasts " + target.getName() + " (-" + dmg + " HP)");
    }

    @Override
    public void heal(Character target) {
        if (mana >= 10) {
            mana -= 10;
            target.receiveHeal(25);
            System.out.println(getName() + " heals " + target.getName() + " (+25 HP)");
        }
    }
}
