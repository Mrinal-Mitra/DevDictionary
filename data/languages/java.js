export default {
  id: "java",
  name: "Java",
  mono: "JV",
  theme: {
    accent: "#f97316",
    dark: {
      bg: "#0c0805",
      bgTint: "radial-gradient(circle at 78% 28%, rgba(249, 115, 22, 0.14), transparent 55%)",
      particles: ["249,115,22", "251,146,60", "234,88,12"],
      lineColor: "249,115,22",
      shape: "cube"
    },
    light: {
      bg: "#fdf8f4",
      bgTint: "radial-gradient(circle at 78% 28%, rgba(234, 88, 12, 0.12), transparent 55%)",
      particles: ["194,65,12", "234,88,12", "154,52,18"],
      lineColor: "194,65,12",
      shape: "cube"
    }
  },
  topics: [
    {
      id: "java-oop",
      title: "Object-Oriented Programming",
      difficulty: "Core",
      minutes: 5,
      tags: ["oop", "classes", "architecture", "solid"],
      description: "Modeling resilient enterprise domains using encapsulation, inheritance, polymorphism, and abstraction.",
      content: `
        <h2>Architecture Overview</h2>
        <p>Java organizes software around cohesive objects that bundle state with behavior. Rather than exposing mutable data globally, classes enforce invariants at boundaries.</p>
        <ul>
          <li><strong>Encapsulation:</strong> Hide internal representation behind well-defined methods.</li>
          <li><strong>Polymorphism:</strong> Program to interfaces rather than concrete implementations.</li>
          <li><strong>Composition over Inheritance:</strong> Favor assembling small behaviors over deep class hierarchies.</li>
        </ul>
      `,
      children: [
        {
          id: "java-oop-encapsulation",
          title: "Module 1: Encapsulation & Access",
          difficulty: "Beginner",
          minutes: 4,
          tags: ["private", "final", "immutability"],
          description: "Restricting direct field mutation and enforcing invariants through constructors and methods.",
          content: `
            <h2>Protecting Object Invariants</h2>
            <p>Mark fields <code>private final</code> wherever possible so objects are valid upon construction and safe across threads.</p>
            <div class="codeblock" data-lang="java"><pre><code>public class BankAccount {
    private final String iban;
    private long balanceCents;

    public BankAccount(String iban, long initialDeposit) {
        if (initialDeposit &lt; 0) throw new IllegalArgumentException("Negative deposit");
        this.iban = iban;
        this.balanceCents = initialDeposit;
    }

    public void deposit(long amount) {
        if (amount &lt;= 0) throw new IllegalArgumentException("Amount must be positive");
        this.balanceCents += amount;
    }
}</code></pre></div>
          `,
          children: [
            {
              id: "java-oop-records",
              title: "1.1 Immutable Data Carriers (Records)",
              difficulty: "Intermediate",
              minutes: 3,
              tags: ["record", "java17", "dto"],
              description: "Transparent, shallowly immutable data carriers with compact validation constructors.",
              content: `
                <h2>Compact Constructors in Records</h2>
                <p>Records automatically generate <code>equals</code>, <code>hashCode</code>, <code>toString</code>, and accessor methods while allowing validation inside a compact constructor.</p>
                <div class="codeblock" data-lang="java"><pre><code>public record Endpoint(String host, int port) {
    public Endpoint {
        if (port &lt; 1 || port &gt; 65535) {
            throw new IllegalArgumentException("Port out of range: " + port);
        }
    }
}</code></pre></div>
              `
            }
          ]
        },
        {
          id: "java-oop-polymorphism",
          title: "Module 2: Interfaces & Sealed Types",
          difficulty: "Intermediate",
          minutes: 5,
          tags: ["interface", "sealed", "pattern-matching"],
          description: "Designing closed algebraic hierarchies with sealed interfaces and exhaustive switch expressions.",
          content: `
            <h2>Exhaustive Domain Modeling</h2>
            <p>Combining <code>sealed</code> interfaces with pattern matching lets the compiler verify every possible subtype is handled.</p>
            <div class="codeblock" data-lang="java"><pre><code>public sealed interface PaymentResult permits Approved, Declined {}
public record Approved(String txId) implements PaymentResult {}
public record Declined(String reason) implements PaymentResult {}

String format(PaymentResult res) {
    return switch (res) {
        case Approved a -&gt; "Paid: " + a.txId();
        case Declined d -&gt; "Failed: " + d.reason();
    };
}</code></pre></div>
          `
        }
      ]
    }
  ]
};
