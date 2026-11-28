import topics from "../topics/rust/tree.js";

export default {
  id: "rust",
  name: "Rust",
  mono: "RS",
  theme: {
    accent: "#f43f5e",
    dark: {
      bg: "#0e0609",
      bgTint: "radial-gradient(circle at 75% 32%, rgba(244, 63, 94, 0.14), transparent 55%)",
      particles: ["244,63,94", "251,113,133", "245,158,11"],
      lineColor: "244,63,94",
      shape: "torus"
    },
    light: {
      bg: "#fdf4f6",
      bgTint: "radial-gradient(circle at 75% 32%, rgba(225, 29, 72, 0.12), transparent 55%)",
      particles: ["190,18,60", "225,29,72", "180,83,9"],
      lineColor: "190,18,60",
      shape: "torus"
    }
  },
  topics
};
