import java.util.Scanner;
public class Calculator {

    public void addNumbers(int a, int b) {
        int sum = a + b;
        System.out.println("******************");
        System.out.println("The sum is: " + sum);
        System.out.println("******************");
    }

    public void subtractNumbers(int a, int b) {
        int Minus = a - b;
        System.out.println("****************************");
        System.out.println("The Subtraction is: " + Minus);
        System.out.println("****************************");
    }

    public static void multiplyNumbers(int x, int y) {
        int Mult = x * y;
        System.out.println("***********************");
        System.out.println("The product is: " + Mult);
        System.out.println("***********************");
    }

    public static void divideNumbers(int x, int y) {
        if (y != 0) {
            double quotient = (double) x / y;
            System.out.println("****************************");
            System.out.println("The quotient is: " + quotient);
            System.out.println("****************************");
        } else {
            System.out.println("Error: Cannot divide by zero");
        }
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Calculator calc = new Calculator();

        System.out.println("Enter the first number:");
        int num1 = scanner.nextInt();

        System.out.println("Enter the second number:");
        int num2 = scanner.nextInt();

        System.out.println("Choose an operation: 1 for add, 2 for subtract, 3 for multiply, 4 for divide");
        int choice = scanner.nextInt();

        switch (choice) {
            case 1:
                calc.addNumbers(num1, num2);
                break;
            case 2:
                calc.subtractNumbers(num1, num2);
                break;
            case 3:
                multiplyNumbers(num1, num2);
                break;
            case 4:
                divideNumbers(num1, num2);
                break;
            default:
                System.out.println("Invalid choice");
        }

        scanner.close();
    }
}