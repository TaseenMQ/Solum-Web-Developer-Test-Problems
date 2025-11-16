import java.util.Scanner;

public class Solution {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int t = sc.nextInt();
        while (t-- > 0) {
            long n = sc.nextLong();

            // If n is odd → impossible
            if (n % 2 == 1) {
                System.out.println(-1);
                continue;
            }

            long maxCrafts = n / 4;               // maximum crafts use all 4s
            long minCrafts = (n + 5) / 6;         // ceiling(n/6) = minimum crafts

            System.out.println(minCrafts + " " + maxCrafts);
        }

        sc.close();
    }
}
