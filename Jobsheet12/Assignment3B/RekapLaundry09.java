import java.util.Scanner;

public class RekapLaundry09 {
    public static int inputJumlah(Scanner input, String keterangan) {
        int jumlah;
        do {
            System.out.print("Masukkan jumlah " + keterangan + ": ");
            while (!input.hasNextInt()) {
                System.out.println("Input tidak valid.");
                input.next();
                System.out.print("Masukkan jumlah " + keterangan + ": ");
            }
            jumlah = input.nextInt();
            if (jumlah <= 0) {
                System.out.println("Jumlah harus lebih dari 0.");
            }
        } while (jumlah <= 0);
        return jumlah;
    }

    public static int inputAngkaTidakNegatif(Scanner input, String keterangan) {
        int nilai;
        do {
            System.out.print(keterangan);
            while (!input.hasNextInt()) {
                System.out.println("Input tidak valid.");
                input.next();
                System.out.print(keterangan);
            }
            nilai = input.nextInt();
            if (nilai < 0) {
                System.out.println("Nilai tidak boleh negatif.");
            }
        } while (nilai < 0);
        return nilai;
    }

    public static void inputLaundry(Scanner input, String[] namaLayanan,
                                    int[] hargaPerKg, int[][] data) {
        input.nextLine();
        for (int i = 0; i < namaLayanan.length; i++) {
            System.out.print("Nama layanan " + (i + 1) + ": ");
            namaLayanan[i] = input.nextLine();

            hargaPerKg[i] = inputAngkaTidakNegatif(
                    input, "Harga per kg untuk " + namaLayanan[i] + ": ");

            for (int j = 0; j < data[i].length; j++) {
                data[i][j] = inputAngkaTidakNegatif(
                        input, "Berat " + namaLayanan[i] + " pada Hari " + (j + 1) + " (kg): ");
            }
            if (i < namaLayanan.length - 1) {
                input.nextLine();
            }
        }
    }

    public static void tampilLaundry(String[] namaLayanan, int[] hargaPerKg,
                                     int[][] data) {
        System.out.println("\nTABEL DATA LAUNDRY");
        System.out.print("Layanan\t\tHarga/kg");
        for (int i = 0; i < data[0].length; i++) {
            System.out.print("\tHari " + (i + 1));
        }
        System.out.println();

        for (int i = 0; i < data.length; i++) {
            System.out.print(namaLayanan[i] + "\t" + hargaPerKg[i]);
            for (int j = 0; j < data[i].length; j++) {
                System.out.print("\t" + data[i][j]);
            }
            System.out.println();
        }
    }

    public static int totalPerLayanan(int[][] data, int idxLayanan) {
        int total = 0;
        for (int j = 0; j < data[idxLayanan].length; j++) {
            total += data[idxLayanan][j];
        }
        return total;
    }

    public static void tampilLayananTerbanyak(String[] namaLayanan, int[][] data) {
        int indeksTerbanyak = 0;
        int totalTerbanyak = totalPerLayanan(data, 0);

        for (int i = 1; i < data.length; i++) {
            int total = totalPerLayanan(data, i);
            if (total > totalTerbanyak) {
                totalTerbanyak = total;
                indeksTerbanyak = i;
            }
        }
        System.out.println("\nLayanan dengan berat laundry terbanyak:");
        System.out.println(namaLayanan[indeksTerbanyak] + " = " + totalTerbanyak + " kg");
    }

    public static int hariTersibuk(int[][] data) {
        int indeksTerbanyak = 0;
        int totalTerbanyak = 0;

        for (int j = 0; j < data[0].length; j++) {
            int total = 0;
            for (int i = 0; i < data.length; i++) {
                total += data[i][j];
            }
            if (j == 0 || total > totalTerbanyak) {
                totalTerbanyak = total;
                indeksTerbanyak = j;
            }
        }
        return indeksTerbanyak;
    }

    public static void tampilPendapatan(String[] namaLayanan, int[] hargaPerKg,
                                        int[][] data) {
        long totalPendapatan = 0;
        System.out.println("\nPendapatan per layanan:");

        for (int i = 0; i < data.length; i++) {
            int totalBerat = totalPerLayanan(data, i);
            long pendapatan = (long) totalBerat * hargaPerKg[i];
            totalPendapatan += pendapatan;
            System.out.println(namaLayanan[i] + ": Rp" +
                    String.format("%,d", pendapatan).replace(',', '.'));
        }
        System.out.println("Total pendapatan: Rp" +
                String.format("%,d", totalPendapatan).replace(',', '.'));
    }

    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        int jumlahLayanan = inputJumlah(input, "layanan");
        int jumlahHari = inputJumlah(input, "hari");

        String[] namaLayanan = new String[jumlahLayanan];
        int[] hargaPerKg = new int[jumlahLayanan];
        int[][] data = new int[jumlahLayanan][jumlahHari];

        inputLaundry(input, namaLayanan, hargaPerKg, data);
        tampilLaundry(namaLayanan, hargaPerKg, data);
        tampilLayananTerbanyak(namaLayanan, data);

        int indeksHari = hariTersibuk(data);
        System.out.println("\nHari tersibuk: Hari " + (indeksHari + 1));
        tampilPendapatan(namaLayanan, hargaPerKg, data);

        input.close();
    }
}
