import topics from "../topics/java/tree.js";

export default {
  id: "java",
  name: "Java",
  mono: "Java",
  badge: "JVM",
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
  topics
};
