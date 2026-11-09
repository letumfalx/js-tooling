import { defineConfig } from "tsdown";

export default defineConfig({
  clean: true,
  dts: true,
  entry: {
    core: "./src/core/index.ts",
    index: "./src/core/index.ts",
  },
  exports: {
    packageJson: false,
  },
  format: ["esm", "commonjs"],
  outDir: "dist",
});
