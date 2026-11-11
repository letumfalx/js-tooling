import { defineConfig } from "tsdown";

export default defineConfig({
  clean: true,
  dts: true,
  entry: {
    array: "./src/array/index.ts",
    grammar: "./src/grammar/index.ts",
    index: "./src/index.ts",
    number: "./src/number/index.ts",
    types: "./src/types/index.ts",
  },
  exports: {
    packageJson: false,
  },
  format: ["esm", "commonjs"],
  outDir: "dist",
});
