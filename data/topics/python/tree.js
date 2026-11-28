export default [
  {
    id: "python-comprehensions",
    title: "Comprehensions & Log Filtering",
    difficulty: "Beginner",
    minutes: 3,
    tags: ["list-comprehension", "logs", "filtering"],
    description: "Expressive declarative filtering over streams and log tails.",
    page: "comprehensions/index.html",
    children: [
      {
        id: "python-generators",
        title: "Module 1: Lazy Generator Pipelines",
        difficulty: "Intermediate",
        minutes: 4,
        tags: ["yield", "generators", "memory"],
        description: "Streaming gigabyte-scale files in constant memory using generator expressions.",
        page: "comprehensions/generators/index.html"
      }
    ]
  }
];
