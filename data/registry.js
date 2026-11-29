import java from "./languages/java.js";
import python from "./languages/python.js";
import { TECHNOLOGIES } from "./languages/technologies.js";

const technologyById = new Map(TECHNOLOGIES.map(item => [item.id, item]));

export const LANGUAGES = [
  java,
  technologyById.get("spring-boot"),
  technologyById.get("docker"),
  technologyById.get("aws"),
  technologyById.get("redis"),
  technologyById.get("postgresql"),
  technologyById.get("dsa"),
  technologyById.get("maven"),
  technologyById.get("design-patterns"),
  technologyById.get("system-design"),
  technologyById.get("pit"),
  technologyById.get("junit"),
  technologyById.get("terraform"),
  technologyById.get("kubernetes"),
  technologyById.get("kafka"),
  python
];
