public class Board {
    private char[][] grid;
    private int moveCount;

    public Board() {
        grid = new char[3][3];
        initializeBoard();
    }

    public final void initializeBoard() {
        moveCount = 0;
        for (int i = 0; i < 3; i++) {
            for (int j = 0; j < 3; j++) {
                grid[i][j] = '-';
            }
        }
    }

    public void displayBoard() {
        System.out.println("\n    0   1   2");
        System.out.println("  +---+---+---+");
        for (int i = 0; i < 3; i++) {
            System.out.print(i + " | ");
            for (int j = 0; j < 3; j++) {
                System.out.print(grid[i][j] + " | ");
            }
            System.out.println();
            System.out.println("  +---+---+---+");
        }
    }

    public boolean placeMove(int row, int col, char symbol) {
        if (row >= 0 && row <= 2 && col >= 0 && col <= 2 && grid[row][col] == '-') {
            grid[row][col] = symbol;
            moveCount++;
            return true;
        } else {
            return false;
        }
    }

    public boolean checkWin(char symbol) {
        for (int i = 0; i < 3; i++) {
            if ((grid[i][0] == symbol && grid[i][1] == symbol && grid[i][2] == symbol) ||
                (grid[0][i] == symbol && grid[1][i] == symbol && grid[2][i] == symbol)) {
                return true;
            }
        }
        return (grid[0][0] == symbol && grid[1][1] == symbol && grid[2][2] == symbol) ||
               (grid[0][2] == symbol && grid[1][1] == symbol && grid[2][0] == symbol);
    }

    public boolean isFull() {
        return moveCount == 9;
    }
}
