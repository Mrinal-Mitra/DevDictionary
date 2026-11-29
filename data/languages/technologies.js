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
  ),
  technology("docker", "Docker", "DOCKER", "#2496ed", "cone", dockerTopics),
  technology("aws", "AWS", "AWS", "#ff9900", "network", awsTopics),
  technology("redis", "Redis", "REDIS", "#dc382d", "torus", redisTopics),
  technology(
    "postgresql",
    "PostgreSQL",
    "PG",
    "#4169e1",
    "wave",
    postgresqlTopics,
  ),
  technology("dsa", "DSA", "DSA", "#8b5cf6", "helix", dsaTopics),
  technology("maven", "Maven", "MVN", "#c71a36", "pyramid", mavenTopics),
  technology(
    "design-patterns",
    "Design Patterns",
    "DP",
    "#ec4899",
    "mobius",
    designPatternsTopics,
  ),
  technology(
    "system-design",
    "System Design",
    "SYS",
    "#14b8a6",
    "trefoil",
    systemDesignTopics,
  ),
  technology("pit", "PIT", "PIT", "#eab308", "tetrahedron", pitTopics),
  technology("junit", "JUnit", "JUNIT", "#25a162", "octahedron", junitTopics),
  technology(
    "terraform",
    "Terraform",
    "TF",
    "#7b42bc",
    "icosahedron",
    terraformTopics,
  ),
  technology(
    "kubernetes",
    "Kubernetes",
    "K8S",
    "#326ce5",
    "star",
    kubernetesTopics,
  ),
  technology("kafka", "Kafka", "KAFKA", "#f4f4f0", "cube", kafkaTopics),
];
