import topics from "../topics/python/tree.js";

export default {
  id: "python",
  name: "Python",
  mono: "Python",
  badge: "P",
  theme: {
    accent: "#10b981",
    dark: {
      bg: "#050d0b",
      bgTint:
        "radial-gradient(circle at 76% 30%, rgba(16, 185, 129, 0.14), transparent 55%)",
      particles: ["16,185,129", "52,211,153", "250,204,21"],
      lineColor: "16,185,129",
      shape: "spiral",
    },
    light: {
      bg: "#f3faf7",
      bgTint:
        "radial-gradient(circle at 76% 30%, rgba(5, 150, 105, 0.12), transparent 55%)",
      particles: ["4,120,87", "5,150,105", "180,83,9"],
      lineColor: "4,120,87",
      shape: "spiral",
    },
  },
  topics,
};
