
public class StringTest {

    public static void main(String[] args) {
        String s = "a";
        String s2 = "b";

        System.out.println(s.compareTo(s2)); // -1
        System.out.println(s2.compareTo(s)); // 1

        s2 = "aa";

        System.out.println(s.compareTo(s2)); // -1
        System.out.println(s2.compareTo(s)); // 1

        s2 = "c";

        System.out.println(s.compareTo(s2)); // -2
        System.out.println(s2.compareTo(s)); // 2
    }
}
