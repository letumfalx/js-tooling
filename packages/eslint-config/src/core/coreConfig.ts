import type { Linter } from "eslint";
import js from "@eslint/js";
import { conform } from "@ionic/utils-array";
import typescript from "typescript-eslint";
import { setProperty } from "dot-prop";
import { CORE_CONFIG_RULE_OVERRIDES } from "./coreConfigRuleOverrides.js";

export type CoreConfigOptions = {
  /**
   * The additional files to add for linting not included on the
   * `tsconfig.json`. This will set the
   * `languageOptions.parserOptions.projectService.allowDefaultProject` config
   * property. Will not add if empty.
   */
  allowDefaultProjectPaths?: undefined | string | string[];
  /**
   * The JS flat config to use.
   *
   * @default "recommended"
   */
  js?: undefined | keyof typeof js.configs;
  /**
   * The list of JS/TS rule overrides. Defaults are the values on
   * `CORE_CONFIG_RULE_OVERRIDES`.
   */
  rules?: Linter.Config["rules"];
  /**
   * The TS flat config to use.
   *
   * @default "recommended"
   */
  ts?: undefined | keyof typeof typescript.configs;
  /**
   * The absolute directory where the root `tsconfig.json` file is found. This
   * will set the `languageOptions.parserOptions.tsconfigRootDir` config
   * property. Will not add if not given.
   */
  tsconfigRootDir?: undefined | string;
};

/**
 * The core JS/TS eslint config.
 *
 * @param options Additional options to setup the eslint config
 */
export function coreConfig(
  options: undefined | CoreConfigOptions = {}
): Linter.Config[] {
  const {
    allowDefaultProjectPaths,
    js: jsConfig = "recommended",
    rules = CORE_CONFIG_RULE_OVERRIDES,
    ts: tsConfig = "recommended",
    tsconfigRootDir,
  } = options;

  const additionalConfig: Linter.Config = { rules };

  const allowDefaultProject = conform(allowDefaultProjectPaths).filter(Boolean);
  if (allowDefaultProject.length > 0) {
    setProperty(
      additionalConfig,
      [
        "languageOptions",
        "parserOptions",
        "projectService",
        "allowDefaultProject",
      ],
      allowDefaultProject
    );
  }

  if (tsconfigRootDir) {
    setProperty(
      additionalConfig,
      ["languageOptions", "parserOptions", "tsconfigRootDir"],
      tsconfigRootDir
    );
  }

  return [
    js.configs[jsConfig],
    ...conform(typescript.configs[tsConfig]),
    additionalConfig,
  ];
}
