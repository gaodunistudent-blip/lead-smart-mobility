import java.util.Scanner;

public class RekapLaundry09 {
    static String[] namaLayanan = {
        "Wash & Dry",
        "Wash & Iron",
        "Iron Only",
        "Express"
    };

    static int[] hargaPerKg = {6000, 8000, 5000, 12000};

    static String[] namaHari = {
        "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
    };

    public static void inputLaundry(int[][] data) {
        int[][] dataTetap = {
            {12, 15, 10, 18, 20, 25},
            {20, 18, 22, 15, 30, 35},
            {8, 5, 10, 7, 6, 12},
            {3, 6, 2, 5, 8, 10}
        };

        for (int i = 0; i < data.length; i++) {
            for (int j = 0; j < data[i].length; j++) {
                data[i][j] = dataTetap[i][j];
            }
        }
    }

    public static void tampilLaundry(int[][] data) {
        System.out.println("\nTABEL DATA LAUNDRY");
        System.out.print("Layanan\t\tHarga/kg");
        for (String hari : namaHari) {
            System.out.print("\t" + hari);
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

    public static void tampilLayananTerbanyak(int[][] data) {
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

    public static void tampilPendapatan(int[][] data) {
        long totalPendapatan = 0;
        System.out.println("\nPendapatan per layanan:");

        for (int i = 0; i < data.length; i++) {
            int totalBerat = totalPerLayanan(data, i);
            long pendapatan = (long) totalBerat * hargaPerKg[i];
            totalPendapatan += pendapatan;
            System.out.println(namaLayanan[i] + ": Rp" + String.format("%,d", pendapatan).replace(',', '.'));
        }
        System.out.println("Total pendapatan: Rp" + String.format("%,d", totalPendapatan).replace(',', '.'));
    }

    public static void main(String[] args) {
        int[][] data = new int[4][6];
        inputLaundry(data);
        tampilLaundry(data);
        tampilLayananTerbanyak(data);

        int indeksHari = hariTersibuk(data);
        System.out.println("\nHari tersibuk: " + namaHari[indeksHari]);
        tampilPendapatan(data);
    }
}
