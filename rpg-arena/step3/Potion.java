public class Potion implements Healable {
    private String label;
    private int amount;
    private boolean used = false;

    public Potion(String label, int amount) {
        this.label = label;
        this.amount = amount;
    }

    @Override
    public void heal(Character target) {
        if (!used) {
            target.receiveHeal(amount);
            used = true;
            System.out.println(label + " restores " + target.getName() + " (+" + amount + " HP)");
        }
    }
}
