public class Mage extends Character {
    private int mana;

    public Mage(String name, int hp, int damage, int mana) {
        super(name, hp, damage);
        this.mana = mana;
    }

    @Override
    public void attack(Character target) {
        if (mana >= 10) {
            mana -= 10;
            int spell = getDamage() * 2;
            target.takeDamage(spell);
            System.out.println(getName() + " casts Fireball on " + target.getName() + " (-" + spell + " HP)");
        } else {
            super.attack(target);
        }
    }
}
