
import java.util.Scanner;

class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        System.out.println("================================");
        System.out.println("       MOBILE DOCTOR");
        System.out.println("     SALES AND SERVICE");
        System.out.println("================================");

        System.out.print("Enter Customer Name: ");
        String name = sc.nextLine();

        System.out.print("Enter Mobile Number: ");
        String phone = sc.nextLine();

        System.out.print("Enter Mobile Model: ");
        String model = sc.nextLine();

        System.out.println("\nAvailable Services");

        System.out.println("1. Display Service");
        System.out.println("2. Battery Service");
        System.out.println("3. Motherboard Service");
        System.out.println("4. Charging Service");

        System.out.print("\nChoose Your Service: ");
        int choice = sc.nextInt();

        String service;

        switch (choice) {

            case 1:
                service = "Display Service";
                break;

            case 2:
                service = "Battery Service";
                break;

            case 3:
                service = "Motherboard Service";
                break;

            case 4:
                service = "Charging Service";
                break;

            default:
                service = "Invalid Service";
        }

        System.out.println("\n================================");
        System.out.println("       BOOKING DETAILS");
        System.out.println("================================");

        System.out.println("Customer Name: " + name);
        System.out.println("Phone Number: " + phone);
        System.out.println("Mobile Model: " + model);
        System.out.println("Selected Service: " + service);

        System.out.println("================================");
        System.out.println("Thank You for Choosing");
        System.out.println("       MOBILE DOCTOR");
        System.out.println("================================");

        sc.close();
    }
}
