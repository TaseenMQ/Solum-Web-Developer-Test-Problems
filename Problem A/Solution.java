import java.util.Scanner;

public class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);  //To take user input for the number of test cases

        int t = sc.nextInt();          // number of test cases
        for (int i = 0; i < t; i++) {
            int x = sc.nextInt();
            int n = sc.nextInt();
            System.out.println(totalMagicalEnergy(x, n));
        }

        sc.close();

    }

    public static int totalMagicalEnergy(int x, int n) {
        return (n % 2 == 0) ? 0 : x;       // if n is even, energy is 0; if odd, energy is x
    }

}