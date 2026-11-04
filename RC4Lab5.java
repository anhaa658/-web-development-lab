
import java.util.Scanner;

public class RC4Lab5 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Garaas utga avah
        System.out.print("N utga oruul (jishee: 4): ");
        int N = sc.nextInt();

        System.out.print("Tulhuuriin urt: ");
        int keyLength = sc.nextInt();

        int[] key = new int[keyLength];

        System.out.println("Tulhuuriin utguudiig oruul (0-" + (N - 1) + "):");
        for (int i = 0; i < keyLength; i++) {
            key[i] = sc.nextInt();
        }

        System.out.print("Shifrleh ugugdliin urt: ");
        int dataLength = sc.nextInt();

        int[] P = new int[dataLength];

        System.out.println("Shifrleh ugugdliin utguudiig oruul (0-" + (N - 1) + "):");
        for (int i = 0; i < dataLength; i++) {
            P[i] = sc.nextInt();
        }

        // S massiviig uusgeh
        int[] S = new int[N];
        for (int i = 0; i < N; i++) {
            S[i] = i;
        }

        // KSA
        int j = 0;
        for (int i = 0; i < N; i++) {
            j = (j + S[i] + key[i % keyLength]) % N;

            int temp = S[i];
            S[i] = S[j];
            S[j] = temp;
        }

        System.out.print("KSA daraah S: ");
        printArray(S);

        // PRGA
        int i = 0;
        j = 0;
        int[] K = new int[dataLength];

        for (int n = 0; n < dataLength; n++) {
            i = (i + 1) % N;
            j = (j + S[i]) % N;

            int temp = S[i];
            S[i] = S[j];
            S[j] = temp;

            int t = (S[i] + S[j]) % N;
            K[n] = S[t];
        }

        System.out.print("Tulhuurii ursgal K: ");
        printArray(K);

        // XOR shifrlel
        int[] C = new int[dataLength];
        for (int n = 0; n < dataLength; n++) {
            C[n] = P[n] ^ K[n];
        }

        System.out.print("Shifrlesen ugugdul C: ");
        printArray(C);

        // XOR tailalt
        int[] D = new int[dataLength];
        for (int n = 0; n < dataLength; n++) {
            D[n] = C[n] ^ K[n];
        }

        System.out.print("Tailagdsan ugugdul D: ");
        printArray(D);

        sc.close();
    }

    public static void printArray(int[] arr) {
        for (int x : arr) {
            System.out.print(x + " ");
        }
        System.out.println();
    }
}
