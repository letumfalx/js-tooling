import { defineConfig, globalIgnores } from "eslint/config";
import { coreConfig, globalsConfig } from "@letumfalx/eslint-config";

export default defineConfig([
  globalIgnores(["**/dist/**", "**/.tmp/**"]),
  ...coreConfig({
    allowDefaultProjectPaths: [
      "eslint.config.mjs",
      "packages/eslint-config/tsdown.config.ts",
      "packages/js-utils/tsdown.config.ts",
    ],
    ts: "strictTypeChecked",
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    tsconfigRootDir: import.meta.dirname,
  }),
  globalsConfig("node", {
    files: ["packages/eslint-config/**/*.ts"],
  }),
]);
