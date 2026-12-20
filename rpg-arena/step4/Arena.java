import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class Arena {
    private List<Character> fighters = new ArrayList<>();
    private Map<String, Integer> scores = new HashMap<>();

    public void addFighter(Character c) {
        fighters.add(c);
        scores.put(c.getName(), 0);
    }

    public void duel(Character attacker, Character target) throws CharacterDeadException {
        attacker.attack(target);
        scores.put(attacker.getName(), scores.getOrDefault(attacker.getName(), 0) + 1);
    }

    public void printScoreboard() {
        System.out.println("--- Arena (" + fighters.size() + " fighters) ---");
        for (String name : scores.keySet()) {
            System.out.println(name + ": " + scores.get(name) + " hit(s)");
        }
    }
}
