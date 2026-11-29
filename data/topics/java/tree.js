export default [
  {
    id: "java-overview",
    title: "Java",
    navTitle: "Overview",
    difficulty: "Core",
    minutes: 3,
    tags: ["JVM", "OOP", "language"],
    description:
      "A short introduction to Java, its JVM runtime, and the core ideas behind the language.",
    page: "overview/index.html",
  },
  {
    id: "java-oop",
    title: "Object-Oriented Programming",
    difficulty: "Core",
    minutes: 5,
    tags: ["oop", "classes", "architecture", "solid"],
    description:
      "Modeling resilient enterprise domains using encapsulation, inheritance, polymorphism, and abstraction.",
    page: "oop/index.html",
    children: [
      {
        id: "java-oop-encapsulation",
        title: "Module 1: Encapsulation & Access",
        difficulty: "Beginner",
        minutes: 4,
        tags: ["private", "final", "immutability"],
        description:
          "Restricting direct field mutation and enforcing invariants through constructors and methods.",
        page: "oop/encapsulation/index.html",
        children: [
          {
            id: "java-oop-records",
            title: "1.1 Immutable Data Carriers (Records)",
            difficulty: "Intermediate",
            minutes: 3,
            tags: ["record", "java17", "dto"],
            description:
              "Transparent, shallowly immutable data carriers with compact validation constructors.",
            page: "oop/encapsulation/records/index.html",
          },
        ],
      },
      {
        id: "java-oop-polymorphism",
        title: "Module 2: Interfaces & Sealed Types",
        difficulty: "Intermediate",
        minutes: 5,
        tags: ["interface", "sealed", "pattern-matching"],
        description:
          "Designing closed algebraic hierarchies with sealed interfaces and exhaustive switch expressions.",
        page: "oop/polymorphism/index.html",
      },
    ],
  },
];
