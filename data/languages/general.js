import javascriptTopics from "../topics/javascript/tree.js";
import systemsTopics from "../topics/systems-devops/tree.js";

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
    topics: javascriptTopics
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
    topics: systemsTopics
  }
];
