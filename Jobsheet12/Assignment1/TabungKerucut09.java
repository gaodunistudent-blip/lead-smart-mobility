import java.util.Scanner;

public class TabungKerucut09 {
    public static double luasLingkaran(double r) {
        return Math.PI * r * r;
    }

    public static double volumeTabung(double r, double t) {
        return luasLingkaran(r) * t;
    }

    public static double luasPermukaanTabung(double r, double t) {
        return 2 * Math.PI * r * (r + t);
    }

    public static double volumeKerucut(double r, double t) {
        return volumeTabung(r, t) / 3;
    }

    public static double inputDimensi(Scanner input, String namaDimensi) {
        double nilai;
        do {
            System.out.print("Masukkan " + namaDimensi + ": ");
            while (!input.hasNextDouble()) {
                System.out.println("Input tidak valid. Masukkan angka.");
                input.next();
                System.out.print("Masukkan " + namaDimensi + ": ");
            }
            nilai = input.nextDouble();
            if (nilai < 0) {
                System.out.println("Nilai tidak boleh negatif.");
            }
        } while (nilai < 0);
        return nilai;
    }

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        int pilihan;

        do {
            System.out.println("\n=== MENU TABUNG DAN KERUCUT ===");
            System.out.println("1. Hitung Luas Lingkaran");
            System.out.println("2. Hitung Volume Tabung");
            System.out.println("3. Hitung Luas Permukaan Tabung");
            System.out.println("4. Hitung Volume Kerucut");
            System.out.println("5. Keluar");
            System.out.print("Pilih menu (0 atau 5 untuk keluar): ");

            while (!input.hasNextInt()) {
                System.out.println("Pilihan tidak valid.");
                input.next();
                System.out.print("Pilih menu (0 atau 5 untuk keluar): ");
            }
            pilihan = input.nextInt();

            double r;
            double t;
            switch (pilihan) {
                case 1:
                    r = inputDimensi(input, "jari-jari");
                    System.out.printf("Luas lingkaran = %.2f%n", luasLingkaran(r));
                    break;
                case 2:
                    r = inputDimensi(input, "jari-jari");
                    t = inputDimensi(input, "tinggi");
                    System.out.printf("Volume tabung = %.2f%n", volumeTabung(r, t));
                    break;
                case 3:
                    r = inputDimensi(input, "jari-jari");
                    t = inputDimensi(input, "tinggi");
                    System.out.printf("Luas permukaan tabung = %.2f%n", luasPermukaanTabung(r, t));
                    break;
                case 4:
                    r = inputDimensi(input, "jari-jari");
                    t = inputDimensi(input, "tinggi");
                    System.out.printf("Volume kerucut = %.2f%n", volumeKerucut(r, t));
                    break;
                case 5:
                case 0:
                    break;
                default:
                    System.out.println("Pilihan tidak valid.");
            }
        } while (pilihan != 5 && pilihan != 0);

        System.out.println("Program selesai.");
        input.close();
    }
}
