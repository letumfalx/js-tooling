import { coreConfig, globalsConfig } from "./src/core/index.js";
import { globalIgnores } from "eslint/config";

export default [
  globalIgnores(["**/node_modules/**", "**/dist/**", "**/types/**"]),
  ...coreConfig({
    allowDefaultProjectPaths: ["eslint.config.ts"],
    tsconfigRootDir: import.meta.dirname,
  }),
  globalsConfig("node"),
];
