import java.util.Scanner;

public class Game {
    private Board board;
    private Player player1;
    private Player player2;
    private Player currentPlayer;
    private Scanner scanner;

    public Game(String p1Name, String p2Name) {
        board = new Board();
        player1 = new Player(p1Name, 'X');
        player2 = new Player(p2Name, 'O');
        currentPlayer = player1;
        scanner = new Scanner(System.in);
    }

    public void start() {
        boolean gameEnded = false;

        while (!gameEnded) {
            board.displayBoard();
            System.out.println("\n" + currentPlayer.getName() + " (" + currentPlayer.getSymbol() + "), enter row and column (0-2): ");

            int row = scanner.nextInt();
            int col = scanner.nextInt();

            if (board.placeMove(row, col, currentPlayer.getSymbol())) {
                if (board.checkWin(currentPlayer.getSymbol())) {
                    board.displayBoard();
                    System.out.println("\n🎉 " + currentPlayer.getName() + " wins!");
                    gameEnded = true;
                } else if (board.isFull()) {
                    board.displayBoard();
                    System.out.println("\n🤝 It's a draw!");
                    gameEnded = true;
                } else {
                    switchPlayer();
                }
            } else {
                System.out.println("❌ Invalid move! Cell occupied or out of bounds. Try again.");
            }
        }
        scanner.close();
    }

    // Bascule la référence currentPlayer entre les 2 instances existantes sur le Heap
    private void switchPlayer() {
        currentPlayer = (currentPlayer == player1) ? player2 : player1;
    }

    public static void main(String[] args) {
        Game xoGame = new Game("Player 1", "Player 2");
        xoGame.start();
    }
}
