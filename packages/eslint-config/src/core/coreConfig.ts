import type { Linter } from "eslint";
import js from "@eslint/js";
import { conform } from "@ionic/utils-array";
import typescript from "typescript-eslint";
import { setProperty } from "dot-prop";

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

export const CORE_CONFIG_RULE_OVERRIDES: Linter.Config["rules"] & {} = {
  camelcase: [
    "error",
    {
      properties: "never",
    },
  ],
  eqeqeq: "error",
  "lines-between-class-members": "off",
  "no-console": "warn",
  "no-self-compare": "error",
  "no-unreachable-loop": "error",
  "no-unused-vars": "off",
  "prefer-promise-reject-errors": "error",
  "sort-keys": [
    "error",
    "asc",
    {
      allowLineSeparatedGroups: true,
    },
  ],

  "@typescript-eslint/consistent-type-imports": [
    "error",
    {
      fixStyle: "inline-type-imports",
      prefer: "type-imports",
    },
  ],
  "@typescript-eslint/no-import-type-side-effects": "error",
  "@typescript-eslint/no-unused-vars": [
    "error",
    {
      argsIgnorePattern: "^_\\$",
      varsIgnorePattern: "^_\\$",
    },
  ],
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
