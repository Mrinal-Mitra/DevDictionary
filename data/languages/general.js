export default [
  {
    id: "javascript",
    name: "JavaScript & TypeScript",
    mono: "TS",
    theme: {
      accent: "#3b82f6",
      dark: {
        bg: "#060913",
        bgTint: "radial-gradient(circle at 75% 30%, rgba(59, 130, 246, 0.14), transparent 55%)",
        particles: ["59,130,246", "96,165,250", "56,189,248"],
        lineColor: "59,130,246",
        shape: "sphere"
      },
      light: {
        bg: "#f3f7fd",
        bgTint: "radial-gradient(circle at 75% 30%, rgba(37, 99, 235, 0.12), transparent 55%)",
        particles: ["29,78,216", "37,99,235", "3,105,161"],
        lineColor: "29,78,216",
        shape: "sphere"
      }
    },
    topics: [
      {
        id: "js-async-pipelines",
        title: "Async JSON & Array Pipelines",
        difficulty: "Beginner",
        minutes: 3,
        tags: ["fetch", "filter", "map"],
        description: "Chaining filter and map over resolved JSON payloads.",
        content: `
          <h2>Filtering Worker Nodes</h2>
          <div class="codeblock" data-lang="javascript"><pre><code>const data = await res.json();
const workers = data.nodes
  .filter(n =&gt; n.role === "worker")
  .map(n =&gt; n.hostname);
console.log(workers.join(", "));</code></pre></div>
        `
      },
      {
        id: "ts-indexed-access",
        title: "Indexed Access & Literal Unions",
        difficulty: "Intermediate",
        minutes: 3,
        tags: ["typescript", "types", "safety"],
        description: "Catching string typos at compile time using lookup types.",
        content: `
          <h2>Compile-Time Role Safety</h2>
          <div class="codeblock" data-lang="typescript"><pre><code>function byRole(hosts: Host[], role: Host["role"]): Host[] {
  return hosts.filter(h =&gt; h.role === role);
}
const dbs = byRole(inventory, "db");   // typo "dB" = compile error</code></pre></div>
        `
      },
      {
        id: "regex-named-groups",
        title: "Named Capture Groups",
        difficulty: "Beginner",
        minutes: 2,
        tags: ["regex", "parsing"],
        description: "Extracting structured log fields via match.groups.",
        content: `
          <h2>Structured Log Matching</h2>
          <div class="codeblock" data-lang="javascript"><pre><code>const m = "ERROR [12:04:11] disk full".match(re);
console.log(m.groups.level);   // "ERROR"</code></pre></div>
        `
      }
    ]
  },
  {
    id: "systems-devops",
    name: "Go, Shell & Infrastructure",
    mono: "OPS",
    theme: {
      accent: "#06b6d4",
      dark: {
        bg: "#050b10",
        bgTint: "radial-gradient(circle at 75% 30%, rgba(6, 182, 212, 0.14), transparent 55%)",
        particles: ["6,182,212", "34,211,238", "129,140,248"],
        lineColor: "6,182,212",
        shape: "sphere"
      },
      light: {
        bg: "#f2fafc",
        bgTint: "radial-gradient(circle at 75% 30%, rgba(8, 145, 178, 0.12), transparent 55%)",
        particles: ["14,116,144", "8,145,178", "67,56,202"],
        lineColor: "14,116,144",
        shape: "sphere"
      }
    },
    topics: [
      {
        id: "go-goroutines",
        title: "Go Methods & Goroutines",
        difficulty: "Core",
        minutes: 3,
        tags: ["go", "concurrency", "goroutines"],
        description: "Lightweight concurrent execution alongside value receiver methods.",
        content: `
          <h2>Spawning Background Health Checks</h2>
          <div class="codeblock" data-lang="go"><pre><code>func (s Server) URL() string {
	return fmt.Sprintf("http://%s:%d", s.Host, s.Port)
}

func main() {
	srv := Server{Host: "api.acme.io", Port: 8443}
	go healthCheck(srv)        // goroutine: a cheap thread
	fmt.Println(srv.URL())     // http://api.acme.io:8443
}</code></pre></div>
        `
      },
      {
        id: "bash-deploy-loop",
        title: "Bash Remote Restart Loop",
        difficulty: "Beginner",
        minutes: 2,
        tags: ["bash", "ssh", "systemd"],
        description: "Iterating over target hosts to restart systemd services cleanly.",
        content: `
          <h2>Rolling Service Restarts</h2>
          <div class="codeblock" data-lang="bash"><pre><code>deploy() {
  local host="$1"
  echo "-&gt; restarting app on $host"
  ssh "$host" "sudo systemctl restart app"
}

for h in web-01 web-02; do
  deploy "$h"
done</code></pre></div>
        `
      },
      {
        id: "http2-caching",
        title: "HTTP/2 JSON & Cache Headers",
        difficulty: "Beginner",
        minutes: 2,
        tags: ["http", "caching", "headers"],
        description: "Standard response headers for cacheable JSON API payloads.",
        content: `
          <h2>Response Framing</h2>
          <div class="codeblock" data-lang="http"><pre><code>HTTP/2 200
Content-Type: application/json
Cache-Control: max-age=60

{"id": 42, "hostname": "web-01"}</code></pre></div>
        `
      },
      {
        id: "docker-multistage",
        title: "Multi-Stage Alpine Dockerfile",
        difficulty: "Intermediate",
        minutes: 3,
        tags: ["docker", "security", "node"],
        description: "Running production Node.js artifacts as a non-root user on Alpine.",
        content: `
          <h2>Minimal Production Runtime</h2>
          <div class="codeblock" data-lang="dockerfile"><pre><code>FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]</code></pre></div>
        `
      }
    ]
  }
];
