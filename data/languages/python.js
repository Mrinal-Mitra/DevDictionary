export default {
  id: "python",
  name: "Python",
  mono: "PY",
  theme: {
    accent: "#10b981",
    dark: {
      bg: "#050d0b",
      bgTint: "radial-gradient(circle at 76% 30%, rgba(16, 185, 129, 0.14), transparent 55%)",
      particles: ["16,185,129", "52,211,153", "250,204,21"],
      lineColor: "16,185,129",
      shape: "helix"
    },
    light: {
      bg: "#f3faf7",
      bgTint: "radial-gradient(circle at 76% 30%, rgba(5, 150, 105, 0.12), transparent 55%)",
      particles: ["4,120,87", "5,150,105", "180,83,9"],
      lineColor: "4,120,87",
      shape: "helix"
    }
  },
  topics: [
    {
      id: "python-comprehensions",
      title: "Comprehensions & Log Filtering",
      difficulty: "Beginner",
      minutes: 3,
      tags: ["list-comprehension", "logs", "filtering"],
      description: "Expressive declarative filtering over streams and log tails.",
      content: `
        <h2>Filtering Log Tails</h2>
        <p>List comprehensions combine iteration and conditional filtering into a single readable expression without temporary accumulator lists.</p>
        <div class="codeblock" data-lang="python"><pre><code>errors = [line for line in tail("app.log", 100) if "ERROR" in line]
print(f"{len(errors)} error lines found")</code></pre></div>
      `,
      children: [
        {
          id: "python-generators",
          title: "Module 1: Lazy Generator Pipelines",
          difficulty: "Intermediate",
          minutes: 4,
          tags: ["yield", "generators", "memory"],
          description: "Streaming gigabyte-scale files in constant memory using generator expressions.",
          content: `
            <h2>Constant-Memory Streaming</h2>
            <p>Replacing square brackets with parentheses turns an eager list into a lazy iterator.</p>
            <div class="codeblock" data-lang="python"><pre><code>def stream_errors(path):
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            if "ERROR" in line:
                yield line.strip()</code></pre></div>
          `
        }
      ]
    }
  ]
};
