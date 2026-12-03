import java.util.Scanner;

public class BankSampah09 {
    static Scanner input = new Scanner(System.in);

    public static double[] inputSetoran(int n) {
        double[] setoran = new double[n];

        for (int i = 0; i < n; i++) {
            double berat;
            do {
                System.out.print("Masukkan setoran nasabah " + (i + 1) + " (kg): ");
                while (!input.hasNextDouble()) {
                    System.out.println("Input tidak valid. Masukkan angka.");
                    input.next();
                    System.out.print("Masukkan setoran nasabah " + (i + 1) + " (kg): ");
                }
                berat = input.nextDouble();
                if (berat < 0) {
                    System.out.println("Berat setoran tidak boleh negatif.");
                }
            } while (berat < 0);
            setoran[i] = berat;
        }
        return setoran;
    }

    public static void tampilSetoran(double[] setoran) {
        System.out.println("\nData setoran sampah:");
        for (int i = 0; i < setoran.length; i++) {
            System.out.printf("Nasabah %d: %.2f kg%n", i + 1, setoran[i]);
        }
    }

    public static double totalSetoran(double[] setoran) {
        double total = 0;
        for (double berat : setoran) {
            total += berat;
        }
        return total;
    }

    public static double hitungSaldo(double berat, double hargaPerKg) {
        return berat * hargaPerKg;
    }

    public static int nasabahTerbanyak(double[] setoran) {
        int indeksTerbanyak = 0;
        for (int i = 1; i < setoran.length; i++) {
            if (setoran[i] > setoran[indeksTerbanyak]) {
                indeksTerbanyak = i;
            }
        }
        return indeksTerbanyak;
    }

    public static String formatRupiah(double nilai) {
        return "Rp" + String.format("%,.0f", nilai).replace(',', '.');
    }

    public static void main(String[] args) {
        int n;
        do {
            System.out.print("Masukkan jumlah nasabah: ");
            while (!input.hasNextInt()) {
                System.out.println("Input tidak valid.");
                input.next();
                System.out.print("Masukkan jumlah nasabah: ");
            }
            n = input.nextInt();
            if (n <= 0) {
                System.out.println("Jumlah nasabah harus lebih dari 0.");
            }
        } while (n <= 0);

        double[] setoran = inputSetoran(n);
        tampilSetoran(setoran);

        double hargaPerKg = 3000;
        System.out.println("\nSaldo setiap nasabah:");
        for (int i = 0; i < setoran.length; i++) {
            double saldo = hitungSaldo(setoran[i], hargaPerKg);
            System.out.println("Nasabah " + (i + 1) + ": " + formatRupiah(saldo));
        }

        int indeksTerbanyak = nasabahTerbanyak(setoran);
        double total = totalSetoran(setoran);
        System.out.printf("%nNasabah dengan setoran terbanyak: Nasabah %d (%.2f kg)%n",
                indeksTerbanyak + 1, setoran[indeksTerbanyak]);
        System.out.printf("Total sampah yang terkumpul: %.2f kg%n", total);

        input.close();
    }
}
