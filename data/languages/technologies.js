import javaTopics from "../topics/java/tree.js";
import springBootTopics from "../topics/spring-boot/tree.js";
import dockerTopics from "../topics/docker/tree.js";
import awsTopics from "../topics/aws/tree.js";
import redisTopics from "../topics/redis/tree.js";
import postgresqlTopics from "../topics/postgresql/tree.js";
import dsaTopics from "../topics/dsa/tree.js";
import mavenTopics from "../topics/maven/tree.js";
import designPatternsTopics from "../topics/design-patterns/tree.js";
import systemDesignTopics from "../topics/system-design/tree.js";
import pitTopics from "../topics/pit/tree.js";
import junitTopics from "../topics/junit/tree.js";
import terraformTopics from "../topics/terraform/tree.js";
import kubernetesTopics from "../topics/kubernetes/tree.js";
import kafkaTopics from "../topics/kafka/tree.js";

function makeTheme(accent, shape) {
  const rgb = accent.match(/[a-f\d]{2}/gi).map((value) => parseInt(value, 16));
  const mix = (target, amount) =>
    rgb.map((value) => Math.round(value + (target - value) * amount)).join(",");
  const darkRgb = mix(0, 0.2);
  const lightRgb = mix(255, 0.25);
  const sourceRgb = rgb.join(",");
  return {
    accent,
    dark: {
      bg: "#08090c",
      bgTint: `radial-gradient(circle at 75% 30%, rgba(${sourceRgb}, 0.14), transparent 55%)`,
      particles: [sourceRgb, lightRgb, darkRgb],
      lineColor: sourceRgb,
      shape,
    },
    light: {
      bg: "#f8fafc",
      bgTint: `radial-gradient(circle at 75% 30%, rgba(${darkRgb}, 0.12), transparent 55%)`,
      particles: [darkRgb, sourceRgb, lightRgb],
      lineColor: darkRgb,
      shape,
    },
  };
}

function technology(
  id,
  name,
  mono,
  accent,
  shape,
  topics,
  { badge, theme = makeTheme(accent, shape) } = {},
) {
  return { id, name, mono, ...(badge ? { badge } : {}), theme, topics };
}

export const TECHNOLOGIES = [
  technology("java", "Java", "Java", "#f97316", "cylinder", javaTopics, {
    badge: "J",
    theme: {
      accent: "#f97316",
      dark: {
        bg: "#0c0805",
        bgTint:
          "radial-gradient(circle at 78% 28%, rgba(249, 115, 22, 0.14), transparent 55%)",
        particles: ["249,115,22", "251,146,60", "234,88,12"],
        lineColor: "249,115,22",
        shape: "cylinder",
      },
      light: {
        bg: "#fdf8f4",
        bgTint:
          "radial-gradient(circle at 78% 28%, rgba(234, 88, 12, 0.12), transparent 55%)",
        particles: ["194,65,12", "234,88,12", "154,52,18"],
        lineColor: "194,65,12",
        shape: "cylinder",
      },
    },
  }),
  technology(
    "spring-boot",
    "Spring Boot",
    "Spring Boot",
    "#6db33f",
    "sphere",
    springBootTopics,
    { badge: "S" },
  ),
  technology("docker", "Docker", "Docker", "#2496ed", "cone", dockerTopics, {
    badge: "D",
  }),
  technology("aws", "AWS", "AWS", "#ff9900", "network", awsTopics, {
    badge: "A",
  }),
  technology("redis", "Redis", "Redis", "#dc382d", "torus", redisTopics, {
    badge: "R",
  }),
  technology(
    "postgresql",
    "PostgreSQL",
    "PostgreSQL",
    "#4169e1",
    "wave",
    postgresqlTopics,
    { badge: "P" },
  ),
  technology("dsa", "DSA", "DSA", "#8b5cf6", "helix", dsaTopics, {
    badge: "D",
  }),
  technology("maven", "Maven", "Maven", "#c71a36", "pyramid", mavenTopics, {
    badge: "M",
  }),
  technology(
    "design-patterns",
    "Design Patterns",
    "Design Patterns",
    "#ec4899",
    "mobius",
    designPatternsTopics,
    { badge: "D" },
  ),
  technology(
    "system-design",
    "System Design",
    "System Design",
    "#14b8a6",
    "trefoil",
    systemDesignTopics,
    { badge: "S" },
  ),
  technology("pit", "PIT", "PIT", "#eab308", "tetrahedron", pitTopics, {
    badge: "P",
  }),
  technology("junit", "JUnit", "JUnit", "#25a162", "octahedron", junitTopics, {
    badge: "J",
  }),
  technology(
    "terraform",
    "Terraform",
    "Terraform",
    "#7b42bc",
    "icosahedron",
    terraformTopics,
    { badge: "T" },
  ),
  technology(
    "kubernetes",
    "Kubernetes",
    "Kubernetes",
    "#326ce5",
    "star",
    kubernetesTopics,
    { badge: "K" },
  ),
  technology("kafka", "Kafka", "Kafka", "#f4f4f0", "cube", kafkaTopics, {
    badge: "K",
  }),
];
